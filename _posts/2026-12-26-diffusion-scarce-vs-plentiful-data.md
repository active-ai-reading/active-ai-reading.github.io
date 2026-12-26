---
title: "The core idea: diffusion wins when data is scarce, AR when it is plentiful"
description: "The paper's main result in two small charts."
paper: diffusion-super-data-learners
task: key-visual
by: [liadber]
---

{% include figure.liquid path="assets/img/posts/2026-12-26-diffusion-scarce-vs-plentiful-data/scarce-vs-plenty.png" class="img-fluid rounded" caption="Diffusion overtakes autoregressive (AR) models when data is scarce. The circle marks the crossover." %}

Both charts compare models of the same size, trained on the same total number of tokens. On the left, they saw a small dataset 192 times. On the right, they saw a much larger one once.

When data is scarce, AR learns quickly and then stalls, and diffusion passes it. When data is plentiful, AR leads the whole way. What surprised me is how little diffusion changes: it finishes at about 47% on the left and 48% on the right. AR drops from about 59% to 36%.

The charts show one benchmark, HellaSwag, but MMLU and validation loss point the same way in these runs. The advantage has a price: the authors estimate that diffusion needs at least 100 times more training compute than AR to reach its best performance.

*Curves are read from Figure 1 of the [paper](https://arxiv.org/abs/2511.03276) (1B-parameter models), so the values are approximate.*
