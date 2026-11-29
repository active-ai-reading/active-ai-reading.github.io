"""Standalone inference-only analysis of one LLM-JEPA / baseline / base checkpoint.

Two parts, both on the NL-RX-SYNTH test set:
  1. score : batched greedy generation, matching upstream evaluate.py (chat template with
             add_generation_prompt, default add_special_tokens -> double BOS, greedy,
             max_new_tokens=128, stop on <|eot_id|>, skip_special_tokens + strip, exact match).
  2. lens  : logit lens at the JEPA positions. The views are built exactly as finetune.py builds them
             (user-only / assistant-only chat templates, k [PRED] tokens appended to the user text).
             Every layer's hidden state goes through final norm + lm_head (the last layer is already
             post-norm in HF, so only lm_head is applied there).

Positions (index from the end of each unpadded view; Llama-3.2, k=1):
  text_last  Text view, last user-text token          = Enc(Text)
  pred       Text view, <|predictor_1|>                = Pred(Enc(Text))   (the JEPA anchor, last_token=-2)
  text_eot   Text view, <|eot_id|> after [PRED]
  code_last  Code view, last regex token               = Enc(Code)        (the JEPA target, last_token=-2)
  code_eot   Code view, <|eot_id|>
  full_code_last  full conversation, last regex token (the NTP position whose next token is <|eot_id|>)
  gen_start  inference prompt, last token ("\\n\\n" after the assistant header) -> the first generated token

Outputs (in --out): metrics.json, generations.jsonl, lens_summary.json, lens_summary.csv,
lens_examples.json (top-k per example for the first --n_show examples), embeddings_last.pt
(last-layer vectors at every position, all examples), embeddings_layers.pt (all layers, first --n_layers_dump).

Usage: python analyze.py --model PATH_OR_HUB_ID --test_file synth_test.jsonl --out DIR [--device cuda|cpu]
"""
import argparse, collections, csv, json, os, time
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

SPECIAL = ["<|predictor_1|>", "<|predictor_2|>", "<|predictor_3|>", "<|predictor_4|>", "<|predictor_5|>",
           "<|predictor_6|>", "<|predictor_7|>", "<|predictor_8|>", "<|predictor_9|>", "<|predictor_10|>",
           "<|start_header_id|>", "<|end_header_id|>", "<|eot_id|>", "<|perception|>"]  # as finetune.py
POSITIONS = ["text_last", "pred", "text_eot", "code_last", "code_eot", "full_code_last", "gen_start"]


def load(model_path, device, dtype):
    tok = AutoTokenizer.from_pretrained(model_path)
    new = [t for t in SPECIAL if t not in tok.vocab]
    if new:  # base model: add the [PRED] tokens the same way finetune.py does (mean-initialised rows)
        tok.add_special_tokens({"additional_special_tokens": new})
    if tok.pad_token is None:
        tok.pad_token = tok.eos_token
    model = AutoModelForCausalLM.from_pretrained(model_path, torch_dtype=dtype).to(device).eval()
    if model.get_input_embeddings().weight.shape[0] != len(tok):
        model.resize_token_embeddings(len(tok))
    return model, tok, bool(new)


def ids(tok, text):
    return tok(text, add_special_tokens=True)["input_ids"]  # default path in finetune/evaluate: double BOS


def build_views(tok, msgs, k):
    user = [dict(msgs[1])]
    user[0]["content"] += "".join(f"<|predictor_{i}|>" for i in range(k, 0, -1))
    text_v = ids(tok, tok.apply_chat_template(user, tokenize=False))
    code_v = ids(tok, tok.apply_chat_template([msgs[2]], tokenize=False))
    full_v = ids(tok, tok.apply_chat_template(msgs, tokenize=False))
    gen_v = ids(tok, tok.apply_chat_template(msgs[:2], tokenize=False, add_generation_prompt=True))
    off = k  # text_last sits before the k predictor tokens and the eot
    pos = {"text_last": ("text", len(text_v) - 2 - off), "pred": ("text", len(text_v) - 2),
           "text_eot": ("text", len(text_v) - 1), "code_last": ("code", len(code_v) - 2),
           "code_eot": ("code", len(code_v) - 1), "full_code_last": ("full", len(full_v) - 2),
           "gen_start": ("gen", len(gen_v) - 1)}
    if k == 0:  # no [PRED]: pred == text_last
        pos["pred"] = pos["text_last"]
    return {"text": text_v, "code": code_v, "full": full_v, "gen": gen_v}, pos


