---
title: "Rethinking figures 1-4"
description: Crossover profiling can improve.
paper: diffusion-super-data-learners
task: redo-graph
by: [TalSokolov]
chart:
  chartjs: true # enables ```chartjs code blocks. Also available: echarts, plotly, vega_lite (see the showcase)
---

## The original

Figures 1-4 aim to characterise the learning efficiency crossover (or “Intelligence Crossover”) between Diffusion and AR
over four parameters the paper highlights as the main core factors:

1. unique data size (figure 1)
2. data quality (figure 2)
3. model size (figure 3)
4. architecture density (figure 4)

Each of these figures has redundancies: a row of panels per parameter value (3-5 rows),
and a final Put Together row that accumulates all of the above - I think this row is enough and re individual plots can be moved to the Supplementary.

In my opinion, the Crossover dynamics are as interesting as the learning curves,
but these are hard to read - even if the crossover point is visible, capturing dynamics over parameters is challenging.

## The redesign

Concise figures 1-4:

Figure 1
<img width="2000" height="1160" alt="figure1_crossover" src="https://github.com/user-attachments/assets/7b3f7b7d-d29a-4d2d-abcd-60a5b91cae5c" />

Figure 2
<img width="2000" height="1160" alt="figure2_crossover" src="https://github.com/user-attachments/assets/17d2d7e6-6369-48c4-829f-76eb1a29235d" />

Figure 3
<img width="2000" height="1160" alt="figure3_crossover" src="https://github.com/user-attachments/assets/a294a21e-7bbb-41a7-9d13-739a32218406" />

Figure 4
<img width="2000" height="1160" alt="figure4_crossover" src="https://github.com/user-attachments/assets/6e16d17c-c2a6-46c7-b40d-883cd0fea97c" />

## What changed and why

Reductions:
From the original plots, I left only the Put Together row.
Beyond redundancies, the main idea is to discuss the crossover, and some of the cases don’t show it - “beyond our observable range”
I removed these, I think they belong in the supplementary.

Additions:
From each subplot, I extract the number of epochs to crossover (run logs downloaded from https://github.com/JinjieNi/dlms-are-super-data-learners)
and for each figure I add a row for the number of epochs as a function of the figure's parameter.
I think this adds insights about the crossover dynamics that were not highlighted enough in the original figures.
