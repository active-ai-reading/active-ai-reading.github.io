---
title: "Critique of Diffusion LMs as data learners"
description: Diffusion LMs really do keep improving on repeated data long after a same-recipe autoregressive model stalls, but the paper's claims about when and why rest on single, unannealed training runs read by eye, with noise it never measures.
paper: diffusion-super-data-learners
task: critique
by: [ayelet-seeman]
---

## Summary of the claims

Ni et al. (arXiv 2511.03276v1) train masked diffusion language models (DLMs) and autoregressive (AR) models with the same architecture, tokenizer and learning-rate schedule. They fix the total number of training tokens, usually at 96B, and shrink the pool of unique data, so the data is repeated for tens to hundreds of epochs. They claim:

1. **A crossover.** AR leads early in training. With enough repetition, the DLM overtakes it on HellaSwag and MMLU.
2. **Systematic shifts.** The crossover comes later with more unique data or higher-quality data, earlier with larger models, and it also appears with mixture-of-experts models.
3. **More than 3× data efficiency.** A DLM trained on 0.5B unique tokens matches an AR model trained on 1.5B.
4. **The effect holds at scale.** Two 1.7B models trained on 10B unique Python tokens (about 1.5T seen) show a crossover on code. The introduction adds parity with state-of-the-art AR coders.
5. **Three causes:** any-order modeling, "super-density" (more compute per token) and built-in noise augmentation. Input masking or dropout helps AR but does not close the gap.
6. **Diagnostics.** Rising validation loss need not mean worse accuracy, and DLMs overfit eventually. A 1B DLM trained for 480 epochs on 1B unique tokens reaches about 56% HellaSwag and 33% MMLU.

## Strengths

- **A timely question with a controlled design.** If data, not compute, is the limit, which objective gets more out of each unique token? Within each comparison, only the objective and the attention mask change.
- **Raw scores are shown** under the smoothed curves. That is what makes the noise estimates in the appendix possible.
- **The extreme gaps are well beyond test-set noise.** HellaSwag gaps of ≈3 points or more are over four standard errors. The final MBPP gap is about 3 standard errors even against AR's *best* checkpoint (see the appendix).
- **Negative results are reported**, and one proposed cause, noise augmentation, is actually tested with a sweep of noise rates.

## Weaknesses
### Positioning

**Earlier work already made the headline claim.** Prabhudesai et al. (2025), "Diffusion Beats Autoregressive in Data-Constrained Settings", report the same qualitative result: diffusion overtakes AR once data is repeated enough. They also fit data-constrained scaling laws to quantify it. The paper neither cites it nor positions itself against it. Its novelty therefore rests on what it adds: the quality, size and sparsity sweeps, the code run, and the three-cause explanation. Those are exactly the claims that are weakest statistically.


### Statistical rigor

*Scores marked ≈ are read off the paper's figures and may be off by about a point; unmarked scores are quoted from its text. Standard errors and z-scores are worked out in the appendix.*

**One training run per configuration, and no uncertainty anywhere.** No seeds, repeated runs or confidence intervals are reported. The shaded bands are never explained; they widen at both ends of each run, like a smoother's error band rather than variance between runs. Every crossover-*timing* claim compares two smoothed single-run curves.

**The paper's own figures suggest the noise, or a plotting error, is large.** Figures 5 and 6 both state "1B parameters, 1B unique tokens, 96 epochs", so they should share the same AR baseline. They don't. In Figure 5 the baseline reaches ≈42 on HellaSwag, matching the 1B row of Figure 1. In Figure 6 it stays flat at ≈36, and its validation loss climbs to ≈9.5, matching the *0.5B* row instead. There are two possible readings:
- The wrong run was plotted. Then the benefit of dropout is overstated about threefold (≈+8.5 points instead of ≈+2.5).
- Two runs with identical settings differ by ≈6 points. Then no crossover-timing claim in the paper is resolvable.

**"Crossover" is never defined, and the timing claims are below the data's resolution.** Is it the first crossing, the last, or the point where the gap stays positive, and on raw or smoothed curves? On MMLU the curves often cross several times. At 1B scale, MMLU sits at ≈25–33%, against a 25% chance level. With about 1,531 validation items, the smallest difference these runs could reliably detect on MMLU is about **4.5 points**. Most of the MMLU gaps between AR and DLM are ≈1–2 points. Several orderings are also too close to call:
- In Figure 3, the 4B and 8B models cross at about the same point, even though the text says larger models cross earlier.
- In Figure 2, the medium- and high-quality tiers look indistinguishable on HellaSwag.
- In the 0.5B row of Figure 1, HellaSwag crosses at ≈epoch 25 and MMLU only at ≈epoch 100. This contradicts the claim that the "crossover timing is similar across both evaluation benchmarks."

