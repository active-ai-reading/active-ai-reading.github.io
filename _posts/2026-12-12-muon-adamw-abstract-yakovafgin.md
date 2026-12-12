---
title: "When AdamW overtakes Muon after fine-tuning"
description: "A rewritten abstract that opens with the reversal and shows how model size shifts the crossover."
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
    <p>Muon can give a language model lower pretraining loss and still leave it harder to fine-tune. We pretrain models with 30M to 600M parameters using Muon or AdamW, then fine-tune them on four datasets. With fewer pretraining tokens, Muon gives a better trade-off between learning the new task and retaining performance on the pretraining data. With more tokens, AdamW gives the better trade-off, even though Muon still achieves lower pretraining loss. On StackMathQA, the crossover occurs at 320 pretraining tokens per parameter for a 30M-parameter model and at 10 for a 600M-parameter model.</p>
    <p>We see a similar reversal in the margin-to-spread ratio, which measures how far the correct token’s score sits above the average score of the alternatives, in units of their standard deviation. In a simplified model of associative memory, we prove that with enough data, one gradient descent step gives a higher ratio than one Muon step. Simulations of longer training show the same trend.</p>
  </div>
</div>

## What I changed and why

- **Open with the reversal.** The original starts with Muon’s promise as a pretraining optimizer and asks whether the advantage carries over. The rewrite puts the two stages in the first sentence so readers immediately see how lower pretraining loss can coexist with a worse outcome after fine-tuning.
- **Give “outperforms” a concrete meaning.** The paper compares how well a model learns the new task while retaining performance on the pretraining data. The StackMathQA numbers from Figure 2 show how much the crossover can move with model size on one dataset.
- **Say where each result comes from.** The margin-to-spread ratio follows a similar trend in the language models. The proof compares one step of gradient descent and Muon in a simplified memory model, and the longer-run result comes from simulations.

Three abstracts about cross-lingual evaluation informed these edits. Gaber et al. make the question concrete with two copies of the same language. ECLeKTic explains how the benchmark turns transfer into a testable question. Global PIQA gives a numerical example and names the split where it occurs. [Gaber et al.](https://arxiv.org/abs/2609.19291) · [ECLeKTic](https://arxiv.org/abs/2502.21228) · [Global PIQA](https://arxiv.org/abs/2510.24081)
