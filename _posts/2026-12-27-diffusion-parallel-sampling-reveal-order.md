---
title: "Diffusion models: parallel sampling and reveal order"
description: "Two papers on what diffusion models can compute in parallel and how to choose which token to reveal next."
paper: diffusion-super-data-learners
task: hidden-gems
by: [roey-magen]
---

## Diffusion Language Models are Provably Optimal Parallel Samplers

[Paper](https://arxiv.org/abs/2512.25014) — Haozhe Jiang, Nika Haghtalab, and Lijie Chen.

The authors show that diffusion models can achieve optimal parallel sampling by simulating a computational circuit layer by layer: all operations in a layer run together, so the number of generation rounds matches the circuit's depth. They construct both the token predictor and the reveal strategy, leaving open how to find effective reveal orders for trained models.

This motivates a practical question: which token positions should a diffusion model reveal next?

The next paper explores how to learn such a reveal strategy.

## Scheduling Thoughts: Learning the Order of Thought in Diffusion Language Models

[Paper](https://arxiv.org/abs/2606.23567) — Jiawei Xu, Minghui Liu, Aakriti Agrawal, Yifan Chen, and Furong Huang.

The authors keep the diffusion model fixed and train a small policy to choose which token position to reveal next, rewarding orders that make the correct tokens easier for the model to predict. On Sudoku, this improves accuracy from 82.0% with the best rule-based strategy to 91.8%, showing that a better reveal order can improve results without changing the token predictor.
