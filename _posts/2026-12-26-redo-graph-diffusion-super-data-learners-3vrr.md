<img width="2000" height="1160" alt="figure3_crossover" src="https://github.com/user-attachments/assets/2d14e8ad-c23a-4b2f-9d45-f02c9fb7dcf6" />---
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
<img width="2000" height="1160" alt="figure1_crossover" src="https://github.com/user-attachments/assets/5af02b09-92a3-4c11-87c9-2284df2a40c0" />

Figure 2
<img width="2000" height="1160" alt="figure2_crossover" src="https://github.com/user-attachments/assets/65a3ee68-adea-4c5b-8074-c521fcaf47be" />

Figure 3
<img width="2000" height="1160" alt="figure2_crossover" src="https://github.com/user-attachments/assets/65a3ee68-adea-4c5b-8074-c521fcaf47be" />

Figure 4
<img width="2000" height="1160" alt="figure4_crossover" src="https://github.com/user-attachments/assets/325369c4-9738-49fa-a9a8-88076d42d166" />

## What changed and why

Reductions:
From the original plots, I left only the Put Together row.
Beyond redundancies, the main idea is to discuss the crossover, and some of the cases don’t show it - “beyond our observable range”
I removed these, I think they belong in the supplementary.

Additions:
From each subplot, I extract the number of epochs to crossover (run logs downloaded from https://github.com/JinjieNi/dlms-are-super-data-learners)
and for each figure I add a row for the number of epochs as a function of the figure's parameter.
I think this adds insights about the crossover dynamics that were not highlighted enough in the original figures.
