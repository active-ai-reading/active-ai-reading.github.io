---
title: "Does Embedding Dimension Affect the One-Step MSR Crossover?"
description: "Investigating how embedding dimension affects the one-step MSR comparison between GD, Muon and AdamW."
paper: muon-adamw-finetuning-gap
task: reimplement
by: [chenshani-droid]
---

## What I reimplemented

The paper shows that Muon produces better models for fine-tuning at small pretraining data budgets, while AdamW becomes preferable at larger budgets. The authors also observe that the crossover occurs at smaller token-to-parameter ratios as the model size increases.

To explain this phenomenon, the authors introduce the margin-to-spread ratio (MSR) and analyze its behavior in a simplified linear associative-memory model.

I reimplemented the one-step experiment from Figure 4d and Appendix E.1.1 and extended it to investigate how the embedding dimension affects the relative MSR of GD, Muon and AdamW.

Specifically, I wanted to examine whether increasing the embedding dimension shifts the GD-Muon crossover or leads to an AdamW-Muon crossover.

## The code

I generated independent Gaussian key-value pairs, initialized the weight matrix to zero, and applied a single optimization step using each optimizer.

The experimental settings were:

- Embedding dimensions: 32, 64, 128 and 256.
- Data budgets (N/d): 2, 4, 6, 8, 16, 32 and 64.
- 10 random seeds per configuration.
- 280 trials, each comparing all three optimizers.

All 3 optimizers received the same data in each trial.

The following function implements the three one step updates:

```python
def one_step_optimizers(U, V):
    V_centered = V - V.mean(axis=0)

    # Negative gradient, up to a positive constant
    G = V_centered.T @ U

    # Gradient descent
    W_gd = G

    # Muon: exact orthogonalization using SVD
    P, S, Qt = np.linalg.svd(G, full_matrices=False)
    W_muon = P @ Qt

    # AdamW: first-step approximation
    W_adamw = np.sign(G)

    return {
        "GD": W_gd,
        "Muon": W_muon,
        "AdamW": W_adamw
    }
```
I also implemented a computationally efficient MSR calculation that avoids constructing the entire matrix of logits and verified it against the direct calculation.

Full code: [Google Colab notebook] <https://colab.research.google.com/drive/1RyRqtQazkKoV3IVN9ibpX2GCAZpsz97U?usp=sharing> 

## Results

![One-step MSR across embedding dimensions](/assets/img/posts/msr_dimension_sweep.png)

*Figure 1. Relative MSR of GD (left) and AdamW (right) compared with Muon. Each point represents the mean over 10 random seeds, with shaded regions indicating approximate 95% confidence intervals.*

The results reveal three main observations:

**1. The GD-Muon crossover persists across all tested dimensions.**
At small data budgets, Muon achieves a higher MSR than GD, while at larger budgets, GD achieves a higher MSR. The crossover occurs between four and six facts per dimension across all tested dimensions.

**2. AdamW does not exhibit a crossover.**
Although AdamW's relative MSR increases with the data budget, it remains below Muon's across all tested dimensions and budgets. At the largest data budget, AdamW achieves approximately 93-94% of Muon's MSR.

**3. Embedding dimension has a relatively small effect.**
Despite increasing the embedding dimension by a factor of 8, the curves remain close to each other. The data budget appears to have a much stronger effect on relative MSR than the embedding dimension itself.

The results are consistent with the one-step experiments reported in the paper.


## What I learned

Interestingly, while the paper shows that model size affects the fine-tuning crossover in real LLMs, increasing the embedding dimension in the simplified one-step associative memory model does not substantially shift the GD-Muon crossover or recover the AdamW-Muon crossover.

Although embedding dimension is not directly equivalent to LLM model size, the results suggest that increasing the embedding dimension alone is insufficient to explain the reversal in this simplified setting.

Other factors, such as AdamW's adaptive behavior over multiple optimization steps or the structure of deep neural networks, may contribute to the reversal observed in real LLMs.

A natural follow-up would be to investigate whether the effect of embedding dimension becomes more significant after extended training.

