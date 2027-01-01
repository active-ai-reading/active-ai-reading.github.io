---
title: "The authors' path of Diffusion LMs as data learners"
description: "Who are the first and last authors of this week's paper, and what were they working on before?"
paper: diffusion-super-data-learners
role: research
task: authors
by: [NathanAdda]
---

[Jinjie Ni](https://jinjieni.github.io/) is the first author. He did his PhD at NTU in Singapore, then worked at NUS and Sea AI Lab, and since February 2026 he is at Google DeepMind working on Gemini. Most of his work is about making language models cheaper to train. He worked on removing redundant attention heads in Transformers, and then on OpenMoE, an open Mixture-of-Experts model. More recently he moved to diffusion language models. Just before this paper, the same authors released Quokka, which studies how to scale these models when compute or data is limited. This week's paper looks closer at the limited data case.

[Michael Qizhe Shieh](https://www.comp.nus.edu.sg/cs/people/mshieh/) is the last author and a professor at NUS. He did his PhD at Carnegie Mellon and spent two years at Google Brain. Learning from little data is not a new topic for him, his thesis was even called "Towards Data-Efficient Machine Learning". Some of his older papers, like Noisy Student and UDA, train models with few labels by using unlabeled data and adding noise. I see a similar idea in this week's paper: the diffusion model masks different tokens every time it sees a sentence, so the same data gives it something new to learn from. The authors say this is one of the reasons it keeps improving on repeated data when autoregressive models stop.
