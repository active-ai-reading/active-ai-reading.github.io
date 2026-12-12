---
title: "When AdamW overtakes Muon after fine-tuning"
description: "How much pretraining data does it take for AdamW to overtake Muon?"
paper: muon-adamw-finetuning-gap
task: abstract
by: [yakovafgin]
---

<div class="before-after">
  <div class="before">
    <span class="label">Before · original excerpt</span>
    <p>“However, it remains unclear whether Muon’s advantage persists after fine-tuning.”</p>
    <p><a href="https://arxiv.org/abs/2611.03633v2">Read the original abstract by Li et al.</a></p>
  </div>
  <div class="after">
    <span class="label">After · rewritten abstract</span>
    <p>Muon achieved lower pretraining loss than AdamW at every data budget we tested. Did this advantage survive fine-tuning? Across four datasets, models pretrained with Muon learned the new task with less forgetting at small pretraining budgets. At larger budgets, models pretrained with AdamW did better on this trade-off. As model size increased, AdamW overtook Muon at fewer pretraining tokens per parameter. On StackMathQA, the crossover fell from 320 tokens per parameter for a 30M-parameter model to 10 for a 600M-parameter model.</p>
  </div>
</div>

## What I changed and why

I made the trade-off between learning and forgetting explicit and added one example from Figure 2 to show how much the crossover shifts.
