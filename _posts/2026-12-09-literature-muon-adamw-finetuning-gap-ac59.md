---
title: "Literature review of Muon vs AdamW after fine-tuning"
description: 4 cruical topics that precced the article
paper: muon-adamw-finetuning-gap
task: literature
by: [matan2001]
---

<!-- Keep the block for your task, delete the others. To cite, add the BibTeX to _bibliography/references.bib and use the cite tag (see the guide page). -->



<!-- LITERATURE REVIEW -->

This paper is mainly related to four areas of research: optimization in LLMs, catastrophic forgetting, the connection between pretraining and fine-tuning, and associative memory.

## 1. Muon and pretraining efficiency

Muon was introduced by **Jordan et al.** as an optimizer that approximately orthogonalizes the momentum update matrix, while AdamW scales parameter updates element-wise [(Jordan et al., 2024)](https://kellerjordan.github.io/posts/muon/). Later, **Liu et al.** showed that Muon can be used to train LLMs more efficiently than AdamW [(Liu et al., 2025)](https://arxiv.org/abs/2502.16982). However, **Wen et al.** showed that this advantage depends on both the model size and the amount of training data [(Wen et al., 2026)](https://arxiv.org/abs/2509.02046).

Most of these works compare optimizers based on their pretraining loss. This paper instead asks whether the advantage of Muon during pretraining also translates into better performance after fine-tuning.

## 2. Catastrophic forgetting

Catastrophic forgetting describes the phenomenon in which a neural network loses previously learned knowledge when trained on new data. **Goodfellow et al.** studied this phenomenon in networks trained using gradient-based methods [(Goodfellow et al., 2014)](https://arxiv.org/abs/1312.6211). Later works proposed different ways to reduce forgetting. For example, **Kirkpatrick et al.** proposed Elastic Weight Consolidation (EWC), which penalizes changes to parameters that are important for previously learned tasks [(Kirkpatrick et al., 2017)](https://doi.org/10.1073/pnas.1611835114).

This is also related to the **stability–plasticity dilemma**, which describes the trade-off between learning new information and preserving existing knowledge.

What is different about this paper is that instead of trying to reduce forgetting during fine-tuning, it studies how the choice of optimizer during pretraining affects the amount of forgetting later on.

## 3. The connection between pretraining and fine-tuning

One of the most relevant works to this paper is **Overtrained Language Models Are Harder to Fine-Tune** by Springer et al. They showed that increasing the amount of pretraining can actually make a model harder to fine-tune, even though its pretraining loss improves. They also showed that overtrained models become more sensitive to perturbations in their weights [(Springer et al., 2025)](https://arxiv.org/abs/2503.19206).

Another related work is **Sharpness-Aware Pretraining Mitigates Catastrophic Forgetting** by Watts et al., which shows that using Sharpness-Aware Minimization (SAM) during pretraining can reduce forgetting during fine-tuning [(Watts et al., 2026)](https://arxiv.org/abs/2605.02105).

The current paper builds on these ideas by comparing the robustness of models pretrained with Muon and AdamW. It also introduces the margin-to-spread ratio (MSR) as a way to estimate robustness based on the model's logits, without actually perturbing its weights.

## 4. Associative memory (the theoretical part)

Since analyzing an entire LLM mathematically is difficult, several papers use a simpler model in which a single weight matrix learns associations between key-value pairs.

**Kim et al.** used this setup to study how many facts a model can learn after a single optimization step using different optimizers [(Kim et al., 2026)](https://arxiv.org/abs/2603.26554). **Li et al.** used a similar setup to understand why models trained with Muon can converge faster than those trained with gradient descent [(Li et al., 2026)](https://arxiv.org/abs/2602.05725), while **Wang et al.** studied why training with Muon helps models learn facts that appear less frequently in the training data [(Wang et al., 2026)](https://arxiv.org/abs/2509.26030).

This paper uses a similar approach but asks a different question. Instead of looking at how quickly or how many facts a model can learn using different optimizers, the authors study how easily the model forgets these facts when its weights are changed.

Using random matrix theory, the authors analyze the singular values of the gradient matrix and show that, after a single optimization step, gradient descent gains an advantage over Muon in terms of MSR at sufficiently large data budgets.

## The one it argues with

Probably the most interesting paper to compare this work with is **Muon Learns More Robust and Transferable Features than Adam** by Ruan et al. They showed that models trained with Muon learn more robust representations and that these representations transfer better to downstream tasks [(Ruan et al., 2026)](https://arxiv.org/abs/2606.09658).

The current paper finds a similar advantage for Muon at smaller pretraining budgets but shows that its advantage in the learning–forgetting trade-off reverses as the amount of pretraining data increases.

However, the two papers do not directly contradict each other, since they measure robustness differently. Ruan et al. mainly study robustness to changes in the input, while this paper studies robustness to changes in the model's weights. Another difference is that this paper considers both the size of the logit margins and their spread through the MSR.

## Bigger picture

The paper relates to the broader idea of the **implicit bias of optimizers**. **Pascanu et al.** discuss how different optimizers can lead to different solutions, even when the models are trained on the same data using the same loss function [(Pascanu et al., 2025)](https://arxiv.org/abs/2507.12224).

What I find particularly interesting about this paper is that Muon achieves better pretraining loss but can still produce a model that is harder to fine-tune. This suggests that when comparing pretraining optimizers, we should consider not only how efficiently models learn information, but also how easily they forget it during further training.

It also raises the question of whether we can modify Muon's orthogonalization process to maintain its advantage during pretraining while reducing forgetting during fine-tuning.


