---
title: "Rewriting the abstract of Why rewriting data helps"
description: How can simple text rewrites help a language model learn skills that the rewriting model itself lacks
paper: rewriting-pretraining-data
task: abstract
by: [matan2001]
---

<!-- Keep the sections that fit your task, delete the rest. -->

## What I changed and why

I made the research question explicit at the beginning, so readers can
        immediately understand what the paper investigates. I also replaced
        “rewriting-pretraining gap” with a direct statement of the main idea:
        rewrites can be simple to produce while creating a richer learning
        problem. I briefly defined epiplexity and kept the experimental findings
        at a high level. I preserved the finding about fictional relationships
        because it is an important part of the contribution. These changes make
        the abstract follow a clearer order: the question, the proposed
        explanation, the approach, and the findings.

## Before and after

<div class="before-after">
  <div class="before"><span class="label">Before</span>
 Language models are increasingly pretrained on synthetic rewrites
            of human text, which can improve downstream generalization.
            This gain is puzzling, as rewriting models often benefit
            substantially larger learners even on capabilities they do not
            themselves possess. In this paper, we present an explanation of
            this phenomenon through a rewriting-pretraining gap. We formalize
            simple rewriting as a short program that transformer models can
            easily learn and generalize to unseen inputs. Applying these
            transformations to the data changes the prediction problems
            encountered during pretraining, increasing the computationally
            bounded information accessible to the learner and inducing new
            representations useful for downstream tasks. We formalize this
            mechanism using algorithmic information theory and validate its
            predictions in controlled experiments. Our explanation further
            predicts that rewriting need not preserve the factual content of
            data. Consistent with this prediction, we show that a fictional
            rewrite improves compositional generalization on a challenging
            two-hop knowledge task.
  </div>
  <div class="after"><span class="label">After</span>
  Rewriting pretraining text can improve language models
  generalization. We investigate why this helps even when the
  rewriting model struggles with the tasks its rewrites help another
  model learn. We propose that rewrites can be simple to produce
  while creating a richer learning problem for the model trained on
  them. Using algorithmic information theory, we construct examples
  where rewriting increases epiplexity, a measure of the structure
  a learner with limited computation can capture. In controlled
  knowledge tasks, we find that rewritten data improve generalization
  and increase estimated epiplexity. We also show that rewrites
  introducing fictional relationships can improve reasoning that
  combines two facts. These findings suggest that the value of
  rewriting depends on the learning it encourages, rather than only
  on the facts it preserves.
  </div>
</div>

## The general rule
Make the main contribution easy to follow.
State the research question directly, summarize the proposed approach,
and present the main findings. Briefly explain unfamiliar terms so
readers can understand the contribution without needing the rest of
the paper, while saving detailed procedures for later sections.

