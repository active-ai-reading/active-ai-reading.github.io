---
title: "Papers worth knowing this week"
description: Two recent papers exploring how diffusion and autoregressive language models can benefit from each other.
paper: diffusion-super-data-learners
task: hidden-gems
by: [shaharOssy]
---

## Introduction

Following this week's paper, I looked for recent studies that combine ideas from diffusion and autoregressive language models.

Both selected papers were published in December 2026. Neither was found on the Hugging Face Trending Papers list, and both had very few GitHub stars at the time of my search.

## Paper 1: Language Denoising Objectives Extend the Value of Limited Data

**Authors:** Justin Lovelace et al. (Cornell University and Stanford University)

**Published:** December 10, 2026 – NeurIPS 2026

[Paper](https://arxiv.org/abs/2612.16107) | [GitHub](https://github.com/justinlovelace/language-denoising-scaling)

**Popularity:** 1 GitHub star.

The researchers show that adding random masking and text reconstruction tasks to autoregressive training reduces the overfitting penalty by almost half, allowing models to learn more from repeated training data.

**Connection to this week's paper:** This week's paper identifies random masking as one of the advantages of diffusion models. This study shows that autoregressive models can also benefit from this idea without changing their architecture.

## Paper 2: DiffAR – Intra-Block Autoregressive Decoding for Efficient Diffusion Language Models

**Authors:** Peng Xu, Jingwei Zhang and Jiacheng Sun (Huawei)

**Published:** December 2026

[Paper](https://arxiv.org/abs/2612.30417) | [GitHub](https://github.com/BellXP/DiffAR)

**Popularity:** 0 GitHub stars.

The researchers combine parallel block encoding with autoregressive token generation, achieving almost twice the generation speed of a standard 1B autoregressive model with similar average scores across six benchmarks.

**Connection to this week's paper:** Instead of treating diffusion and autoregressive models as competing approaches, this paper explores how they can work together within a single model.

One limitation is that faster generation can reduce performance on tasks such as mathematical reasoning and coding.

## Final thoughts

I find both papers interesting because they explore ways to combine the strengths of diffusion and autoregressive models rather than choosing between them.

I would like to see more research on models that combine the data efficiency of diffusion with the advantages of autoregressive generation.
