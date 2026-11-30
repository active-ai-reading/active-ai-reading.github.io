---
title: "Muon vs AdamW after fine-tuning: poster"
description: Communicating the core ideas of Muon vs AdamW after fine-tuning.
paper: muon-adamw-finetuning-gap
task: extras
by: [gilk717]
---

{% include figure.liquid path="assets/img/posts/Muon-AdamW-web-poster.png" class="img-fluid rounded" avoid_scaling=true zoomable=true alt="Scientific poster summarizing 'Pretraining Data Scale Reverses the Muon–AdamW Fine-Tuning Gap' (CMU): shows (1) fine-tuning gap vs. pretraining TPR on 60M StackMathQA flipping in AdamW's favor at 80 TPR, (2) crossover TPR dropping from 320 at 30M to 10 at 600M parameters, and (3) a Margin-to-Spread Ratio (MSR) logit example illustrating why AdamW's tighter wrong-token spread resists catastrophic forgetting at scale." %}
