---
title: "Papers worth knowing this week"
description: Two recent papers on what makes an agent explore.
paper: machine-playing
task: hidden-gems
by: [yak0v]
---

This week's paper, *Is this machine playing?* (Cloos et al.), shows a coding agent that plays on its own with no task and no reward. Two recent papers ask the same question from other sides: what makes an agent explore for its own sake?

**[Sampling Is Not Curiosity: Why LLM Agents Should Investigate](https://arxiv.org/abs/2611.10501)** (Amayuelas, Piękos, Wang, Wang, Schmidhuber & Pentland, 10 Nov 2026): Argues that today's LLM agents only explore by randomness (temperature, best-of-N, tree search). Real curiosity would need a world model that keeps improving, guides what the agent does next, lasts beyond the context window, and lets the agent ask its own questions.

**[Building World Models from Intrinsic Motivation](https://arxiv.org/abs/2611.13113)** (Keller, Kutscher, Pitkow & Nayebi, Nov 2026): Compares 24 "reward yourself" objectives, such as curiosity and novelty, in model-based RL agents. Curiosity paired with rebuilding what the agent sees comes out best overall for learning a world model that helps later tasks.

### How they connect to this week's paper
- **Memory that outlasts the context.** The first paper says a curious agent needs knowledge that lasts beyond its context window. The island agent does exactly this: it writes notes to memory over 30 hours, and those notes carry its skills, since erasing one note removes the matching skill.
- **Asking its own questions.** The first paper also wants agents that pick their own questions to investigate. The island agent runs its own physics experiments with no one asking, which looks close to that. What it lacks is an explicit model of the world that it checks and updates.
- **Where the curiosity comes from.** The second paper builds curiosity in as a reward signal and measures what it does. Cloos et al. give no reward at all, but their persona prompt tells the agent it is curious and easily bored. So the drive may come from the prompt rather than from the agent itself.
- **Learning in words, not weights.** In the second paper, curiosity shapes a learned world model inside the network. In the play paper, nothing in the model changes, and everything learned sits in plain-text notes. Together they show two very different places where "learning by exploring" can live.