@torch.no_grad()
def hidden_at(model, seqs, index, pad_id, device, bs):
    """Right-pad, forward, return [N, L+1, D] hidden states at the given index per sequence (float32 on cpu)."""
    out = []
    for i in range(0, len(seqs), bs):
        chunk, idx = seqs[i:i + bs], index[i:i + bs]
        T = max(map(len, chunk))
        x = torch.full((len(chunk), T), pad_id)
        m = torch.zeros((len(chunk), T), dtype=torch.long)
        for j, s in enumerate(chunk):
            x[j, :len(s)] = torch.tensor(s); m[j, :len(s)] = 1
        hs = model(input_ids=x.to(device), attention_mask=m.to(device), output_hidden_states=True).hidden_states
        H = torch.stack(hs, 1)  # [b, L+1, T, D]
        out.append(H[torch.arange(len(chunk)), :, torch.tensor(idx)].float().cpu())
    return torch.cat(out)


@torch.no_grad()
def lens_layer(model, H, l, device):
    """H: [N, L+1, D]; returns log-probs [N, V] (on device) for layer l. Layers < L get the final norm;
    the last layer is already post-norm in HF Llama."""
    L = H.shape[1] - 1
    h = H[:, l].to(device, model.lm_head.weight.dtype)
    if l < L:
        h = model.model.norm(h)
    return torch.log_softmax(model.lm_head(h).float(), -1)


