---
title: "Reimplementing MSR experiment"
description: A simpliefied associative-memory experiment reproduces the results of the paper.
paper: muon-adamw-finetuning-gap
task: reimplement
by: [ohad-agadi]
---

## What I reimplemented
I reimplemented a simplified version of the paper's associative memory experiment. Comparing Gd and MOUN over increasing data budgets.

## The code

```python
for i, alpha in enumerate(levels):
    for name, S in scores.items():
        perturbed = S + alpha * noise
        predictions = perturbed.argmax(axis=1)
        retention = np.mean(predictions == labels)
        curves[name][i] += retention / repeats
```

Full code: <https://github.com/active-ai-reading/active-ai-reading.github.io/blob/a88552498617df05ee110a179c25f8c1f1c2584f/assets/code/msr-experiment/exp.py#L1>

## Results

I reproduced the same qualtitave behaviour described in the paper/ moun achieves higher msr and more robust to noise on small data budgets. A reversal occurs when data budget increases/


## What I learned
I learned that the distribution of logits matters, and not just the accuracy of the model.
