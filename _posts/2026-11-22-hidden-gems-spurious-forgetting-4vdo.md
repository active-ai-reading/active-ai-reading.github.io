---
title: "Trending papers on forgetting in finetuning"
description: "Five recent papers, not cited by this week's paper and ranked by Hugging Face upvotes per day, on when knowledge lost in finetuning is really gone."
paper: spurious-forgetting
task: trending
by: [EylonKrause]
---

This week's paper finds that finetuning on new facts makes recall of old facts collapse, recover on its own, and then slowly erode, which raises the question of when lost knowledge is really gone. My rule for a trending pick: first posted on arXiv between August 22 and November 22, 2026, not cited by this week's paper, and ranked by Hugging Face upvotes per day since submission (counted on December 23). From the top of that ranking I kept the five papers in which keeping old knowledge is a main result rather than a side note.

## Can an update avoid what it would break?

**[CurvDelta: Low-Curvature Delta Modeling For Surgical Learning and Unlearning](https://arxiv.org/abs/2611.24654)** (Xiao et al., 2026). Restricting finetuning updates to a low-curvature space, in which a loss on general capabilities barely changes, gives a better trade-off between learning math or code and keeping general capabilities, and on the TOFU and MUSE unlearning benchmarks its retention comes close to retraining from scratch. It treats forgetting as a property of the update's direction, which is also how this week's paper separates a shared, recoverable shift from the slow erosion. (24 upvotes in 35 days, 0.69 per day.)

## Does the form of the update decide how much is lost?

**[The Surprising Effectiveness of Deleting Weights in LLM Post-Training](https://arxiv.org/abs/2611.10866)** (Lu et al., 2026). Learning a mask that zeroes fewer than 0.05% of the weights matches full finetuning in RL, supervised finetuning and on-policy distillation, and under RL it keeps prior-task accuracy near the base model while full finetuning, LoRA and random sparse finetuning lose up to 5.4 points. Whether so small an update also avoids the shared shift behind the collapse in this week's paper is an open question. (27 upvotes in 46 days, 0.59 per day.)

## What predicts how much a model forgets?

**[Continually Post-training Small Models via Synthetic Self-distillation](https://arxiv.org/abs/2610.13113)** (Koh et al., 2026). In continual post-training of small models, both poor learning and forgetting correlate linearly with how far the finetuned model's distribution shifts, and having a slightly larger model from the same family rewrite the training data in the small model's own distribution beats six other methods on 14 retention benchmarks. A single measure of shift that predicts forgetting sits close to this week's account, where a shared shift toward the new answers explains the part of forgetting that comes back. (37 upvotes in 75 days, 0.49 per day.)

## Can good scores hide forgetting?

**[On the Generalization Limitation of On-Policy Distillation for Post-RL Consolidation](https://arxiv.org/abs/2611.05609)** (Wang et al., 2026). On-policy distillation from one or several teachers reaches about 96 to 103% of the teachers' in-distribution scores, yet its out-of-distribution scores stay 2.5 to 16% below the base model, and patching based on update geometry plus replay that preserves the base model improves them. It is the mirror image of this week's paper: there, recall that looks lost is partly still there; here, ability that looks kept is partly gone outside the training distribution. (23 upvotes in 50 days, 0.46 per day.)

## How long do finetuned facts last?

**[Continual Learning Mechanisms Compose for Long-Horizon Memorization](https://arxiv.org/abs/2609.06986)** (Zhang et al., 2026). Over 100 sequential finetuning tasks of query-answer facts, with no earlier data kept, naive finetuning retains 1.2% of the old facts, and combining data, function and weight anchors with merged LoRA raises this to 34.9%. Its forgetting score is the drop from each task's best accuracy to its final one, which does not separate a recoverable loss of access, as in this week's paper, from facts that are really gone. (48 upvotes in 107 days, 0.45 per day.)

An earlier version of this post listed papers this week's paper builds on, such as Zheng et al. (2025), Lanzillotta et al. (2026) and Springer et al. (2025); those are related work, not trending picks.
