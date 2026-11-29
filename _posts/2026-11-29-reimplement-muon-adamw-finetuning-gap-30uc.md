---
title: "Reimplementing the margin-to-spread ratio of GD and Muon"
description: "I reimplemented the linear associative memory of Section 4: the one-step result (Theorem 4.2) matches the paper closely, the extended-training result does not."
paper: muon-adamw-finetuning-gap
task: reimplement
by: [EylonKrause]
---

## What I reimplemented

Section 4 of the paper, the theoretical half of its argument. The language-model results need about 600 pretraining runs, so I reproduced the part that explains them: a linear associative memory with Gaussian keys and values, trained with gradient descent (GD) or Muon, and the margin-to-spread ratio (MSR) of the result.

The MSR of a fact is the correct logit minus the mean of the wrong logits, divided by the standard deviation of the wrong logits; the model-level value averages both over facts before taking the ratio (Definition 4.1). I checked two claims:

1. **Theorem 4.2, one step from zero.** With uniform queries, the ratio $$R = \rho_{GD}/\rho_{Muon}$$ grows with the data budget $$\gamma = N/d$$ and approaches $$3\pi/8 \approx 1.178$$ from below at rate $$1/\gamma$$. I used $$d = 256$$ and $$512$$, $$\gamma$$ from 2 to 64, and five seeds.
2. **Figure 4 (a, b), extended training.** With the settings of Appendix E.1 ($$10^4$$ full-batch steps from zero, Zipf query weights, the Hebbian part of the gradient, learning rates 0.02 for GD and 0.005 for Muon, Muon's polar factor by exact SVD), Muon should have the larger MSR and the larger robustness $$\sigma_{50}$$ at small budgets, and GD at large ones. I used $$d = 64$$ with $$\gamma$$ from 0.5 to 16 and three seeds, plus a single-seed check at $$d = 128$$. Here $$\sigma_{50}$$ is the relative weight perturbation $$W' = W + \sigma\|W\|_F\,\xi$$ at which half of the initially recovered facts are lost, median over 16 random directions.

## The code

```python
def polar(A):
    """Exact Muon direction: the polar factor P Q^T of A = P S Q^T."""
    P, _, Qt = np.linalg.svd(A, full_matrices=False)
    return P @ Qt

def msr(W, U, V, chunk=4096):
    """Model-level MSR (Definition 4.1), with s_ij = v_j^T W u_i.
    Computed from sums over the values, so the N x N logit matrix is never formed."""
    N = U.shape[0]
    sv, M2 = V.sum(0), V.T @ V
    h_sum = k_sum = 0.0
    for a in range(0, N, chunk):
        w = U[a:a + chunk] @ W.T                    # w_i = W u_i
        s_ii = np.einsum('ij,ij->i', w, V[a:a + chunk])
        m1 = (w @ sv - s_ii) / (N - 1)              # mean of the wrong logits
        m2 = (np.einsum('ij,jk,ik->i', w, M2, w) - s_ii**2) / (N - 1)
        h_sum += (s_ii - m1).sum()                  # mean margin
        k_sum += (m2 - m1**2).sum()                 # variance of the wrong logits
    return (h_sum / N) / np.sqrt(k_sum / N)

def one_step(d, gamma, seed):
    rng = np.random.default_rng(seed)
    N = int(gamma * d)
    U, V = rng.standard_normal((N, d)), rng.standard_normal((N, d))
    # exact descent direction at W = 0 with uniform queries (all logits 0, p = 1/N)
    G = (V.T @ U - np.outer(V.sum(0), U.sum(0)) / N) / N
    return msr(G, U, V) / msr(polar(G), U, V)      # R = rho_GD / rho_Muon

def train(U, V, q, opt, T, lr):
    W = np.zeros((U.shape[1],) * 2)
    for t in range(T):
        S = (U @ W.T) @ V.T
        S -= S.max(1, keepdims=True)
        P = np.exp(S)
        p_ii = np.diag(P) / P.sum(1)
        G = (V * (q * (1 - p_ii))[:, None]).T @ U  # Hebbian part of the gradient
        W += lr * (G if opt == 'gd' else polar(G))
    return W
```

I checked `msr` against a brute-force loop over all facts and competitors; they agree to machine precision.

Full code: in the block below (NumPy only, runs on a laptop CPU).

<details markdown="1">
<summary>msr_reimpl.py</summary>

```python
"""Reimplementation of Section 4 of "Pretraining Data Scale Reverses the Muon-AdamW
Fine-Tuning Gap" (Li et al., 2026): the margin-to-spread ratio (MSR) of GD vs Muon in a
linear associative memory.

  python msr_reimpl.py onestep   -> Theorem 4.2 (one exact step from W0 = 0)
  python msr_reimpl.py multistep -> Figure 4(a,b) (T full-batch steps, Zipf queries)
"""
import sys, json, time
import numpy as np


def polar(A):
    """Exact Muon direction: polar factor P Q^T of A = P S Q^T (SVD, no Newton-Schulz)."""
    P, _, Qt = np.linalg.svd(A, full_matrices=False)
    return P @ Qt


def msr(W, U, V, chunk=4096):
    """Model-level MSR (Definition 4.1), exact, in O(N d^2) memory-light form.

    s_ij = v_j^T W u_i. For each fact i, margins m_ij = s_ii - s_ij over j != i:
    h_i = mean_j m_ij, kappa_i^2 = var_j m_ij = var_j s_ij.
    rho = mean_i h_i / sqrt(mean_i kappa_i^2).
    """
    N = U.shape[0]
    sv = V.sum(0)                      # sum_j v_j
    M2 = V.T @ V                       # sum_j v_j v_j^T
    h_sum = k_sum = 0.0
    for a in range(0, N, chunk):
        w = U[a:a + chunk] @ W.T       # rows: w_i = W u_i
        s_ii = np.einsum('ij,ij->i', w, V[a:a + chunk])
        m1 = (w @ sv - s_ii) / (N - 1)                                # mean_{j!=i} s_ij
        m2 = (np.einsum('ij,jk,ik->i', w, M2, w) - s_ii**2) / (N - 1)  # mean_{j!=i} s_ij^2
        h_sum += (s_ii - m1).sum()
        k_sum += (m2 - m1**2).sum()
    return (h_sum / N) / np.sqrt(k_sum / N)


def one_step(d, gamma, seed):
    rng = np.random.default_rng(seed)
    N = int(gamma * d)
    U, V = rng.standard_normal((N, d)), rng.standard_normal((N, d))
    # Exact descent direction at W0 = 0, uniform q: logits are 0, p(.|i) = 1/N, so
    # -grad L = (1/N) [ sum_i v_i u_i^T - (1/N) (sum_j v_j)(sum_i u_i)^T ]
    G = (V.T @ U - np.outer(V.sum(0), U.sum(0)) / N) / N
    r_gd, r_mu, r_adam = msr(G, U, V), msr(polar(G), U, V), msr(np.sign(G), U, V)
    return dict(d=d, gamma=gamma, seed=seed, rho_gd=r_gd, rho_muon=r_mu,
                rho_adam1=r_adam, R=r_gd / r_mu)


def train(U, V, q, opt, T, lr, record_from=1000, every=50):
    """T full-batch steps from W0 = 0 with the Hebbian update of Appendix E.1:
    G_t = sum_i q_i (1 - p_W(i|i)) v_i u_i^T;  GD: W += lr G_t;  Muon: W += lr polar(G_t)."""
    N, d = U.shape
    W = np.zeros((d, d))
    rhos = []
    for t in range(T):
        S = (U @ W.T) @ V.T                       # S[i, j] = v_j^T W u_i
        S -= S.max(1, keepdims=True)
        P = np.exp(S)
        p_ii = np.diag(P) / P.sum(1)
        G = (V * (q * (1 - p_ii))[:, None]).T @ U
        W += lr * (G if opt == 'gd' else polar(G))
        if t + 1 >= record_from and (t + 1) % every == 0:
            rhos.append(msr(W, U, V))
    return W, float(np.median(rhos))


def accuracy_mask(W, U, V):
    S = (U @ W.T) @ V.T
    return S.argmax(1) == np.arange(len(U))


def sigma50(W, U, V, n_dirs=16, seed=0):
    """sigma at which half of the initially recovered facts are lost, under
    W' = W + sigma ||W||_F xi, ||xi||_F = 1 (median over directions shared by both optimizers)."""
    rng = np.random.default_rng(1000 + seed)
    base = accuracy_mask(W, U, V)
    out = []
    for _ in range(n_dirs):
        xi = rng.standard_normal(W.shape)
        xi /= np.linalg.norm(xi)
        lo, hi = 0.0, 4.0
        for _ in range(14):  # bisection on the fraction of base-correct facts kept
            mid = (lo + hi) / 2
            kept = accuracy_mask(W + mid * np.linalg.norm(W) * xi, U, V)[base].mean()
            lo, hi = (mid, hi) if kept > 0.5 else (lo, mid)
        out.append((lo + hi) / 2)
    return float(np.median(out)), float(base.mean())


def multi_step(d, gamma, seed, T):
    rng = np.random.default_rng(seed)
    N = int(gamma * d)
    U, V = rng.standard_normal((N, d)), rng.standard_normal((N, d))
    q = 1.0 / np.arange(1, N + 1)
    q /= q.sum()                                   # Zipf query weights
    res = dict(d=d, gamma=gamma, seed=seed)
    for opt, lr in (('gd', 0.02), ('muon', 0.005)):
        W, rho = train(U, V, q, opt, T, lr)
        s50, acc = sigma50(W, U, V, seed=seed)
        res.update({f'rho_{opt}': rho, f'sigma50_{opt}': s50, f'acc_{opt}': acc})
    res['R'] = res['rho_gd'] / res['rho_muon']
    return res


if __name__ == '__main__':
    mode, out = sys.argv[1], sys.argv[2]
    rows = []
    if mode == 'onestep':
        for d in (256, 512):
            for g in (2, 4, 8, 16, 32, 64):
                for s in range(5):
                    rows.append(one_step(d, g, s))
                    print(json.dumps(rows[-1]), flush=True)
    else:
        T = int(sys.argv[3])
        for g in (0.5, 1, 2, 4, 8, 16, 32):
            for s in range(3):
                t0 = time.time()
                rows.append(multi_step(64, g, s, T))
                print(json.dumps(rows[-1]), f'{time.time() - t0:.0f}s', flush=True)
    json.dump(rows, open(out, 'w'), indent=1)
```

</details>

## Results

**Theorem 4.2: matched.** One step from zero, mean ± standard deviation over five seeds:

| $$\gamma$$ | $$R$$ at $$d = 256$$ | $$R$$ at $$d = 512$$ | $$3\pi/8 - R$$ at $$d = 512$$ |
|---|---|---|---|
| 2 | 0.837 ± 0.001 | 0.839 ± 0.001 | 0.339 |
| 4 | 0.974 ± 0.001 | 0.974 ± 0.001 | 0.204 |
| 8 | 1.063 ± 0.001 | 1.064 ± 0.000 | 0.114 |
| 16 | 1.117 ± 0.001 | 1.117 ± 0.001 | 0.061 |
| 32 | 1.147 ± 0.001 | 1.147 ± 0.001 | 0.031 |
| 64 | 1.163 ± 0.001 | 1.162 ± 0.000 | 0.016 |

$$R$$ increases with the budget, crosses 1 between $$\gamma = 4$$ and 8, and stays below $$3\pi/8$$. The gap to $$3\pi/8$$ halves each time $$\gamma$$ doubles, which is the $$1/\gamma$$ rate of the theorem, and the two dimensions agree to three decimals, as expected of a result stated for $$d \to \infty$$. As a side check, the first AdamW step from zero (the entrywise sign of the gradient, which the paper also records as a baseline) gives a lower MSR than both GD and Muon at every budget.

**Extended training: not matched.** $$10^4$$ steps at $$d = 64$$, means over three seeds; accuracy is the fraction of facts recovered before perturbation:

| $$\gamma$$ | accuracy GD / Muon | $$\rho_{GD}$$ | $$\rho_{Muon}$$ | $$R$$ | $$\sigma_{50}$$ GD / Muon |
|---|---|---|---|---|---|
| 0.5 | 1.00 / 1.00 | 5.04 | 2.79 | 1.80 | ≥ 4.0* / 0.65 |
| 1 | 1.00 / 1.00 | 4.53 | 3.47 | 1.31 | 2.84 / 0.87 |
| 2 | 1.00 / 1.00 | 3.91 | 3.77 | 1.04 | 1.59 / 0.93 |
| 4 | 1.00 / 1.00 | 3.13 | 3.16 | 0.99 | 0.61 / 0.52 |
| 8 | 0.25 / 0.22 | 2.37 | 2.21 | 1.07 | past capacity |
| 16 | 0.10 / 0.08 | 1.53 | 1.35 | 1.13 | past capacity |

\* the upper end of my search range.

Within the memory's capacity, where the paper makes its comparison, I get the opposite trend: GD has the larger MSR and the larger $$\sigma_{50}$$ at the small budgets, and $$R$$ falls toward 1 as the budget grows. A single seed at $$d = 128$$ shows the same thing ($$R$$ = 1.68, 1.28, 1.04 at $$\gamma$$ = 1, 2, 4). Only past capacity, at budgets the paper drops, does $$R$$ rise with the budget again.

Possible reasons, in the order I would check them:

- **The update rule.** Appendix E.1 writes the update as $$\sum_i q_i\,(1-\hat p(i\mid i))\,u_i v_i^\top$$, while the logits are $$v_j^\top W u_i$$. I read it as $$v_i u_i^\top$$, the orientation that raises the correct logit; if the authors used something else, the dynamics differ.
- **Budgets below 1.** For $$N < d$$ the paper rescales the Muon solution to its component in the span of the keys; I did not, which affects my $$\gamma = 0.5$$ row.
- **Dimension.** Figure 4 uses $$d = 256$$. My $$d = 64$$ and $$d = 128$$ runs agree with each other but not with the figure, so an effect that only appears at larger $$d$$ cannot be ruled out without the authors' code.

The one-step result is a theorem and reproduces exactly. The extended-training result is a simulation whose description leaves room for differences in implementation, and I did not rerun the language-model MSR curves (Figure 5).

## What I learned

- The MSR is cheap to compute exactly. Because $$\kappa_i^2$$ is a variance over the values, it reduces to sums and the second-moment matrix $$\sum_j v_j v_j^\top$$, so it costs $$O(Nd^2)$$ rather than $$O(N^2 d)$$. This made $$N = 32{,}768$$ facts practical on a CPU.
- A theorem about the first step is a much narrower claim than a statement about trained models. Here the one-step behavior matched precisely and the trained behavior did not, which is a reason to treat the theory as one plausible mechanism for the language-model results rather than a demonstration of it.
- A reimplementation is only as precise as the setup description. Small details, such as the orientation of an outer product or how a degenerate case ($$N < d$$) is handled, are enough to change a qualitative conclusion, so they belong in the main text or the released code.