**The headline numbers are single comparisons.**
- "More than 3×" is simply the spacing of the data grid (1.5B ÷ 0.5B). It rests on one comparison whose final HellaSwag gap (≈48 vs ≈47) is about 1.4 standard errors.
- The "56% vs 41% HellaSwag, 33% vs 29% MMLU" comparison sets a DLM trained on 480B tokens against an AR model trained on 96B. The checkpoint used is not stated. The MMLU part is 2.4 standard errors from a single pair of runs, yet the paper calls it "significantly outperforming" without any test.

**The code result is one pair of runs, and it holds on only half the benchmarks.**
- On MBPP and MBPP+, the final gaps survive test-set noise (3.3 and 3.9 standard errors).
- On HumanEval, the models end at ≈0.37 vs ≈0.36, which is 0.2 standard errors: a tie. HumanEval and HumanEval+ appear only in the appendix, yet the abstract says the DLM "overtakes" AR.
- AR's MBPP score drops to ≈0 near ≈1.35T tokens, with no explanation.
- Nothing in the paper supports the claim of parity with state-of-the-art AR coders.

**Trends rest on very few points.** Each trend comes from single runs at a handful of levels: three data budgets that show a crossover, three quality tiers, four model sizes (two indistinguishable), one MoE configuration, and one pair of code models, which the paper calls a "universal" crossover. The 1B rows of Figures 1, 3 and 4 and the "High" row of Figure 2 also appear to be the same pair of runs. So "consistent across Figures 1–4" counts one observation four times.

### Design confounds

**The learning-rate schedule.** The learning rate stays constant until the last 10% of training, and the decisive DLM gains, and the AR loss spikes, mostly happen in that final decay. Earlier checkpoints are not what a model trained to that point would reach, so the crossover is placed by the schedule as much as by the objective. In Figure 5, the best noise-augmented AR model stays *above* the DLM until ≈88B tokens, yet the text says it falls "well short."

**The AR baseline is not tuned for repeated data.** The hyperparameters were tuned for training on each token roughly once, and no weight decay is reported for the main runs. The 2B–8B AR validation losses climb to ≈8–10, close to the 10.8 of a model that guesses uniformly over the vocabulary. Dropout alone recovers several points (Figure 6). The paper says the shared settings are unfair to the DLM (§3.1), but nothing shows which side the bias favors.

**The proposed causes are untested.** Only noise augmentation is varied. Any-order modeling and super-density are argued for, not tested. §7.1 says §3.5 "validated" super-density, but §3.5 compares MoE and dense models *within* each family; it doesn't compare the AR and diffusion objectives.

**The evaluation is opaque.** The paper does not say how many random maskings the DLM samples to score each multiple-choice option, or which decoding settings it uses for code. AR's exact validation likelihood and the DLM's bound on it share axes. Validation uses C4 while training uses Nemotron-CC, with a different 100M-token subset at each evaluation. Contamination is never checked, although 480 repetitions make memorizing leaked test items much more likely.

## How it could have been improved

