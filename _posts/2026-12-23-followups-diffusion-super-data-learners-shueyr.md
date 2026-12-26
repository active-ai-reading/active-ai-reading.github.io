---
title: "What changes on the 480th read?"
description: "Two experiments to test how much diffusion gains from fresh masks and how much the timing of its lead depends on the prompt."
paper: diffusion-super-data-learners
role: research
task: followups
by: [Shueyr]
---

Try filling in the blanks on two passes through the same sentence.

> The key to the ___ is under the mat.  
> The ___ to the shed is under the ___.

Even if you've memorized the sentence, the second pass asks a different question. How much of a diffusion model's advantage comes from getting new questions each time it reads the same text?

In [*Diffusion Language Models are Super Data Learners*](https://arxiv.org/abs/2511.03276), Ni et al. train a billion-parameter masked diffusion model on a billion tokens for **480 passes**. By the end it scores about 56% on HellaSwag and 33% on MMLU, with both curves still climbing (Figure 10). That's 480 billion tokens of training. The striking result is how long the same text stays useful.

## How many ways do you need to hide the words?

The authors try adding noise to an autoregressive model. A little helps, but diffusion still pulls ahead (Figures 5 and 6). I'd turn the experiment around and take some of the variety away from diffusion.

Train three copies of the same small diffusion model on the same passages. Give each passage a bank of **8, 32, or 128 masks** and cycle through them for 128 epochs. In the first run, each question comes up 16 times. In the last, every question is new.

There's a trap here. With only eight masks, some words might never be prediction targets. I'd build the masks in complementary pairs. If one hides a set of words, its partner hides exactly the remaining words. That way every word gets predicted 64 times in every run. Use the same sequence of masking rates across runs and vary which words get hidden together.

Track accuracy on held-out tasks and loss on fresh masks of training passages. If more masks help on familiar passages alone, the model may simply be getting better at filling gaps in text it knows. If the advantage carries over to held-out tasks, we'd have evidence that seeing familiar words in different contexts helps the model generalize.

## Can three examples in the prompt change which model wins?

The paper calls the point where diffusion overtakes the autoregressive model the *crossover*. On the MBPP coding benchmark, it happens early. On HumanEval, the curves only meet near the end of training. The authors point to a possible explanation in [Section 4 and Figure 13](https://arxiv.org/pdf/2511.03276#page=12). MBPP gives the model three worked examples. HumanEval gives it none.

I'd take the [released checkpoints](https://github.com/JinjieNi/dlms-are-super-data-learners) and run **both benchmarks with zero and three examples**. Give both models the same examples, drawn from a separate pool, and repeat with several example sets. At each checkpoint, measure the fraction of problems solved on the first attempt.

The interesting comparison is within each benchmark. Does adding examples bring the crossover forward on HumanEval? Does removing them push it back on MBPP? If both happen, part of what looks like faster learning could be an earlier ability to use examples in the prompt. If the timing barely moves, I'd look next at which kinds of programming problems each model solves first.

**I'd run the prompt experiment first.** It costs no additional pretraining, and it could change how we read the coding results. Before asking how many epochs diffusion needs to pull ahead, I'd want to know how much that answer moves when we change the prompt.
