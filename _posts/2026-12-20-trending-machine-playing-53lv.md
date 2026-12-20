---
title: "Papers worth knowing this week"
description: "Two papers challenge conventional wisdom about optimizer selection across LLM pretraining and fine-tuning."
paper: muon-adamw-finetuning-gap
task: trending
by: [dan223322]
---

## Does Better Pretraining Mean Better Fine-Tuning?

### 1. [Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap](https://arxiv.org/abs/2611.03633)

While Muon achieves lower pretraining loss faster than AdamW, the authors find that beyond a sufficiently large pretraining data budget, AdamW-pretrained models achieve better fine-tuning performance with less catastrophic forgetting.

### 2. [The Ephemeral Cost of Switching Optimizers Across LLM Training Stages](https://arxiv.org/abs/2610.22650)

The authors find that switching between AdamW and Muon across training stages incurs little lasting performance penalty, suggesting that pretraining and fine-tuning optimizers can largely be selected independently.

## Why These Papers Matter

Together, these papers challenge the assumption that optimizing pretraining loss necessarily leads to better downstream models.

As post-training becomes increasingly important for LLM capabilities, perhaps we should evaluate pretraining optimizers based on three criteria:

- **Training efficiency** — How quickly does the model learn?
- **Plasticity** — How effectively can it acquire new capabilities?
- **Knowledge retention** — How much previously acquired knowledge survives fine-tuning?

An interesting open question is whether we can design optimizers that explicitly balance all three objectives throughout training.
