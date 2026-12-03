---
title: "Optimizer gains that do not survive the next stage: three recent papers nobody is sharing"
description: "Three November 2026 papers that, like this week's, find that what an optimizer buys you in pretraining can vanish or flip later."
paper: muon-adamw-finetuning-gap
role: scouting
task: hidden-gems
by: [Tomeratia]
---

This week's paper shows that Muon's pretraining advantage over AdamW can **reverse after fine-tuning** once the pretraining data budget is large enough. The broader lesson is that you cannot judge an optimizer by the stage where it was measured. I looked for recent papers that test the same lesson from other directions. None of the three below appears on the Hugging Face daily papers list, and all three were posted in mid-November, about ten days after this week's paper.

**[Do Pretraining Optimizer Gains Transfer to KL Distillation?](https://arxiv.org/abs/2611.19419)** (Ghita & Desai, 14 Nov 2026):
Compares AdamW, AdaGrad, two Shampoo variants, SOAP and Muon for distilling four Qwen teacher-student pairs, and finds that none of the matrix optimizers beats AdamW on the quality-versus-time trade-off: the pretraining gains simply do not carry over to this post-training stage.

**[Delayed Effects of Temporary Weight Decay in Muon Pretraining](https://arxiv.org/abs/2611.17876)** (Arefin, Shwartz-Ziv et al., 13 Nov 2026):
In Muon-trained models from 162M to 3.4B parameters, a weight-decay window that *hurts* the loss when it ends can *help* it at the end of training, because it leaves smaller weight norms (and so larger relative steps) long after it is removed; their conclusion is to judge an optimizer choice at the final budget, not at the moment you change it.

**[Grokking Can Be Steered: Selecting Desirable Solutions By Choice Of Learning Rule](https://arxiv.org/abs/2611.19477)** (Sager et al., 14 Nov 2026):
On modular addition, every optimizer that groks learns the same Fourier algorithm, but Adam, Muon and Shampoo build it in a small, concentrated set of neurons, while a per-neuron normalizer (Nero) spreads it over almost the whole layer; the concentrated circuits transfer about twice as fast to a related task, because they still have unused neurons to recruit.

## How they connect to this week's paper

- **Same question, different second stage.** This week's paper uses fine-tuning as the second stage. The distillation paper uses KL distillation and reaches a similar answer: AdamW is hard to beat after pretraining, whatever won *during* pretraining.
- **"Measure at the end" is a recurring warning.** The weight-decay paper is about one optimizer, not two, but it makes the same methodological point: an intervention can look bad at one checkpoint and good at another. This week's crossover (Muon ahead at small data budgets, AdamW ahead at large ones) is the same kind of effect across budgets.
- **A possible mechanism.** This week's paper explains the reversal with the *margin-to-spread ratio* of the logits. The grokking paper gives a different, neuron-level view: the optimizer's normalization decides how many neurons carry the solution, and that changes how easily the network adapts to a new task. It is a small toy setting, but it suggests a question for class: does Muon leave a large model with more, or fewer, "free" neurons for fine-tuning to use?

## How I found them

I searched arXiv for papers from November 2026 that mention Muon together with fine-tuning, forgetting or optimizers, and kept those that compare optimizers **across two stages** (or across budgets). Then I checked that none of them was on the Hugging Face trending papers list. Most Muon papers this month are about making Muon faster or distributed; these three are the few that ask what happens *after* the stage where Muon is usually evaluated.

## Questions for class

- The distillation paper uses an instruction-tuned starting point, so the pretraining optimizer is not even varied there. Would the answer change if the students had been pretrained with Muon?
- If the weight-decay paper is right that norms matter long after the intervention, could part of the Muon-AdamW fine-tuning gap be a weight-norm effect rather than a logit-geometry effect?
