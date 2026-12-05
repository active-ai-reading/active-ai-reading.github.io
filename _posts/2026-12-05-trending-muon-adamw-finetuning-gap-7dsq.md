---
title: "When does Muon have the edge?"
description: "Two recent papers look at why Muon can speed up pretraining and how a Muon variant performs during fine-tuning."
paper: muon-adamw-finetuning-gap
task: trending
by: [deamir]
---

In this week’s paper, Muon achieved lower pretraining loss, while AdamW gave a better balance between learning new tasks and retaining prior knowledge after fine-tuning at larger pretraining data budgets.

- **When and Why Muon Wins: A Complexity-Theoretic Separation from SGD** (Nov 30, 2026). Tao et al. show that Muon’s theoretical speedup over momentum SGD grows when gradient noise is concentrated in a few directions, a pattern they observe in the language-model layers they study. [Paper](https://arxiv.org/abs/2611.41906) · [December research roundup](https://esscher.com/2026/12/02/daily/)
- **Muon-RT: Reusing the Teacher’s Trajectory for Momentum-Free Muon for LLM Self-Distillation** (Oct 30, 2026). Das et al. use the difference between the teacher and student weights in place of Muon’s separate momentum buffer, gaining 2.6 percentage points in average accuracy over AdamW while using 42% less persistent memory in their Qwen2.5-7B-Instruct fine-tuning experiment. [Paper](https://arxiv.org/abs/2610.41104) · [Hugging Face Daily Papers](https://huggingface.co/papers/2610.41104)
