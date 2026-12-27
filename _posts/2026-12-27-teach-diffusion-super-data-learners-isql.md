---
title: "From Random Masks to Random Orders"
description: "A simple proof of the equivalence between masked diffusion and any-order autoregressive training, and what it tells us about data augmentation."
paper: diffusion-super-data-learners
task: teach
by: [Reuvenspitz]
---

What does a language model learn the second time it sees the same sentence?

One of the main findings of this week's paper is that, when training data is limited, diffusion language models benefit from repeated exposure to the same data long after standard autoregressive models have started to plateau.

In Section 7.1, the authors offer three explanations for this phenomenon. Two of them caught my attention: **any-order modeling** and **Monte Carlo augmentation**. Both seem to arise from the same masking mechanism. How distinct are they?

An elegant result by [Ou et al. (ICLR 2025)](https://arxiv.org/abs/2406.03736) shows that the masked diffusion training objective is equivalent to an autoregressive objective averaged over all possible prediction orders. Here is a simple way to see this equivalence, following a different argument from the one in their paper.

By the chain rule of probability, we can factorize a joint distribution in any order. Suppose we train a model by sampling a uniformly random prediction order each time we encounter a sequence, while preserving the original positions of the tokens.

For example, given the sequence `A B C D` and the prediction order `A C D B`, when predicting D, the model sees

```
A  [MASK]  C  [MASK]
```

This already looks quite similar to masked diffusion. But do the two procedures produce the same distribution of prediction tasks?

A convenient way to generate a uniformly random permutation is to assign each token an independent random number $$U_i \sim U[0,1]$$ and reveal the tokens in decreasing order of their assigned numbers.

Now focus on a particular token $$x_i$$ and condition on $$U_i=t$$.

By the time we predict $$x_i$$, another token $$x_j$$ has been revealed if and only if $$U_j>t$$. Consequently, each other token is independently masked with probability $$t$$.

This is exactly the distribution of contexts encountered in masked diffusion at masking rate $$t$$, given that $$x_i$$ itself is masked.

There is still one difference. Under a random prediction order, every token contributes to the loss exactly once. In masked diffusion, a token contributes only when it is masked.

This is where the factor $$1/t$$ in Equation (3) comes in.

For a linear masking schedule, let $$M$$ denote the set of masked positions and $$\ell_i(M)$$ the prediction loss for token $$i$$ given the visible context. Since each token is masked with probability $$t$$,

$$
\mathbb{E}\left[
\frac{\mathbf{1}_{\{i\in M\}}}{t}\ell_i(M)
\mid t
\right]
=
\mathbb{E}[\ell_i(M)\mid i\in M,t].
$$

The factor $$1/t$$ compensates exactly for the probability that the token is included in the loss.

Averaging over $$t\sim U[0,1]$$ and summing over all positions gives

$$
\mathcal{L}_{\mathrm{DLM}}
=
\mathbb{E}_{\pi\sim U(S_n)}
\left[
-\sum_{i=1}^{n}
\log p_\theta(x_{\pi_i}\mid x_{\pi_{<i}})
\right],
$$

assuming that the predictor depends only on the target position, the visible tokens and their original positions.

Coming back to Section 7.1, standard autoregressive training defines $$n$$ prediction tasks for a sequence of length $$n$$, all of which can be computed in a single forward pass. Revisiting the same sequence in another epoch means revisiting the same prediction tasks.

Under the any-order objective, each token can be predicted given any subset of the remaining $$n-1$$ tokens, giving us

$$
n\cdot 2^{n-1}
$$

distinct prediction tasks for a single sequence.

Computing the full objective explicitly quickly becomes infeasible, so we resort to sampling. Each time we revisit the sequence, we obtain a fresh sample from this exponentially large collection of prediction tasks.

In this sense, the data augmentation described by the authors arises naturally from the objective itself. Random masking provides an efficient way to estimate this weighted sum, since all masked tokens share the same visible context and can therefore be predicted in a single forward pass.

The two explanations are therefore closely related. Any-order modeling defines what we want to learn, and Monte Carlo sampling provides a way to estimate the corresponding objective. Data augmentation, however, is also possible without any-order modeling, as illustrated by the authors' experiments with noisy autoregressive inputs in Section 3.6.

Of course, this only explains where the new tasks come from, not why learning them improves generalization.
