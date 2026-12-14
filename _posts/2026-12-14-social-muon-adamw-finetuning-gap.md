---
title: "Lower pretraining loss, better fine-tuning?"
description: "Four social media versions of a surprising result: more pretraining data can reverse Muon's advantage over AdamW."
paper: muon-adamw-finetuning-gap
task: social
by: [roey-magen]
---

## X / Twitter

**1/4**

> 1/4 Can a better pretraining optimizer produce a worse model to fine-tune? Li et al. find that Muon reaches lower pretraining loss than AdamW, yet its fine-tuning advantage reverses as pretraining data grows. https://arxiv.org/abs/2611.03633v2

**2/4**

> 2/4 The comparison: learning new tasks while retaining pretrained knowledge. On StackMathQA, AdamW first overtakes Muon at 320 pretraining tokens per parameter for a 30M model, but at just 10 for a 600M model, in the lowest-pretraining-loss setting.

**3/4**

> 3/4 A possible explanation: the margin-to-spread ratio measures how far the correct logit sits above competing logits on average, relative to their spread. At large pretraining budgets, AdamW scores higher on this metric in the language model experiments.

**4/4**

> 4/4 My takeaway: evaluate optimizers for adaptability, not just pretraining loss. By adaptability, I mean how well a pretrained model learns new tasks during fine-tuning while retaining its pretrained knowledge.

## Bluesky

> Lower pretraining loss, worse fine-tuning? With enough data, AdamW beats Muon on learning while retaining knowledge. Tested on 30M–600M models. Theory in a simplified setting suggests greater robustness to output perturbations may explain the advantage. https://arxiv.org/abs/2611.03633v2

## Mastodon

> What makes a model easier to fine-tune? Li et al. find Muon achieves lower pretraining loss, but AdamW better balances learning and forgetting at large pretraining budgets. Tested on 30M–600M models, with the reversal occurring at fewer tokens per parameter as model size grows. Theory in a simplified setting suggests greater robustness to output perturbations may explain the advantage. https://arxiv.org/abs/2611.03633v2 #NLProc #MachineLearning

## LinkedIn

> Does a better pretrained model necessarily lead to a better fine-tuned model?
>
> “Pretraining Data Scale Reverses the Muon–AdamW Fine-Tuning Gap,” by Catherine Li, Jingchu Gai, Andrej Risteski, Jacob Mitchell Springer, and Aditi Raghunathan, challenges the idea that lower pretraining loss reliably predicts downstream adaptability.
>
> Across nearly 600 pretraining runs and 29,000 fine-tuning runs, Muon consistently achieves lower pretraining loss when hyperparameters are selected for that objective. But with enough pretraining data, AdamW produces models that better balance learning new tasks and retaining pretrained knowledge.
>
> The crossover also shifts with model size. On StackMathQA, in the lowest-pretraining-loss setting, AdamW first overtakes Muon at 320 pretraining tokens per parameter for a 30M model, compared with 10 for a 600M model.
>
> The authors investigate this through the margin-to-spread ratio: how far the correct prediction's logit sits above the average competing logit, relative to the spread of those competitors. This metric follows the same reversal in their language model experiments.
>
> Through a simplified associative memory model, the authors offer a theoretical explanation suggesting that greater robustness to output perturbations may help explain the advantage.
>
> My takeaway: when choosing a pretraining optimizer, evaluate the resulting model's ability to adapt as well as its pretraining loss.
>
> Paper: https://arxiv.org/abs/2611.03633v2
>
> #MachineLearning #LLM #Optimization

## Notes

### Image and accessibility

Use **Figure 1** as the main image for X post 1, Bluesky, Mastodon, and LinkedIn. It shows the central finding: Muon's advantage in the learning–forgetting tradeoff reverses as pretraining data grows. Attach only this image on LinkedIn so it appears whole in the feed.

**Figure 1 alt text:** “Learning–forgetting frontiers for 60M-parameter models fine-tuned on StackMathQA at pretraining budgets from 2.4 billion to 38.4 billion tokens. Muon offers a better tradeoff at 2.4 billion tokens, but AdamW overtakes it at larger budgets, despite Muon's lower pretraining loss.”

**Figure 1 credit:** Catherine Li et al., *Pretraining Data Scale Reverses the Muon–AdamW Fine-Tuning Gap*, [Figure 1](https://arxiv.org/html/2611.03633v2#S1.F1), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Use **Figure 2** with X post 2 to support the numerical example of how the crossover shifts with model size.

**Figure 2 alt text:** “Crossover pretraining tokens per parameter versus model size for four fine-tuning datasets. In the lowest-pretraining-loss setting, the crossover generally decreases as model size grows. On StackMathQA, it falls from 320 at 30M parameters to 10 at 600M parameters.”

**Figure 2 credit:** Catherine Li et al., *Pretraining Data Scale Reverses the Muon–AdamW Fine-Tuning Gap*, [Figure 2](https://arxiv.org/html/2611.03633v2#S3.F2), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

These figures are recommended attachments; they have not been added to a social platform.

### Author profiles

Author references for the course notes:

- **Catherine Li:** [personal website](https://catherineli4.github.io/).
- **Jingchu Gai:** [personal website](https://gaijingchu.github.io/).
- **Andrej Risteski:** [CMU profile](https://www.cs.cmu.edu/~aristesk/).
- **Jacob Mitchell Springer:** [personal website](https://sprin.xyz/).
- **Aditi Raghunathan:** [CMU personal website](https://www.cs.cmu.edu/~aditirag/).

These references are included only in the course notes. The social media drafts may name the authors, but contain no author @mentions or profile links.

### Posting and evaluation

I would evaluate the posts through views, reposts, paper-link clicks, and substantive replies.

Source: [paper, version 2](https://arxiv.org/abs/2611.03633v2), Sections 3–4, Figure 2, and Table 2.
