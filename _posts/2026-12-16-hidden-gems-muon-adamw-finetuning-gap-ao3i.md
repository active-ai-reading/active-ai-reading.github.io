---
title: "What Else Matters for the Fine-Tuning Gap?"
description: "Two recent papers revisit forgetting and plasticity through update geometry and the design of adaptation experiments."
paper: muon-adamw-finetuning-gap
role: scouting
task: hidden-gems
by: [Reuvenspitz]
---

This week's paper shows that Muon's pretraining advantage over AdamW reverses after fine-tuning once the pretraining data budget is large enough, and explains the reversal through a property of the pretrained model, its margin-to-spread ratio. The fine-tuning side is varied too: the authors sweep learning rates and try replay and EWC, yet AdamW keeps its advantage at large data budgets in most settings. Two recent papers suggest that such gaps deserve a second look, since each finds that part of what looks like forgetting or lost plasticity comes from the training setup or from the design of the experiment, rather than from the pretrained model alone.

In [*What Predicts Forgetting in LoRA Fine-Tuning Across Optimizers?*](https://arxiv.org/abs/2612.02912) (Zhiyong Jin, December 2026), only the fine-tuning optimizer changes. Weight distance and KL on the new task fail to reliably predict forgetting, while a K-FAC Fisher-weighted update size measured on general text does considerably better. What matters is not only how large the update is, but also how it interacts with the model's input directions and loss sensitivity on general text: restricting LoRA updates to avoid the dominant general-text input directions reduced forgetting ninefold in one setting, without a clear drop in math accuracy. The paper also reports that the diagonal Fisher used by EWC, one of the mitigations tried in this week's paper, is an unreliable predictor of forgetting across optimizers.

In [*Selective Weight Decay Opens Two Mismatches Between a Language Model and Its Embedding Table*](https://arxiv.org/abs/2611.40743) (Issa Nakatsuka and Masayoshi Kubo, December 2026), longer-trained OLMo 2 checkpoints appear to lose plasticity when tested on embedding relearning, but the authors trace this to two mismatches created by selective weight decay: the embedding table grows, making the same learning rate a smaller relative step, and the rest of the network increasingly relies on the statistics of the original embedding rows. When the learning rate is scaled to the table and the new table is initialized from resampled rows of the old one, later checkpoints relearn faster than younger ones at the same relative step, and about as fast when each checkpoint uses its own best learning rate (with the rest of the network frozen).

These results suggest two experiments for this week's paper: parameter-group-specific learning rates that account for differences in weight scales, and a projection-based forgetting mitigation like the one in the first paper. Would either of them shift the Muon–AdamW crossover point?
