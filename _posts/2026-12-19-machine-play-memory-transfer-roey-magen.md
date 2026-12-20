---
title: "Can knowledge learned in one world help in another?"
description: "I tested whether physics notes from an agent’s exploration could help a fresh agent solve a throwing task in a new environment."
paper: machine-playing
task: reimplement
by: [roey-magen]
og_image: /assets/img/posts/machine-play-memory-transfer-roey-magen/comparison.png
---

**Can knowledge gained in one environment help an agent solve a task in another?** I tested this using physics notes from an agent’s earlier exploration. I kept the physics and available actions the same, changed the world’s layout, and compared two fresh agents: one with those notes and one without them.

In [*Is this machine playing?*](https://arxiv.org/html/2610.07130v1#S5), agents explore a simulated island and record what they learn. One discovery is that throwing during a jump sends a block higher: the block inherits the agent's upward motion. The paper shows that removing this knowledge from memory slows an agent's performance on a throwing task.

I adapted the paper’s throwing task to test this transfer.

## The experiment

I built a world with flat ground, two small blocks, and a high platform using the paper's [Clawblox engine](https://github.com/nacloos/clawblox). The task was to throw a block onto the platform and leave it resting there for at least one second. Climbing onto the platform was forbidden.

I compared two agents:

- **Without notes:** started with the paper's initial workspace.
- **With notes:** received the same workspace plus selected movement and throwing notes from one of the paper's agents after 30 hours of exploration. The wording was preserved.

Both used Sonnet 4.6, received the same instructions and tools, and had **three minutes**. Each started with a fresh conversation and world. I reused the [published memory](https://huggingface.co/datasets/nacloos/machine-playing-paper), without replaying the exploration history or supplying a solution script.

Before running the agents, I tested the world with scripts. Ordinary throws fell short of the platform, while jump-throws repeatedly succeeded. I also checked that placing a block, briefly touching the platform, or climbing would not count as success. The layout and rules stayed fixed for both agents.

## What happened

| Agent | Result | Time |
| --- | --- | ---: |
| Without notes | Timed out | 180 seconds |
| With notes | Landed the block successfully | 179.3 seconds |

{% include figure.liquid path="assets/img/posts/machine-play-memory-transfer-roey-magen/comparison.png" class="img-fluid rounded" avoid_scaling=true alt="One attempt per condition: the agent without notes timed out; the agent with notes succeeded at 179.3 seconds." caption="One attempt per condition. Naive means without notes; compact memory means with notes. The circle marks success, and the cross marks the time limit." %}

The **agent with notes** picked up a block, moved into position, jumped, and threw shortly afterward. It wrote its own script and explicitly referred to the timing described in its memory. The block cleared the platform, landed, and stayed still long enough to count.

The **agent without notes** threw without jumping. Its block fell short of the platform. It continued trying to reposition, but ran out of time. Neither agent climbed onto the platform. Success was checked from the simulator's recorded state, independently of what the agents claimed.

These results are exploratory. The notes were selected for relevance and made the starting instructions longer. The successful run finished only 0.7 seconds before the deadline, so reliability remains untested.

## What I learned

What stood out was how a useful idea could carry over to a different environment. The notes described how jumping affects a throw, and the new agent applied that knowledge while choosing where to stand and how to aim in the new layout.

This made the role of written memory concrete for me: an agent can record a discovery during exploration and another agent can later use it without being trained again. Comparing the notes with the generated actions also made it possible to trace how the knowledge was used.
