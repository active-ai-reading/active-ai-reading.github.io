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
    <p>Muon has recently emerged as a promising optimizer for pretraining large language models, offering a speedup
over AdamW in minimizing pretraining loss. However, it remains unclear whether Muon’s advantage persists
after fine-tuning. In this paper, we study the downstream behavior of Muon and AdamW and uncover a surprising
trend: beyond a sufficiently large pretraining data budget, AdamW outperforms Muon after fine-tuning. Moreover,
as model size increases, AdamW overtakes Muon at progressively smaller pretraining token–parameter ratios.
To explain this reversal, we view fine-tuning as a perturbation of the outputs and introduce the margin-to-spread
ratio, which measures how far the correct logit lies above the wrong ones relative to how widely the wrong
logits are spread. In language models, Muon has the larger margin-to-spread ratio at small data budgets and
AdamW at large ones, mirroring the fine-tuning trend. In a linear associative memory, we prove that after one
update the margin-to-spread ratio of gradient descent gains on that of Muon as the data budget grows, and
simulations show that this trend persists after extended training.
</p>
    <p><a href="https://arxiv.org/abs/2611.03633v2">Read the original abstract by Li et al.</a></p>
  </div>
  <div class="after">
    <span class="label">After · rewritten abstract</span>
    <p>Muon has recently emerged as a promising alternative to AdamW for pretraining large language models, offering faster convergence to lower pretraining loss. However, it remains unclear whether this advantage persists after fine-tuning. We investigate this question and find that the answer depends on the amount of pretraining data. At small data budgets, models pretrained with Muon achieve a better balance between learning new tasks and retaining prior knowledge. Surprisingly, as the amount of pretraining data increases, AdamW overtakes Muon after fine-tuning, even though Muon continues to achieve lower pretraining loss.</p>
  </div>
</div>

## What I changed and why

I kept the original narrative while removing the theoretical analysis and technical details to focus on the main empirical finding and its significance.
