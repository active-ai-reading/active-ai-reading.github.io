---
title: "Papers worth knowing this week"
description: "Two trending papers on whether agents can improve through autonomous experimentation, and whether they can improve the process of improvement itself."
paper: machine-playing
task: trending
by: [leonicus]
---

This week's paper leaves coding agents on an island with no task and no reward, and asks whether what they do counts as play. Two trending papers from the past month take up related questions from different sides: whether autonomous experimentation produces genuine improvements, and whether agents can learn to become better at improving themselves.

- **RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research** (Dec 8, 2026). Ye et al. introduce a benchmark of 80 research problems across six domains, giving agents up to 12 hours to experiment with and improve existing computational methods. Improvements are independently evaluated on hidden inputs to test whether they generalize beyond the agents' own experiments. Among 19 evaluated model-harness systems, the strongest achieves a score of 48.7/100, and every system performs worse on hidden than on visible inputs. [Paper](https://arxiv.org/abs/2612.12838) · [Project page](https://rsi-exam.ai) · [Hugging Face](https://huggingface.co/papers/2612.12838)

  **Why it fits:** it addresses a central question raised by machine play: whether autonomous experimentation produces transferable improvements rather than merely successful local adaptations. Unlike our paper, the agents are given explicit objectives, but its evaluation framework offers a way to assess the productivity of autonomous play.

- **Recurva: Explicit Recursive Self-Improvement via Nested Loops** (Dec 17, 2026). Xu et al. introduce a framework in which an outer optimization loop improves the learning mechanism used by an inner loop. In one experiment, their approach increases the reproduction rate on CyberGym from 28.47% to 42.87%, but produces no significant improvement on Harvey LAB, where objective online feedback is unavailable. They also demonstrate how repeated exposure to evaluation feedback can produce apparent improvements that fail to generalize. [Paper](https://arxiv.org/abs/2612.29132) · [GitHub](https://github.com/LARK-AI-Lab/Recurva) · [Hugging Face](https://huggingface.co/papers/2612.29132)

  **Why it fits:** it extends the idea of machine play to a higher level. Rather than simply discovering better strategies through experimentation, an agent could discover better ways of experimenting. This raises the possibility that the organization of play itself might become a learned capability. Its nested learning loops, however, are explicitly designed rather than spontaneously emerging.

**Popularity:** As of December 20, 2026, RSI-Exam 1.0 had approximately 86 Hugging Face upvotes and 279 GitHub stars, reaching first place in Hugging Face's daily paper rankings. Recurva had 48 Hugging Face upvotes and 32 GitHub stars. Both papers were selected for their combination of thematic relevance, recency, and measurable community interest.

**Pick if we only read one:** Recurva. Its distinction between learning and learning how to learn provides a particularly interesting extension of our paper: could open-ended play lead not only to the acquisition of new capabilities, but also to the emergence of increasingly productive forms of play?