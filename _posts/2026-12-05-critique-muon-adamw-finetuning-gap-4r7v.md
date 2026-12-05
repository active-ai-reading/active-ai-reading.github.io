---
title: "Critique of Muon vs AdamW after fine-tuning"
description: Extensive empirical evidence that Muon's pretraining advantage reverses at fine-tuning, but the GD-based theory might not fully explain the gap.
paper: muon-adamw-finetuning-gap
task: critique
by: [TalSokolov]
---

## Summary of the claims

The paper investigates Muon vs. AdamW fine-tuning performance. 

While Muon consistently achieves lower pretraining loss than AdamW, this advantage can reverse at fine-tuning, reflected by an empirical fine-tuning gap (defined as the distance between learning-forgetting tradeoff curves).
They show that the reversal depends on the pretraining data budget: at small budgets Muon wins at fine-tuning, and at larger budgets this trend reverses. 
Furthermore, as model size grows, AdamW overtakes Muon at progressively smaller data budgets. 
This holds in both the lowest-pretraining-loss and best-frontier settings, and across four fine-tuning datasets.

To uncover the underlying mechanism, they frame fine-tuning as an output perturbation and introduce a new diagnostic metric, 
the Margin-to-Spread Ratio (MSR), which characterizes output robustness. Higher MSR values indicate better robustness. 
Under this metric, they analyze a toy setup (linear associative memory) to mathematically prove that after a single update step, 
the MSR of gradient descent (GD) gains on that of Muon as the data budget grows, a trend that multi-step simulations confirm persists.
They further confirm on pretrained language models that Muon has the higher MSR at small budgets and AdamW at large ones.

## Strengths

First, the paper is well organized and clearly written: the abstract, introduction, and preliminaries set out a clear goal and experimental framework. 
This work moves logically from isolating the Muon-AdamW fine-tuning gap to systematically sweeping the key factors (model size, data budget, learning rates, fine-tuning datasets, etc.), 
which gives it a strong empirical foundation. 
A theoretical analysis is a valuable complement to the experiments, 
and the proposed Margin-to-Spread Ratio (MSR) seems like a useful diagnostic for output robustness and the learning-forgetting tradeoff.

## Weaknesses

My main concern is the theoretical framework. The analysis compares GD with Muon, and it isn't clear to me that this explains the Muon-AdamW gap. 
They seem to acknowledge this in "Additional Results for Section 4 and Appendix B", where the MSR ratio is reported to reach lower values.
The experimental sweep might have also been missing some potentially important parameters, such as batch size.
Finally, some smaller points: The order of the figures doesn't always follow the text, in section 3.2 for example the read order is figure 3, then 1, then 12.
Some terms, such as the Pareto frontier, would benefit from adding definition.

## How it could have been improved

A bit point-to-point with the weaknesses:
The theoretical analysis could be strengthened by extending it to AdamW, or to a closer surrogate. 
It could also help to sweep additional hyperparameters, again as suggested, such as batch size. 
Finally, the presentation might benefit from placing figures closer to where they are discussed and in the order they are referenced.

## Verdict

Yes, I would accept it. 
I think it is an important investigation, well established in this paper, and it opens the way for further work to better balance the optimization setups. 
