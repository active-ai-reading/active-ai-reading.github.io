"""How much "new" training signal does each epoch give AR vs masked diffusion?

Reimplements the corruption process of masked diffusion (Ni et al., 2025, Sec. 2.2:
t ~ U(0,1), each token masked independently with probability t) and counts the
*prediction problems* each objective trains on, epoch after epoch, over the same data.

A prediction problem = (what the model sees around a position, the token it must predict).
  AR : at position i the model predicts x_i from the left context x_{i-K..i-1}.
       The same problems come back every epoch.
  DLM: at every MASKED position i it predicts x_i from x_{i-K..i+K} (both sides),
       where some of those neighbours are themselves masked. A new mask is drawn every epoch.
K limits the context to a local window so that "the same problem" is meaningful
(with the full 128-character context almost every masked input is new, which is trivially true).

No model is trained. Runs in a few seconds on a laptop CPU.

Usage: python augmentation.py data/pride.txt results.json figure.png
"""
import json
import sys

import numpy as np

L = 128                 # characters per sequence, as in a short training context
N_SEQ = 1000            # sequences = the "unique data" (128,000 characters)
EPOCHS = 64
WINDOWS = [2, 3, 4]     # context half-width K for the DLM (AR gets 2K characters on the left)
SEED = 0


def load(path):
    text = open(path, encoding="utf-8").read()
    start, end = text.find("Chapter I."), text.find("*** END OF THE PROJECT GUTENBERG")
    text = text[start:end]
    chars = sorted(set(text))
    ids = np.array([chars.index(c) for c in text[: N_SEQ * L]], dtype=np.int64)
    return ids.reshape(N_SEQ, L), len(chars)


def encode(windows, base):
    """Turn each row of small integers into one int64 key (base-`base` number)."""
    key = np.zeros(windows.shape[0], dtype=np.int64)
    for j in range(windows.shape[1]):
        key = key * base + windows[:, j]
    return key


def ar_problems(x, K, V):
    """(x_{i-2K..i-1}, x_i) for every position with a full left window."""
    pad = np.full((x.shape[0], 2 * K), V, dtype=np.int64)          # V = "start of sequence"
    xp = np.concatenate([pad, x], axis=1)
    cols = [xp[:, j: j + L] for j in range(2 * K + 1)]              # 2K left chars + target
    return encode(np.stack(cols, -1).reshape(-1, 2 * K + 1), V + 2)


def dlm_problems(x, K, V, rng):
    """(x_t[i-K..i+K] without i, x_i) for every masked position i, with a fresh mask."""
    t = rng.random((x.shape[0], 1))
    masked = rng.random(x.shape) < t
    xt = np.where(masked, V + 1, x)                                   # V+1 = [MASK]
    pad = np.full((x.shape[0], K), V, dtype=np.int64)
    xp = np.concatenate([pad, xt, pad], axis=1)
    cols = [xp[:, j: j + L] for j in range(2 * K + 1) if j != K] + [x]
    keys = encode(np.stack(cols, -1).reshape(-1, 2 * K + 1), V + 2)
    return keys[masked.reshape(-1)], masked.sum()


def main(path, out_json, out_png):
    x, V = load(path)
    rng = np.random.default_rng(SEED)
    res = {"config": dict(L=L, n_seq=N_SEQ, unique_chars=int(x.size), epochs=EPOCHS,
                          windows=WINDOWS, vocab=V, seed=SEED), "windows": {}}
    for K in WINDOWS:
        ar = np.unique(ar_problems(x, K, V))
        seen = np.array([], dtype=np.int64)
        new_frac, cum = [], []
        for e in range(1, EPOCHS + 1):
            keys, _ = dlm_problems(x, K, V, rng)
            uniq = np.unique(keys)
            fresh = np.setdiff1d(uniq, seen, assume_unique=True)
            # fraction of this epoch's (masked-position) problems never trained on before
            new_frac.append(float(np.isin(keys, fresh).mean()))
            seen = np.union1d(seen, uniq)
            cum.append(int(seen.size))
        res["windows"][K] = dict(ar_distinct=int(ar.size), ar_new_frac=[1.0] + [0.0] * (EPOCHS - 1),
                                 dlm_new_frac=new_frac, dlm_cum_distinct=cum)
        print(f"K={K}: AR distinct problems={ar.size:,} (all seen in epoch 1) | DLM new in epoch "
              f"1/2/8/64 = {new_frac[0]:.2f}/{new_frac[1]:.2f}/{new_frac[7]:.2f}/{new_frac[-1]:.2f} | "
              f"DLM distinct after 64 epochs = {cum[-1]:,} ({cum[-1] / ar.size:.1f}x AR)")

    # the paper's count: 2^L masked variants vs L prefixes per sequence (Sec. 3.4)
    res["count_per_sequence"] = {"AR_prefixes": L, "DLM_mask_patterns_log10": L * np.log10(2)}
    json.dump(res, open(out_json, "w"), indent=1)

    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    fig, (a, b) = plt.subplots(1, 2, figsize=(10, 3.8))
    ep = np.arange(1, EPOCHS + 1)
    colors = {2: "#74c0fc", 3: "#1c7ed6", 4: "#0b3d91"}
    for K, r in res["windows"].items():
        a.plot(ep, np.array(r["dlm_new_frac"]) * 100, color=colors[K], lw=2, label=f"Diffusion, window ±{K}")
        b.plot(ep, np.array(r["dlm_cum_distinct"]) / r["ar_distinct"], color=colors[K], lw=2, label=f"window ±{K}")
    a.plot(ep, np.array(res["windows"][WINDOWS[0]]["ar_new_frac"]) * 100, color="#d9480f", lw=2,
           drawstyle="steps-post", label="Autoregressive (any window)")
    a.set(xscale="log", xlabel="epoch", ylabel="% of this epoch's problems never seen before",
          title="New training signal per epoch")
    b.axhline(1, color="#d9480f", lw=2, label="Autoregressive")
    b.set(xscale="log", xlabel="epoch", ylabel="distinct problems seen / AR's total",
          title="Distinct prediction problems seen so far")
    for ax in (a, b):
        ax.grid(alpha=0.3)
        ax.legend(fontsize=8)
    fig.suptitle(f"Same {x.size:,} characters of Pride and Prejudice, repeated for {EPOCHS} epochs", fontsize=11)
    fig.tight_layout()
    fig.savefig(out_png, dpi=160)
    print("saved", out_json, out_png)


if __name__ == "__main__":
    main(*sys.argv[1:4])