@torch.no_grad()
def generate(model, tok, prompts, device, bs, max_new_tokens):
    tok.padding_side = "left"
    eot = tok.convert_tokens_to_ids("<|eot_id|>")
    gens, first_p_eot, hit_max = [], [], []
    for i in range(0, len(prompts), bs):
        chunk = prompts[i:i + bs]
        T = max(map(len, chunk))
        x = torch.full((len(chunk), T), tok.pad_token_id); m = torch.zeros((len(chunk), T), dtype=torch.long)
        for j, s in enumerate(chunk):
            x[j, T - len(s):] = torch.tensor(s); m[j, T - len(s):] = 1
        o = model.generate(input_ids=x.to(device), attention_mask=m.to(device), do_sample=False,
                           max_new_tokens=max_new_tokens, eos_token_id=tok.eos_token_id,
                           pad_token_id=tok.pad_token_id, output_scores=True, return_dict_in_generate=True,
                           temperature=None, top_p=None, top_k=None)
        p0 = torch.softmax(o.scores[0].float(), -1)[:, eot].cpu().tolist()
        for j in range(len(chunk)):
            g = o.sequences[j, T:]
            stopped = (g == tok.eos_token_id).any().item()
            gens.append(tok.decode(g, skip_special_tokens=True).strip())
            first_p_eot.append(p0[j]); hit_max.append(not stopped)
    tok.padding_side = "right"
    return gens, first_p_eot, hit_max


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", required=True)
    ap.add_argument("--name", default=None)
    ap.add_argument("--test_file", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--device", default="cuda" if torch.cuda.is_available() else "cpu")
    ap.add_argument("--k", type=int, default=1, help="[PRED] tokens appended to Text (as in training)")
    ap.add_argument("--max_examples", type=int, default=None)
    ap.add_argument("--n_lens", type=int, default=500, help="examples for the logit lens")
    ap.add_argument("--n_show", type=int, default=20, help="examples with per-example top-k in lens_examples.json")
    ap.add_argument("--n_layers_dump", type=int, default=200, help="examples whose all-layer vectors are saved")
    ap.add_argument("--topk", type=int, default=10)
    ap.add_argument("--bs", type=int, default=64)
    ap.add_argument("--max_new_tokens", type=int, default=128)
    ap.add_argument("--skip_score", action="store_true")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    dtype = torch.bfloat16 if a.device.startswith("cuda") else torch.float32
    t0 = time.time()
    model, tok, added = load(a.model, a.device, dtype)
    data = [json.loads(l)["messages"] for l in open(a.test_file)]
    if a.max_examples:
        data = data[:a.max_examples]
    meta = {"model": a.model, "name": a.name, "n": len(data), "k": a.k, "added_pred_tokens": added,
            "device": a.device, "dtype": str(dtype), "today_in_template": tok.apply_chat_template(
                [{"role": "user", "content": "x"}], tokenize=False).split("Today Date: ")[1].split("\n")[0]}

    # ---- 1. scoring -------------------------------------------------------------------------------
    if not a.skip_score:
        prompts = [ids(tok, tok.apply_chat_template(m[:2], tokenize=False, add_generation_prompt=True)) for m in data]
        gens, p0, hit = generate(model, tok, prompts, a.device, a.bs, a.max_new_tokens)
        with open(f"{a.out}/generations.jsonl", "w") as f:
            for i, (m, g, p, h) in enumerate(zip(data, gens, p0, hit)):
                gt = m[2]["content"]
                f.write(json.dumps({"i": i, "text": m[1]["content"], "gt": gt, "gen": g, "exact": g == gt,
                                    "startswith_gt": g.startswith(gt), "empty": g == "", "hit_max_tokens": h,
                                    "p_eot_first_token": p}) + "\n")
        n = len(data)
        ex = sum(g == m[2]["content"] for g, m in zip(gens, data))
        sw = sum(g.startswith(m[2]["content"]) for g, m in zip(gens, data))
        meta["score"] = {"exact": ex / n, "startswith_gt": sw / n, "correct_then_continued": (sw - ex) / n,
                         "empty": sum(g == "" for g in gens) / n, "hit_max_tokens": sum(hit) / n,
                         "mean_gen_chars": sum(map(len, gens)) / n,
                         "mean_gt_chars": sum(len(m[2]["content"]) for m in data) / n,
                         "mean_p_eot_first_token": sum(p0) / n}
        print("score:", json.dumps(meta["score"]))

    # ---- 2. logit lens + embeddings ---------------------------------------------------------------
    views, poss = zip(*[build_views(tok, m, a.k) for m in data])
    vecs_last, lens_rows, examples = {}, [], collections.defaultdict(list)
    eot = tok.convert_tokens_to_ids("<|eot_id|>"); eos_text = tok.convert_tokens_to_ids("<|end_of_text|>")
    dump_layers = {}
    for p in POSITIONS:
        which = poss[0][p][0]
        seqs = [v[which] for v in views]; idx = [ps[p][1] for ps in poss]
        tok_at = [tok.convert_ids_to_tokens(s[i]) for s, i in zip(seqs, idx)]
        H = hidden_at(model, seqs, idx, tok.pad_token_id, a.device, a.bs)  # [N, L+1, D]
        vecs_last[p] = H[:, -1].to(torch.float16)
        dump_layers[p] = H[:a.n_layers_dump].to(torch.float16)
        nl = min(a.n_lens, len(data))
        show_layers = sorted({0, 4, 8, 12, 14, 15, H.shape[1] - 1})
        per_ex = [dict() for _ in range(min(a.n_show, nl))]
        for l in range(H.shape[1]):
            LP = lens_layer(model, H[:nl], l, a.device); P = LP.exp()
            top1 = P.argmax(-1)
            c = collections.Counter(tok.convert_ids_to_tokens(top1.tolist()))
            mv, mi = P.mean(0).topk(a.topk)
            lens_rows.append({"model": a.name or a.model, "position": p,
                              "token_at_position": collections.Counter(tok_at[:nl]).most_common(1)[0][0],
                              "layer": l, "p_eot_mean": P[:, eot].mean().item(),
                              "p_end_of_text_mean": P[:, eos_text].mean().item(),
                              "frac_top1_eot": (top1 == eot).float().mean().item(),
                              "entropy_mean": -(P * LP).sum(-1).mean().item(),
                              "top1_most_common": c.most_common(5),
                              "mean_prob_topk": [(tok.convert_ids_to_tokens(int(i)), round(v.item(), 4)) for v, i in zip(mv, mi)]})
            if l in show_layers:
                for e in range(len(per_ex)):
                    v, i = P[e].topk(a.topk)
                    per_ex[e][l] = {"top": [(tok.convert_ids_to_tokens(int(t)), round(x.item(), 4)) for x, t in zip(v, i)],
                                    "p_eot": round(P[e, eot].item(), 4)}
            del LP, P
        for e, per in enumerate(per_ex):
            examples[p].append({"i": e, "token_at_position": tok_at[e], "layers": per})
        del H
    torch.save({"positions": vecs_last, "meta": meta}, f"{a.out}/embeddings_last.pt")
    torch.save({"positions": dump_layers, "meta": meta}, f"{a.out}/embeddings_layers.pt")
    json.dump(lens_rows, open(f"{a.out}/lens_summary.json", "w"), indent=1)
    json.dump(examples, open(f"{a.out}/lens_examples.json", "w"), indent=1)
    with open(f"{a.out}/lens_summary.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["model", "position", "layer", "p_eot_mean", "frac_top1_eot", "entropy_mean", "top1_most_common"])
        for r in lens_rows:
            w.writerow([r["model"], r["position"], r["layer"], f"{r['p_eot_mean']:.4f}", f"{r['frac_top1_eot']:.3f}",
                        f"{r['entropy_mean']:.3f}", "; ".join(f"{t}:{c}" for t, c in r["top1_most_common"])])
    # cosine between Pred(Enc(Text)) and Enc(Code) (the JEPA objective) and between unrelated pairs
    pr, cd = vecs_last["pred"].float(), vecs_last["code_last"].float()
    cos = torch.nn.functional.cosine_similarity(pr, cd, -1)
    perm = torch.roll(torch.arange(len(cd)), 1)
    meta["jepa_cos"] = {"matched_mean": cos.mean().item(),
                        "mismatched_mean": torch.nn.functional.cosine_similarity(pr, cd[perm], -1).mean().item()}
    meta["seconds"] = time.time() - t0
    json.dump(meta, open(f"{a.out}/metrics.json", "w"), indent=1)
    print(json.dumps(meta, indent=1))


if __name__ == "__main__":
    main()
