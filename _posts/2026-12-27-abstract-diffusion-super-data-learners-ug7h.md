---
title: "Rewriting the abstract of Diffusion LMs as data learners"
description: Repeated training on a fixed dataset allows diffusion models to surpass autoregressive models
paper: diffusion-super-data-learners
task: abstract
by: [NicolasRW]
---

<!-- Keep the sections that fit your task, delete the rest. -->

## What I changed and why

The original abstract introduces the main finding before establishing the motivation and research question. I reorganized it to make it more clear why it is worth investigating, how they approach the problem, and make the results clear. I also distinguish the experimental findings from the proposed explanations.

## Before and after

<div class="before-after">
  <div class="before"><span class="label">Before</span>
  Under strictly controlled pre-training settings, we observe a Crossover: when unique data is limited, diffusion language models (DLMs) consistently surpass autoregressive (AR) models by training for more epochs. The crossover shifts later with more or higher-quality data, earlier with larger models, and persists across dense and sparse architectures. We attribute the gains to three compounding factors: (1) any-order modeling, (2) super-dense compute from iterative bidirectional denoising, and (3) built-in Monte Carlo augmentation; input/parameter noise improves AR under data constraint but cannot close the gap. At scale, a 1.7B DLM trained with a ∼1.5T-token compute budget on 10B unique Python tokens overtakes an AR coder trained with strictly matched settings. In addition, a 1B-parameter DLM achieves &gt;56% accuracy on HellaSwag and &gt;33% on MMLU using only 1B tokens, without any special tricks, just by repeating standard pre-training data. We also show that rising validation cross-entropy does not imply degraded downstream performance in this regime.
  </div>
  <div class="after"><span class="label">After</span>
  As language models scale, the limited availability of high-quality training data motivates studying how much additional performance can be gained by repeatedly training on the same data. However, it remains unclear how autoregressive (AR) and diffusion language models (DLMs) differ in their ability to benefit from repeated exposure to the same data. We perform controlled pre-training experiments, varying the amount and quality of unique training data, model size, and architecture. We find that, although AR models learn faster during the initial stages of training, DLMs surpass them after sufficiently many epochs when unique training data is limited. The number of training epochs DLMs need to outperform AR models increases with the amount and quality of training data but decreases with model size. We examine three factors that can contribute to this effect: any-order modeling, increased computation during training and inference, and implicit data augmentation through the diffusion objective. At scale, a 1.7B-parameter DLM trained on 10B unique Python tokens for approximately 150 epochs outperforms its AR counterpart on code generation benchmarks. Furthermore, a 1B-parameter DLM trained on 1B unique tokens for 480 epochs achieves 56% accuracy on HellaSwag and 33% on MMLU. Our results suggest that DLMs offer a promising alternative to AR when the availability of training data is the limiting factor.
  </div>
</div>


## The general rule

Establish the research question before presenting its answer. Structure the abstract so that each sentence follows naturally from the previous one: context, research question, approach, findings, and implications.

<!-- For key-points: list the 3 points most readers should leave with, where the paper currently says them, and how they could be emphasized better (title? figure 1? first sentence of the intro?). -->
