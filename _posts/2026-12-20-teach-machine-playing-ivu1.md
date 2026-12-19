---
title: "When Benchmark Scores Can't Be Trusted"
description: Why benchmark contamination can inflate LLM evaluation scores and how we can detect it.
paper: machine-playing
task: teach
by: odedorenstein
---

## Why this matters

LLMs are commonly evaluated on public benchmarks such as MMLU, GSM8K, and HumanEval. But there is a fundamental problem: these benchmarks are often publicly available, and may therefore appear in the models' pretraining or fine-tuning data.

This is known as benchmark contamination. When a model has already encountered evaluation examples during training, its benchmark performance may reflect memorization rather than its ability to generalize.

Consider a student taking an exam. If they have already seen the exact questions and answers, their score tells us much less about how well they actually understand the subject. The same problem applies to LLMs.

This matters because benchmark scores are widely used to compare models, measure progress, and guide research. If those scores are inflated by contamination, we may be drawing incorrect conclusions about model capabilities.

## The idea

**What does contamination actually look like?**

Imagine evaluating a model on the following question:

What is the capital of Australia?

A. Sydney
B. Melbourne
C. Canberra
D. Perth

Contamination can take several forms:

Exact: The question and answer appeared in the training data.

Near-duplicate: A slightly rephrased version appeared in training.

Task-level: The model encountered similar questions or solutions that could make the benchmark easier.

Importantly, finding overlap does not necessarily mean the model memorized the answer or that its performance was inflated.

**How can we detect it?**
Unfortunately, we rarely have access to the complete training data of modern LLMs. This makes direct verification difficult, especially for closed-source models.

Several approaches have been proposed:
- Text overlap: Search training corpora for exact or near-duplicate benchmark examples.
- Membership inference: Use model behavior, such as prediction probabilities, to estimate whether a particular example was part of training.
- Test-set guessing: Hide part of a benchmark question or answer and see whether the model can reconstruct it.
- Performance-based detection: Compare performance on the original benchmark against performance on similar, independently constructed examples.
One interesting approach is ConStat. Instead of trying to establish whether particular examples appeared in training, it defines contamination in terms of artificially inflated performance that does not generalize.

For example, suppose a model achieves 90% accuracy on an original benchmark but only 65% on a comparable rephrased version. If other models do not exhibit the same performance drop, this discrepancy can indicate that the original benchmark score is inflated.

## Learn more


- Does Data Contamination Detection Work (Well) for LLMs? (NAACL 2025) — A survey and critical evaluation of assumptions behind existing contamination detectors.
- ConStat: Performance-Based Contamination Detection in Large Language Models (NeurIPS 2024) — An alternative definition of contamination based on inflated, non-generalizing performance.
- An Open-Source Data Contamination Report for Large Language Models (EMNLP 2024) — An empirical investigation of contamination across popular models and benchmarks.
- Are LLM Benchmarks Already Contaminated? (2026) — A recent systematic review of contamination detection methods and their limitations.
