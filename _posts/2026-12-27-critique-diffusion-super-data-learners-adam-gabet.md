---
title: "Who would ship a data-efficient diffusion LM?"
description: The crossover is real, but the paper stops at pretraining. Serving and post-training decide whether anyone uses it.
paper: diffusion-super-data-learners
role: research
task: critique
by: AdamGabet
---

<!-- To cite, add the BibTeX to _bibliography/references.bib and use the cite tag (see the guide page). -->

## Summary of the claims

Ni et al. train masked diffusion LMs (DLMs) and autoregressive (AR) models with the same architecture and recipe {% cite ni2025diffusion %}. They fix the total tokens and shrink the unique data, so the data repeats for tens to hundreds of epochs. AR leads early. With enough repetition the DLM overtakes it on HellaSwag, MMLU and code. The crossover comes earlier with larger models and later with more or better data. They credit any-order modeling, extra compute per token and built-in noise augmentation.

## Strengths

The question matters. If unique data runs out before compute, which objective gets more out of each token? Within each comparison only the objective and the attention mask change. The authors released their training logs. A classmate rebuilt Figure 3 from them point for point.

## Weaknesses

The paper measures one thing: pretrained models on benchmarks. Nobody deploys a pretrained model. Two steps stand between this result and use, and the paper tests neither.

**Serving.** A DLM writes its answer by unmasking tokens over many denoising steps. Attention is bidirectional, so each step reprocesses the whole sequence. There is no standard KV cache. The output length is usually fixed in advance. Fewer steps means faster decoding but worse text, because tokens committed together are sampled independently. Inference stacks are built for AR. Commercial DLMs exist, such as Inception's Mercury and Google's Gemini Diffusion. They sell decoding speed, not data efficiency. The paper argues for a reason to use DLMs that the people who use them do not cite.

**Post-training.** Chat models are made with SFT, preference tuning and RL. PPO and GRPO need the log-probability of the sampled answer and the ratio between the new and old policy. AR gives both exactly, token by token, in one forward pass. A DLM does not. Its likelihood sums over every unmasking order, so only a bound is available, estimated from random masks. The importance ratio becomes a ratio of two noisy estimates. The rollout sampler uses heuristics, such as committing the most confident tokens first, that the bound does not describe. The unmasking order is a fixed rule, so RL cannot learn the order the paper credits for the gain. Rollouts dominate RL compute, and DLM rollouts are slow. Methods exist (d1, LLaDA 1.5, DiffuCoder), but they all approximate.

So the open question is not whether the crossover exists. It is whether the advantage survives into a model someone would ship.

## How it could have been improved

- Post-train both models with the same SFT and RL budget and compare after post-training.
- Report the inference cost to reach each score: forward passes, denoising steps and wall-clock time.
- Show where the trade pays off: the data and compute regimes in which a lab should choose a DLM.
