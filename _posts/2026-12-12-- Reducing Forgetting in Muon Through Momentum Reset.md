---
title: "Reducing Forgetting in Muon Through Momentum Reset"
description: How Muon's stale momentum contributes to forgetting and why a simple momentum reset can help preserve previously learned knowledge.
paper: muon-adamw-finetuning-gap
task: teach
by: [NettaShemesh103]
---

## Why this matters

In *Pretraining Data Scale Reverses the Muon–AdamW Fine-Tuning Gap*, Li et al. show that despite Muon's lower pretraining loss, AdamW achieves a better learning–forgetting tradeoff at sufficiently large pretraining data budgets.

The authors investigate forgetting through the robustness of the knowledge encoded in the model's weights.

While looking for papers citing this work, I came across a recent paper by Xu and Jiang (December 2026), *When Momentum Becomes Stale: Avoidable Forgetting in Muon at Language Model Data Switches*, which offers a complementary perspective: forgetting can also originate from the optimizer's internal memory.

Interestingly, some of this forgetting can be avoided through a simple intervention.

## The idea

### When momentum becomes stale

Muon maintains a momentum buffer that accumulates past gradients:

$$
M_t=\beta M_{t-1}+(1-\beta)G_t
$$

When the training data distribution changes, the buffer still contains information from the previous distribution. This is called **stale momentum**.

After $k$ optimization steps following the transition, the momentum can be decomposed into:

$$
M_k=
\underbrace{\beta^kM_0}_{\text{Stale momentum}}
+
\underbrace{(1-\beta)\sum_{t=1}^{k}\beta^{k-t}G_t}_{\text{New momentum}}
$$

Although the stale component decays exponentially, Muon's orthogonalization pushes singular values toward one, allowing old gradient directions to retain substantial influence on weight updates even as their magnitude decreases.

### A surprisingly simple solution

The authors investigate clearing Muon's momentum buffers at the data transition:

$$
(W_0,M_0)\longrightarrow(W_0,0)
$$

Importantly, the model's weights remain unchanged. Only the accumulated gradient history of the Muon-updated matrices is discarded.

### Does it actually reduce forgetting?

The researchers train language models on web text and then switch to Python code for a 300-step annealing stage.

They compare four configurations:

- Muon with retained momentum.
- Muon with cleared momentum.
- AdamW with retained optimizer state.
- AdamW with cleared first moment.

{% include figure.liquid path="assets/img/posts/Muon_forgetting.png" class="img-fluid rounded" %}


*Figure 1(a–b), from Xu and Jiang (2026), [original figure](https://arxiv.org/pdf/2612.10927#page=2).*

The left panel measures forgetting through the loss on the original web-text distribution, while the right panel measures learning through the loss on Python code.

Two observations stand out:

- **Less forgetting:** Clearing Muon's momentum reduces the final web-text loss by approximately 0.13 nats per token.
- **No learning penalty:** The code loss remains comparable and even improves slightly in the main experiment.

When accounting for the benefits of clearing both optimizers' momentum, the authors attribute 55–62% of Muon's excess forgetting in their main configuration to stale momentum.

They also demonstrate the benefits of clearing on public checkpoints ranging from 360M to 7B parameters.

### Connecting the two papers

While Li et al. investigate forgetting through the robustness of the knowledge encoded in the model's weights, Xu and Jiang identify a complementary mechanism: the persistence of historical gradients in the optimizer's state. Although resetting momentum has not been shown to resolve the crossover TPR observed in the original paper, it highlights a practical way to reduce forgetting when transitioning between data distributions. Together, these findings suggest that reducing forgetting requires considering not only what the model has learned, but also what the optimizer remembers.

**Sometimes, helping a model remember requires making its optimizer forget.**

## Learn more

- [When Momentum Becomes Stale: Avoidable Forgetting in Muon at Language Model Data Switches](https://arxiv.org/abs/2612.10927) — Sections 4.1, 4.4 and 5.2.
- [Pretraining Data Scale Reverses the Muon–AdamW Fine-Tuning Gap](https://arxiv.org/abs/2611.03633) — Section 4.
- [Muon: An Optimizer for Hidden Layers in Neural Networks](https://kellerjordan.github.io/posts/muon/) — Background on Muon's orthogonalization.