---
title: "Papers worth knowing this week - from Neurips 2026"
description: Two standout NeurIPS 2026 LLM papers examining how looped Transformers maintain stable latent-space reasoning at test time and why on-policy self-distillation can degrade long-horizon thinking models.
paper: diffusion-super-data-learners
task: trending
by: gilk717
---
# Papers worth knowing this week

Both are from Nurips 2026

- **[A Mechanistic Analysis of Looped Reasoning Language Models (Blayney et al., April 2026)](https://arxiv.org/abs/2604.11791):** Investigates how looped Transformers reason in latent space, showing that stable models converge to cyclic fixed points that mirror the depth-wise inference stages of standard feedforward networks. The authors demonstrate that architectural choices like input injection and residual normalization dictate whether these dynamics remain stable enough to extrapolate to more reasoning loops at test time.
- **[Rethinking On-Policy Self-Distillation for Thinking Models (Kaur et al., July 2026)](https://arxiv.org/abs/2607.05184):** Shows that while on-policy self-distillation with privileged gold demonstrations boosts thinking models at short token budgets, it degrades performance at long budgets by shortening responses and suppressing test-time search. Because the hindsight-biased teacher penalizes uncertainty and self-correction tokens, sparser privileged context is needed to preserve exploratory reasoning.
