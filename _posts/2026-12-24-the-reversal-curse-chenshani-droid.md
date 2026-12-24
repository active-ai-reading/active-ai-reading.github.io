---
title: "The Reversal Curse: Why Learning Forward Is Not Enough"
description: "How the language modeling objective affects knowledge retrieval, and why diffusion language models may help."
paper: diffusion-super-data-learners
task: teach
by: chenshani-droid
---

## Why this matters

In this week's paper, *Diffusion Language Models are Super Data Learners*, the authors propose any-order modeling as one of the reasons diffusion models are more data-efficient under data constraints.

This reminded me of an interesting limitation of autoregressive language models known as the **Reversal Curse**, which provides an intuitive example of why learning relationships in multiple directions might be beneficial.

## The idea

### The Reversal Curse

Suppose a language model is trained on the following sentence:

> Albert Einstein developed the theory of general relativity.

We would expect the model to answer both questions:

- What theory of gravitation did Albert Einstein develop?
- Who developed the theory of general relativity?

However, learning a relationship in one direction does not necessarily mean that the model can retrieve it in the opposite direction. This phenomenon is known as the **Reversal Curse**, introduced by [Berglund et al. (2023)](https://arxiv.org/abs/2309.12288).

The authors demonstrated this phenomenon by fine-tuning language models on fictional facts. They also evaluated GPT-4 on real-world parent–child relationships and found that it achieved 79% accuracy in one direction, compared to only 33% in the reverse direction.

Interestingly, when the fact was explicitly provided in the prompt, the models could infer the reverse relationship. This suggests that the problem may lie in knowledge retrieval rather than reasoning.

### Why does this happen?

A possible explanation lies in the autoregressive training objective. According to the chain rule of probability:

$$
p(A,B)=p(A)p(B\mid A)=p(B)p(A\mid B)
$$

Although both factorizations describe the same joint distribution, autoregressive models are trained to predict tokens in a fixed, left-to-right order.

In our example, the model is explicitly trained to predict *general relativity* given the preceding information about Einstein, but not the other way around.

[Kitouni et al. (2024)](https://arxiv.org/abs/2406.05183) explored this idea further in their paper *The Factorization Curse*, showing that the difficulty of retrieving previously learned information is closely related to the choice of training objective and prediction order.

### Can diffusion language models help?

Masked diffusion models reconstruct randomly masked tokens using context from both directions. Consider two possible masking configurations of the same sentence (schematically, treating words as tokens):

| Input | Prediction target |
|---|---|
| Albert Einstein developed the theory of [MASK] [MASK]. | general relativity |
| [MASK] [MASK] developed the theory of general relativity. | Albert Einstein |

The model can now learn the relationship in both directions using the same training sentence.

In [*Large Language Diffusion Models* (Nie et al., 2025)](https://arxiv.org/abs/2502.09992), the authors studied this property using a poem completion task, asking models to predict either the next or the previous line of a poem.

| Model | Forward | Reverse | Gap |
|---|---:|---:|---:|
| GPT-4o | 82.7% | 34.3% | 48.4% |
| Qwen2.5-7B | 75.9% | 38.0% | 37.9% |
| LLaDA-8B | 51.8% | 45.6% | 6.2% |

Interestingly, despite its lower forward accuracy, LLaDA outperforms both autoregressive models in the reverse direction and exhibits a much smaller gap between the two tasks.

### Connection to this week's paper

Although this week's paper does not explicitly address the Reversal Curse, this phenomenon provides an intuitive example of why any-order modeling might be beneficial: even when the original training data remains unchanged, different masking configurations allow the model to learn different relationships from the same sequence.

Perhaps data efficiency depends not only on how much knowledge a model acquires, but also on how flexibly it can retrieve it.

## Learn more

- Berglund et al. (2023). [The Reversal Curse: LLMs trained on "A is B" fail to learn "B is A".](https://arxiv.org/abs/2309.12288)
- Kitouni et al. (2024). [The Factorization Curse: Which Tokens You Predict Underlie the Reversal Curse and More.](https://arxiv.org/abs/2406.05183)
- Nie et al. (2025). [Large Language Diffusion Models.](https://arxiv.org/abs/2502.09992)
