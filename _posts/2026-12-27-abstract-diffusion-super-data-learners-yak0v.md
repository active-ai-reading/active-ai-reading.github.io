---
title: "Rewriting the abstract"
description: Making the abstract readable to an unfamiliar reader.
paper: diffusion-super-data-learners
role: writing
task: abstract
by: yak0v
---

## The original abstract

> Under strictly controlled pre-training settings, we observe a Crossover: when unique data is limited, diffusion language models (DLMs) consistently surpass autoregressive (AR) models by training for more epochs. The crossover shifts later with more or higher-quality data, earlier with larger models, and persists across dense and sparse architectures. We attribute the gains to three compounding factors: (1) any-order modeling, (2) super-dense compute from iterative bidirectional denoising, and (3) built-in Monte Carlo augmentation; input/parameter noise improves AR under data constraint but cannot close the gap. At scale, a 1.7B DLM trained with a ∼1.5T-token compute budget on 10B unique Python tokens overtakes an AR coder trained with strictly matched settings. In addition, a 1B-parameter DLM achieves > 56% accuracy on HellaSwag and > 33% on MMLU using only 1B tokens, without any special tricks, just by repeating standard pre-training data. We also show that rising validation cross-entropy does not imply degraded downstream performance in this regime.

## Fix 1

<div class="before-after">
  <div class="before"><span class="label">Before</span>
  Under strictly controlled pre-training settings, we observe a Crossover: when unique data is limited, diffusion language models (DLMs) consistently surpass autoregressive (AR) models by training for more epochs.
  </div>
  <div class="after"><span class="label">After</span>
  We train diffusion language models (DLMs) and autoregressive (AR) models of the same size on the same limited data, for the same number of epochs. AR models are more accurate at first, but DLMs overtake them as the data is repeated more times. We call this point the crossover.
  </div>
</div>

The capital letter in "Crossover" suggests a known term, but the abstract does not define it. It also does not say that AR models are better at first and DLMs are better later, which is what the word refers to.

"By training for more epochs" sounds as if the DLMs were trained for more epochs than the AR models. In the experiments both train for the same number of epochs, and DLMs are ahead when that number is large.

## Fix 2

<div class="before-after">
  <div class="before"><span class="label">Before</span>
  (2) super-dense compute from iterative bidirectional denoising
  </div>
  <div class="after"><span class="label">After</span>
  (2) more computation per text, since DLMs predict hidden words from the context on both sides and refine their output over many steps.
  </div>
</div>

A reader cannot understand this phrase before reading the paper. "Super-dense" is the authors jargon, the other terms are unnecessarily complicated.

## Fix 3

<div class="before-after">
  <div class="before"><span class="label">Before</span>
  (3) built-in Monte Carlo augmentation; input/parameter noise improves AR under data constraint but cannot close the gap.
  </div>
  <div class="after"><span class="label">After</span>
  (3) random masking, which turns each repetition of a text into a new training example. To test this third factor, we added noise to the inputs or parameters of AR models. This closed some of the accuracy gap, but DLMs stayed ahead.
  </div>
</div>

The original does not say how the imput/parameter noise thing is related to the Monte Carlo augmentation. Unclear if they both belong to factor (3). Also Monte carlo augmentation, while not too complicated, can just as easily be described in simpler words.

## Fix 4

<div class="before-after">
  <div class="before"><span class="label">Before</span>
  At scale, a 1.7B DLM trained with a ∼1.5T-token compute budget on 10B unique Python tokens overtakes an AR coder trained with strictly matched settings. In addition, a 1B-parameter DLM achieves &gt; 56% accuracy on HellaSwag and &gt; 33% on MMLU using only 1B tokens, without any special tricks, just by repeating standard pre-training data.
  </div>
  <div class="after"><span class="label">After</span>
  (removed)
  </div>
</div>

Readers who know the field well enough to understand these numbers at a glance can go straight to the results sections. Also the numbers will become outdated quickly as models improve, while the idea may stay relevant.

## Fix 5

<div class="before-after">
  <div class="before"><span class="label">Before</span>
  We also show that rising validation cross-entropy does not imply degraded downstream performance in this regime.
  </div>
  <div class="after"><span class="label">After</span>
  We also show that benchmark accuracy can keep improving even after the loss on unseen text starts to rise. Rising validation loss alone is therefore not a reason to stop training.
  </div>
</div>

It is unclear whether "downstream performance" is the same loss, which rises and later falls, or a different measure that improves while the loss rises. 

## The fixed abstract

> We train diffusion language models (DLMs) and autoregressive (AR) models of the same size on the same limited data, for the same number of epochs. AR models are more accurate at first, but DLMs overtake them as the data is repeated more times. We call this point the crossover. The crossover shifts later with more or higher-quality data, earlier with larger models, and persists across dense and sparse architectures. We attribute the gains to three compounding factors: (1) any-order modeling, (2) more computation per text, since DLMs predict hidden words from the context on both sides and refine their output over many steps, and (3) random masking, which turns each repetition of a text into a new training example. To test this third factor, we added noise to the inputs or parameters of AR models. This closed some of the accuracy gap, but DLMs stayed ahead. We also show that benchmark accuracy can keep improving even after the loss on unseen text starts to rise. Rising validation loss alone is therefore not a reason to stop training.

