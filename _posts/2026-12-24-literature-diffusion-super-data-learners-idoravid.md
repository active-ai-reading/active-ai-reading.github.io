---
title: "Literature review - Diffusion Language Models are Super Data Learners"
description: "Reviewing scaling laws, dataset reuse, and DLMs"
paper: diffusion-super-data-learners
role: research
task: literature
by: [IdoRavid]
---

In [Chinchilla](https://arxiv.org/abs/2203.15556) (2022), Hoffmann et al. found that when we increase the compute budget, model size and the number of training tokens should grow in roughly equal proportions.

The effects of reusing the same training examples were studied by [Muennighoff et al.](https://arxiv.org/abs/2305.16264). They found that, for a fixed compute budget, going over the same data for up to four epochs gave nearly the same loss as training on fresh text. Beyond that, the returns diminished.

The effects of this method depend on the model and the content. In autoregressive training, we predict each token from its predecessors. Models such as [BERT](https://arxiv.org/abs/1810.04805) and masked diffusion LMs (DLMs) use masking, so the same sentence could be masked in different ways. Each new masking pattern can turn the same sentence into a different prediction task.

[Sahoo et al.](https://arxiv.org/abs/2406.07524) presented a simple approach to masked diffusion for language modelling. The noising process replaces tokens with a `[MASK]` token, and the model learns to predict the original tokens during denoising. [LLaDA](https://arxiv.org/abs/2502.09992) showed that this approach could compete with autoregressive models at 8 billion parameters.

This week's paper, [Ni et al.](https://arxiv.org/abs/2511.03276), combines the two subjects by comparing DLMs and autoregressive LMs when both reuse the same training data. The autoregressive model shows better initial results, but as training continues, the diffusion model overtakes it on downstream benchmarks.