1. **Seeds.** Three seeds for the key configurations (Figure 1's 0.5B–1.5B rows; the best noisy AR vs the DLM), with the seed spread as the band.
2. **A measurable crossover:** the earliest token count T after which the lower 95% bound of (DLM − AR) stays above zero, using a bootstrap over test items plus seed variance. Report T with its interval.
3. **A fitted efficiency ratio.** Replace "more than 3×" with a fit of accuracy against log(unique tokens) for each family, as Prabhudesai et al. do with scaling laws. Invert the fits to get the data ratio at equal accuracy, with a bootstrap interval.
4. **A fair schedule.** Branch short learning-rate decays off several constant-phase checkpoints for both models, and compare the best annealed results.
5. **The strongest AR baseline.** Sweep weight decay, dropout, input masking and model size, and allow early stopping.
6. **Benchmarks with enough statistical power.** Drop MMLU at 1B scale or mark its chance line, add ARC, PIQA and Winogrande, and use paired tests on shared items (McNemar's test).
7. **Tests of the causes:** an any-order AR model, a DLM restricted to a causal masking order, and a varied number of maskings per sequence.
8. **Hygiene:** report the evaluation setup, check contamination, resolve the Figure 5/6 discrepancy, and position the work against Prabhudesai et al.

## Verdict

**Important experiments and data points, interesting results, but makes stronger claims than the collected data supports. Will be a great paper after some revisions and building statistical rigour with multiple runs of the cheaper experiments.**

---

## Appendix: calculations

**Assumptions.** Benchmark sizes: HellaSwag validation n = 10,042; MMLU validation n = 1,531; MBPP test n = 500; MBPP+ n = 378 (EvalPlus v0.2); HumanEval n = 164. Values marked ≈ are read by eye from the paper's figures and are accurate to about ±1 point (±0.02 for pass@1). Unmarked values (56, 41, 33, 29) are quoted from the paper's text. In the first table, p is a representative accuracy level for each benchmark, not a measured value.

**Test-item standard error of one accuracy:** SE(p) = √(p(1−p)/n).

**Standard error of a difference between two models, unpaired:** SE_Δ = √(SE₁² + SE₂²). This is conservative for test-item noise: pairing on shared items would make it smaller. It ignores variance between seeds, which would make it larger. Since the paper reports no seed variance, these figures are a *lower bound* on the total uncertainty.

**Smallest reliably detectable difference** (two-sided α = 0.05, 80% power): MDD ≈ (1.96 + 0.84) · SE_Δ = 2.8 · SE_Δ.

| Benchmark | n | p | SE per model | SE_Δ | MDD |
|---|---|---|---|---|---|
| HellaSwag | 10,042 | 0.47 | √(0.2491/10042) = 0.50 pt | 0.70 pt | 2.0 pt |
| MMLU | 1,531 | 0.28 | √(0.2016/1531) = 1.15 pt | 1.62 pt | 4.5 pt |
| MBPP | 500 | 0.39 | √(0.2379/500) = 2.18 pt | 3.08 pt | 8.6 pt |
| HumanEval | 164 | 0.37 | √(0.2331/164) = 3.77 pt | 5.32 pt | 14.9 pt |

**Specific comparisons** (z = gap / SE_Δ):

| Claim | Values | SE_Δ | z |
|---|---|---|---|
| ">3×": DLM at 0.5B vs AR at 1.5B, HellaSwag, end of training | ≈48 vs ≈47 | 0.70 | ≈1.4 |
| Figure 10 vs AR, MMLU | 33 vs 29 | √(0.33·0.67/1531 + 0.29·0.71/1531) = 1.67 | 2.4 |
| Figure 10 vs AR, HellaSwag | 56 vs 41 | √(0.56·0.44/10042 + 0.41·0.59/10042) = 0.70 | ≈21 |
| MBPP, DLM end vs AR's best checkpoint | ≈0.44 vs ≈0.34 | √(0.2464/500 + 0.2244/500) = 3.07 | 3.3 |
| MBPP+, DLM end vs AR's best checkpoint | ≈0.57 vs ≈0.43 | √(0.2451/378 + 0.2451/378) = 3.60 | 3.9 |
| HumanEval, end of training | ≈0.37 vs ≈0.36 | √(0.2331/164 + 0.2304/164) = 5.32 | 0.2 |

Comparing against AR's *best* checkpoint is a maximum over many noisy evaluations. That biases AR upward, so the MBPP and MBPP+ z-scores are conservative.

**Uniform-guess loss.** A model that spreads probability evenly over the GPT-2 vocabulary (50,257 tokens) has cross-entropy ln(50,257) = 10.83 nats. The 2B–8B AR validation losses of ≈8–10 (Figures 3–4) come close to this.

**Figure 5/6 discrepancy.** The dropout gain implied by Figure 6 is ≈44.5 − ≈36 = ≈8.5 points. Measured against the Figure 5 baseline with the same stated settings (≈42), it is ≈2.5 points, roughly 3.4× smaller. The ≈6-point difference between the two baselines is about 8.6 times SE_Δ for HellaSwag (0.70), so test-item noise cannot explain it.

**Scale of the training setup.** Tokens per step = 256 × 2,048 = 524,288. The first validation checkpoint (3,600 steps, §5) therefore comes after about 1.89B tokens, and a 96B-token run takes about 183,000 steps. "10 epochs" on 10B unique tokens (§3.2) is 96/10 = 9.6 epochs.
