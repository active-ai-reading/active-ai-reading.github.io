---
title: "An agent can learn by keeping a notebook"
description: "How written memory can improve an AI agent with fixed model weights, and how to test whether a note actually helps."
paper: machine-playing
task: teach
by: [EylonKrause]
---

## Why this matters

In [Is this machine playing?](https://arxiv.org/html/2610.07130#S2), Eko explores a simulated island and writes down its discoveries. Every hour, its conversation and the island reset, but its workspace files survive. The underlying model's weights stay fixed.

We usually associate machine learning with updating model parameters. Here, experience can also accumulate in something much simpler: a notebook. That matters for any agent expected to improve across sessions. It also gives us a useful experimental question: which of its notes actually make it better?

## The idea

Imagine a delivery agent exploring a maze. It spends a while taking a long route, then discovers a shortcut through a blue door. It saves this note:

> The blue door connects the entrance corridor to the delivery room. Take it to avoid going around the courtyard.

Tomorrow, the agent starts a fresh conversation. If it reads the note, it can take the shortcut immediately. The same neural network now makes a better decision because it has access to information from yesterday.

It helps to distinguish three places where information can live:

| Mechanism | Where the information lives | What survives a fresh conversation? |
| --- | --- | --- |
| Fine-tuning | Model weights | The updated parameters |
| Using the current context | Messages and observations in that context | Information must be supplied again if the context is cleared |
| Persistent external memory | Saved notes or code | Whatever is stored and read into the new context |

External memory is therefore part of the agent's learning mechanism. Saving a file alone does nothing; the agent has to retrieve and use it. [Reflexion](https://arxiv.org/abs/2303.11366) builds on this idea by saving textual reflections on feedback for later attempts.

**How would we check that the shortcut note helps?**

Watching the agent take the shortcut once would be weak evidence. It might have found the door again anyway.

Instead, make two copies with the same model and the same starting conditions. Give one the complete notebook. Give the other an otherwise identical notebook with every mention of the shortcut removed. Run the delivery task repeatedly with equal time budgets and compare completion times.

This is a **memory ablation**: deliberately remove part of the memory and measure what changes. Checking another route that does not use the blue door makes the test more informative. If only deliveries that benefit from the shortcut become slower, the effect is more specific to that knowledge.

The paper does this with actual discoveries. The island starts with 12 blocks, enough for two five-block towers. Agent 2 had learned that hard rock impacts generate more blocks. Removing that knowledge reduced its reported tower count from six to two, while its other task scores were unchanged. For Agent 7, removing an incorrect belief about stacking improved tower-building performance. These experiments used selected agents, with five evaluation runs per condition ([Section 5 and Appendix C.8](https://arxiv.org/html/2610.07130#S5)).

Deleting a note tests whether it contributes to performance in that setup. Giving the note to a fresh agent would ask a different question: is that information enough for another agent to benefit? A comparison with equally long directed practice would be needed to isolate the benefit of play itself.

There is a practical lesson here for writing memories. Suppose our maze agent tries the blue door once and it stays closed. Recording "the door stayed closed on this attempt" preserves an observation. Recording "the blue door never opens" turns one failure into a rule that could prevent further exploration. A useful notebook needs room for uncertainty and correction.

## Learn more

- [Is this machine playing?, Section 5 and Appendix C.8](https://arxiv.org/html/2610.07130#S5): the memory experiments, including notes that help and beliefs that hurt.
- [Reflexion: Language Agents with Verbal Reinforcement Learning](https://arxiv.org/abs/2303.11366): agents use feedback to write reflections that guide subsequent attempts, with fixed model weights.
- [Voyager](https://voyager.minedojo.org/): an illustrated example of a Minecraft agent accumulating a library of reusable code skills without fine-tuning its underlying model.
