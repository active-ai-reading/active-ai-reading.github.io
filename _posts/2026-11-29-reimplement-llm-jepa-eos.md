---
title: "LLM-JEPA's doesn't know when to stop"
description: "I reran the official code to read its hidden JEPA positions with a logit lens. The regex gain comes mostly from the baseline not stopping, because the official code never trains the end-of-turn token. Training it lets plain fine-tuning catch up."
paper: llm-jepa
role: coding
task: reimplement
by: [ItamarFruchter]
og_image: /assets/img/posts/reimplement-llm-jepa-eos/breakdown.png
---

> **Read this first.** This is one dataset (NL-RX-SYNTH), one model (Llama-3.2-1B-Instruct), one value of k, and three seeds, run by a student in one week. The paper reports gains on four datasets and five model families, from authors with a long record in self-supervised learning. What I show is narrower: *in this setting*, almost all of the reported gain can be traced to a stopping problem in the official training code, and once the baseline is trained to emit end-of-turn, the two methods score the same (84.0% vs 84.1%, three seeds each). I don't think this proves that JEPA-style training never helps a language model. It does mean the regex result should not be read as evidence for it until the baseline is trained to stop, and I'd like to see the other datasets rerun with the same fix.

## What I set out to do

LLM-JEPA adds a training-only term to next-token prediction (NTP). The term pulls the last-token hidden state of the English description, Pred(Enc(Text)), toward the last-token hidden state of the regex, Enc(Code), by cosine. [Paper, §2](https://arxiv.org/abs/2509.14252v2) Nothing reads these vectors at inference, so I wanted to know what they are. A *logit lens* passes a hidden state through the model's final norm and output head and asks which next token that state would predict.

To do that I needed trained models, and no checkpoints are published. So I first retrained the paper's main setting with the [official code](https://github.com/galilai-group/llm-jepa) at commit `ea0017c`, unmodified, with the library versions its `setup.sh` pins. The setting is Llama-3.2-1B-Instruct, full fine-tuning on NL-RX-SYNTH (English to regex), 4 epochs, lr = 2e-5, λ = 1, k = 1. I trained on one H200, with batch 32 and gradient accumulation 4. That gives the paper's global batch of 128 and, because of how the JEPA trainer scales its loss, exactly the gradient of the paper's 8-GPU run.

The logit lens worked. But reading the outputs showed that the accuracy gap has a much more mundane cause than better representations.

## Reproduction: the gap is real

| Seed | NTP only | LLM-JEPA |
|---|---|---|
| 82 | 47.6% | 74.6% |
| 23 | 56.1% | 72.5% |
| 37 | 58.1% | 70.7% |
| **mean** | **53.9 ± 5.6** | **72.6 ± 2.0** |
| paper (5 seeds) | 57.29 ± 5.32 | 70.42 ± 2.36 (k = 0) / ~71 (k = 1) |

The scores are exact string match on all 2000 test examples. My batched greedy decoding gives the same output as the official one-at-a-time `evaluate.py` on 96 to 98% of examples. JEPA's mean lands inside the paper's range; the baseline lands lower. The mean gap is about 19 points, against about 13 in the paper. Seed 82, which I analyze in detail below, has the widest gap (27 points). The baseline varies much more across seeds than JEPA does, in my runs and in the paper's, and the next sections explain why.

## What the hidden JEPA positions decode to

At the last layer of the JEPA model, every one of 500 test inputs decodes to the same token, `-`, at both the `[PRED]` position and the last regex token. The predicted distribution is nearly flat: entropy 10.4 nats, where uniform over the vocabulary is 11.8. The vectors are nearly identical across inputs. The cosine between Pred(Enc(Text)) and Enc(Code) is 0.9997 for matching pairs *and* 0.9996 for unrelated ones; in the NTP model both are about 0.2. Matching each description to its regex by cosine gives 0.1% top-1 accuracy among 2000 candidates (chance is 0.05%). Only 1.2% of each vector's length varies between examples; in the NTP model, 54% does.

So the JEPA term is satisfied by moving every example to one shared vector, in a direction the output head barely reads. It is not an end-of-turn state either. The probability of `<|eot_id|>` at these positions is about 0, while the base model's Enc(Code) did predict end-of-turn (24%). A related class post asked whether the paper's alignment metric could look good because of collapse; [this critique]({{ '/posts/2026/critique-llm-jepa-chenshani/' | relative_url }}) suggested measuring it. On this setting, the answer appears to be yes.

The collapse stays out of generation, though. At the position that produces the first answer token, the JEPA model and the NTP model decode the same top tokens. So the collapsed vectors cannot be what makes JEPA's answers better. What does?

## Where the gap comes from

{% include figure.liquid path="assets/img/posts/reimplement-llm-jepa-eos/breakdown.png" class="img-fluid rounded" caption="What each model's 2000 test outputs are. With the official code, most NTP 'errors' are the right regex followed by extra tokens. With end-of-turn trained, both models stop and score about the same." %}

The NTP model gets the right regex and then keeps going. Typical outputs on the test set (seed 82, gap 27 points):

| Ground truth | NTP only | LLM-JEPA |
|---|---|---|
| `(dog).*(([AEIOUaeiou]){2,}).*` | `(dog).*(([AEIOUaeiou]){2,}).*.*` | `(dog).*(([AEIOUaeiou]){2,}).*` |
| `(([A-Za-z])&([A-Z])).*(dog).*` | `(([A-Za-z])&([A-Z])).*(dog).*;` | `(([A-Za-z])&([A-Z])).*(dog).*` |
| `\b([A-Za-z])&(.)&(dog)\b` | `\b([A-Za-z])&(.)&(dog)\b\]` | `\b([A-Za-z])&(.)&(dog)\b` |

Counting outputs that *start with* the right regex, the two models are 0.7 points apart (84.5% vs 85.2%). JEPA has 541 more exact matches. **529 of them (98%) are examples where NTP had the right regex and failed to stop.** Only about 14 net come from JEPA writing a better regex. The other seeds look the same: averaged over all three, the two models are 0.3 points apart on starts-with (84.7% vs 84.9%).

Exact string match makes this worse. In 364 of NTP's 738 "right + extra" outputs, the extra is only more `.*` after a regex that already ends in `.*`. `X.*.*` matches exactly the same lines as `X.*`, so those outputs are correct regexes marked wrong. [This class critique]({{ '/posts/2026/critique-llm-jepa-7iiv/' | relative_url }}) raised that string match ignores equivalent regexes; here it accounts for 18 points of NTP's score on seed 82, and 15 to 18 points on the other seeds.

The paper's own examples show the pattern. In its Tables 1 and 11, several NTP outputs are marked *extra*: a correct regex followed by a trailing `.*`, ` +` or `.* .*`. For pretraining, the paper notes the model "fails to reliably learn how to terminate generation" and switches to a starts-with criterion. [Paper, §3, Tables 1 and 11](https://arxiv.org/abs/2509.14252v2)

## Why the baseline never learns to stop

The cause is two lines of the official `finetune.py`:

```python
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token        # Llama-3.2-Instruct: <|eot_id|>
...
data_collator = DataCollatorForLanguageModeling(tokenizer=tokenizer, mlm=False)
```

With `mlm=False`, the collator throws away the carefully masked labels the script built. It sets `labels = input_ids` and marks every token equal to `pad_token_id` as −100 (ignored). Because the pad token *is* `<|eot_id|>`, every real end-of-turn is ignored too. On a real training example, the intended target is the 17-token regex. What is actually trained is 74 tokens (system prompt, date, question and regex), and all three `<|eot_id|>` get label −100. **The NTP loss never teaches the model to end its answer.** Stopping relies on whatever the base model already did, and fine-tuning erodes it. At the end of the regex, P(`<|eot_id|>`) falls from 0.72 in the base model to 0.52 after NTP fine-tuning, while JEPA keeps it at 0.84. Why the JEPA term preserves stopping is something I can't explain yet.

## The fix: use a real pad token

I added a `--pad_token` flag to a copy of `finetune.py` (7 lines, nothing else changed). I set it to Llama's reserved `<|finetune_right_pad_id|>`, so `<|eot_id|>` becomes a training target and padding stays ignored. Before running, I fixed the decision rule. If JEPA's advantage over three seeds is under 1 point and its confidence interval includes 0, the gain is about stopping. If it is above 3 points, I'm wrong.

| Seed | NTP only | LLM-JEPA |
|---|---|---|
| 82 | 83.9% | 84.0% |
| 23 | 84.0% | 84.2% |
| 37 | 84.2% | 84.2% |
| **mean** | **84.0 ± 0.2** | **84.1 ± 0.1** |

JEPA's advantage is +0.05 points, with a 95% confidence interval over the paired seeds of −0.2 to +0.3. That is the first case of the rule: in this setting, the gain was about stopping. Both models now stop on essentially every example (at most 4 of 2000 outputs run past the right regex), and both get about 84% exact. That is above the paper's JEPA number, and close to what JEPA already reached with the official code if you count `X.*.*` as correct (82 to 84%).

The JEPA term still collapses after the fix. The cosine between Pred(Enc(Text)) and Enc(Code) is 0.9997 for matching pairs and 0.9996 for unrelated ones, as before, and the logit lens at those positions is still nearly flat (entropy 10.4 nats). The top token has moved from `-` to `<|eom_id|>`, another token the head barely uses. The fixed NTP model shows what those positions would hold otherwise: at the last regex token it predicts `<|eot_id|>` with probability 0.92. So the JEPA term costs nothing in accuracy here, but it also isn't learning a representation that relates descriptions to their regexes.

## Caveats

- **One dataset, one model, three seeds.** I only trained NL-RX-SYNTH. The paper's other text-to-code tasks are also stopping-sensitive: Spider is scored by executing the SQL, and GSM8K by a regex anchored at the end of the output. I haven't tested them.
- **No other hyperparameters.** I used the paper's k = 1, λ = 1 and learning rate for both arms, and didn't retune anything after the fix. A better-tuned JEPA might do better. But the fixed baseline (84%) is already well above the paper's JEPA result for this model (about 71%).
- **The fix is minimal.** The prompt is still trained, because the collator still ignores the intended mask. I changed only the pad token.
- **The logit lens is only trustworthy near the top.** Below layer 12, every model decodes junk, so I make claims only about the last layers. `[PRED]` is meaningful only in the JEPA model; the others never trained that token.
- **Same code elsewhere.** The same lab's follow-up, [Semantic Tube Prediction](https://arxiv.org/abs/2602.22617), ships `stp.py`, which uses the same pad and collator code by default. I haven't checked whether its numbers are affected.
- **Independent agreement.** After I found this, I came across a [GitHub reproduction](https://github.com/GonzaloFuentes1/llm-jepa-sigreg) that reports the same bug and, over five seeds, no JEPA gain after the fix (83.74 vs 83.85). It is not peer-reviewed. My runs are an independent check of the same claim, plus the logit lens and collapse measurements it doesn't have.

## The code

- [`analyze.py`]({{ '/assets/code/llm-jepa-eos/analyze.py' | relative_url }}): loads any checkpoint and the test set. Batched scoring (exact / starts-with / stopped), the logit lens at every JEPA position and layer, and embedding dumps. It runs on GPU or CPU.
- [`finetune_padfix.patch`]({{ '/assets/code/llm-jepa-eos/finetune_padfix.patch' | relative_url }}): the 7-line `--pad_token` change to the official `finetune.py`.
- [`redundant_suffix.py`]({{ '/assets/code/llm-jepa-eos/redundant_suffix.py' | relative_url }}): the `X.*.*` counter.

## What I learned

- **Read the outputs before the metric.** The gap (27 points on my first seed) looked like a representation result until I printed twenty generations side by side.
- **When you give a tokenizer a pad token, check the labels the model actually trains on.** `pad = eos` is a common default and usually harmless. Combined with a collator that rebuilds labels, it silently removes the stop token from training.
- **The "thrown-away" positions were informative after all.** The logit lens didn't show a hidden code representation. It showed a collapsed vector the output head ignores, which is how I knew the gain had to come from somewhere else.
