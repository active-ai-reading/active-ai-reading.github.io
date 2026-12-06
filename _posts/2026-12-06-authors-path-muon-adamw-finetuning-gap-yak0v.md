---
title: "The authors' path: pretraining for post-training"
description: How the Muon-AdamW paper continues a line of work from Aditi Raghunathan's group at CMU on why the best pretrained model is not always the easiest one to fine-tune.
paper: muon-adamw-finetuning-gap
role: research
task: authors
by: yak0v
---

The paper comes from Aditi Raghunathan's group at Carnegie Mellon. Catherine Li and Jingchu Gai are joint first authors, Andrej Risteski is a coauthor, and Jacob Mitchell Springer and Raghunathan advised the work together. Read alongside the group's earlier papers, it is the third step in one sustained question: how do the choices made during pretraining shape what happens when the model is later fine-tuned?

## Aditi Raghunathan

[Aditi Raghunathan](https://www.cs.cmu.edu/~aditirag/) is an Assistant Professor in the Computer Science Department at CMU, where she leads the AI Reliability group. She received her PhD from Stanford in 2021, advised by Percy Liang. Her early work was on robustness, including certified defenses against adversarial examples. With Ananya Kumar and others she showed in [Fine-Tuning can Distort Pretrained Features and Underperform Out-of-Distribution](https://arxiv.org/abs/2202.10054) (ICLR 2022) that full fine-tuning can damage the features a model learned in pretraining, so that it does worse on data unlike the fine-tuning set.

Her group now lists "pre-training for post-training" as a research theme, next to continual learning without forgetting. The Muon-AdamW paper sits in that theme together with two related papers from the same group. In [Off-Policy Merging Beats On-Policy Self-Distillation for Continual Learning](https://arxiv.org/abs/2610.05872) (2026) the same concern about forgetting is approached from the fine-tuning side, by changing how the update is applied to the model.

## Jacob Mitchell Springer

[Jacob Springer](https://sprin.xyz) is a PhD student in the Machine Learning Department at CMU, advised by Raghunathan. Before CMU he worked on adversarial robustness with Melanie Mitchell and Garrett Kenyon, including [A Little Robustness Goes a Long Way](https://arxiv.org/abs/2106.02105) (NeurIPS 2021). At CMU his papers include [Repetition Improves Language Model Embeddings](https://arxiv.org/abs/2402.15449) (ICLR 2025) and a study of how sharpness-aware minimization changes the features a network learns.

His most direct link to this week's paper is [Overtrained Language Models Are Harder to Fine-Tune](https://arxiv.org/abs/2503.19206) (ICML 2025). It found that OLMo-1B pretrained on 3T tokens did more than 2% worse after instruction tuning than the same model stopped at 2.3T tokens, and called the effect catastrophic overtraining. The explanation offered there was that longer pretraining makes the parameters more sensitive to change, measured partly by adding Gaussian noise to the weights. The Muon-AdamW paper relates its margin-to-spread ratio to exactly this noise test.

## Catherine Li

Catherine Li is a coauthor of [Sharpness-Aware Pretraining Mitigates Catastrophic Forgetting](https://arxiv.org/abs/2605.02105) (Watts et al., 2026), with Springer and Raghunathan. That paper shows that pushing pretraining toward flatter minima, through sharpness-aware minimization, large learning rates or a shorter annealing phase, reduces forgetting during post-training. One example is a 31% reduction on OLMo-2-1B with a short sharpness-aware phase. The Muon-AdamW paper cites it as the reason to compare base models after fine-tuning and not by their pretraining loss.

Jingchu Gai, the other first author, has no other public papers that could be found.

## Andrej Risteski

[Andrej Risteski](https://andrejristeski.org) is an Associate Professor in the Machine Learning Department at CMU. He received his PhD from Princeton in 2017, advised by Sanjeev Arora, and was a Norbert Wiener Research Fellow at MIT before joining CMU in 2019. His work sits between machine learning and theoretical computer science, with the aim of explaining machine learning phenomena mathematically. His topics include generative models, sampling, representation learning, out-of-distribution generalization and neural language models, for example [A Latent Variable Model Approach to PMI-based Word Embeddings](https://arxiv.org/abs/1502.03520) (TACL 2016) and [Transformers are uninterpretable with myopic methods](https://arxiv.org/abs/2312.01429) (NeurIPS 2023).

He has not published on optimizers for pretraining or on forgetting before. The paper's second half is the kind of analysis his work is known for: a proof about one update step of gradient descent and Muon in a random linear associative memory, carried out in the limit where the dimension and the number of facts grow together.

## How the paper fits

The three papers form a sequence. The overtraining paper shows that more pretraining data can make a model harder to fine-tune. The sharpness-aware paper shows that the pretraining procedure can be changed to make forgetting smaller. The Muon-AdamW paper takes one specific pretraining choice, the optimizer, and shows that the answer depends on the data budget, with Muon ahead when data is small and AdamW ahead when it is large. Across all three, the lowest pretraining loss is not a reliable guide to which model adapts best, and the conclusion of this week's paper says so directly.
