---
title: "Visualizing how agents develop different behavioral histories"
description: Agents starting from identical initial conditions develop different patterns.
paper: machine-playing
task: redo-graph
by: [NicolasRW]
chart:
  chartjs: true # enables ```chartjs code blocks. Also available: echarts, plotly, vega_lite (see the showcase)
---

## The original

One interesting observations in the paper is that agents starting from identical initial conditions develop very different histories. Panel A in Figure 3 showed the activities recorded by all 13 agents, and Panel B showed the evolution of behavior for only one of them. This makes it difficult to appreciate how differently the agents evolved.

## The redesign

<p align="center">
  <img src="/assets/img/figure-3-modified.png"
       alt="Redesigned Figure 3: Behavioral histories of 13 agents"
       width="750">
</p>


Figure 3. Agents develop distinct behavioral histories despite identical initial conditions.
(A) Activities and techniques recorded in the memories of 13 independent agents after 30 hours of exploration.
(B) Corresponding behavioral timelines. Despite identical initial conditions, agents differ substantially in the activities they pursue and the time devoted to each.
(C) Cumulative number of distinct activities across language models and prompting conditions (mean ± 1 SD). Opus 4.7, Sonnet 4.5, and Haiku 4.5 ($n=13$ each); Opus 4.7 with the personality prompt removed and a reduced system prompt, GPT-5.5, and Kimi K2.6 ($n=5$ each). Sonnet and Haiku ran for 10 hours; all other conditions ran for 30 hours.
(D, E) Spatial occupancy maps for Agents 9 and 12 over 30 hours. Agent 9 reached elevated platforms, whereas Agent 12, the only agent that did not record the jump–move technique, remained on the ground throughout the experiment.

Now, for example, we can see that the contrast between Agents 7 and 13 is particularly interesting. Both engaged in building towers and playing sports. However, during the second half of the experiment, Agent 7 predominantly engaged in building, whereas Agent 13 predominantly engaged in sports.

## What changed and why

- Replaced the timeline of a single agent with the timelines of all 13 agents, making behavioral differences easier to see.
- Aligned the rows of Panels A and B to facilitate a direct comparison.
- Revised the caption to emphasize the emergence of distinct behavioral histories from identical initial conditions.
