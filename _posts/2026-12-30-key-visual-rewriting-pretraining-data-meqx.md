---
title: "Visualizing Core ideas"
description: Model that answers 0.7% of two-hop questions correctly write useful practice examples for another model
paper: rewriting-pretraining-data
task: key-visual
by: [gilk717]
chart:
  chartjs: true # enables ```chartjs code blocks. Also available: echarts, plotly, vega_lite (see the showcase)
---

## Core idea

A model can combine two facts when both appear in its prompt, yet struggle to connect the same kinds of facts from memory. [Park et al.](https://arxiv.org/abs/2612.30115v1) show how that model can still write useful training examples for another learner.

They call this the **rewriting–pretraining gap**. A simple rewrite can change what the learner has to predict. Even an invented alias can give it practice linking two facts through a shared name.

## The figure

{% include figure.liquid path="assets/img/posts/rewriting-pretraining-data/figure_1.svg" class="img-fluid" alt="The rewriter produced 100% correct rewrites after retries but answered only 0.7% of held-out two-hop questions correctly. A separate learner averaged 48.6% exact match with original data, 70.0% with factual rewrites and 75.1% with fictional rewrites." caption="Names and aliases are illustrative. (a–b) The same rewriter in two evaluations. Over 99% of rewrites were correct on the first attempt (Table 4 and Appendix G.3.2). (c) Mean exact-match accuracy across three runs on synthetic data. Whiskers reproduce the ± values in Table 11." %}

## How to read it and why it is drawn this way

- **(a–b)** The two chains line up so you can see which names the model must recall when it gets only the question.
- **(a, c)** Teal links the fictional alias to the training condition that uses it. The researchers supplied a fixed mapping between names.
- **(c)** The last two rows use the same sentence templates. Assigning aliases instead of keeping each name unchanged raised mean accuracy by **5.1 percentage points**.
