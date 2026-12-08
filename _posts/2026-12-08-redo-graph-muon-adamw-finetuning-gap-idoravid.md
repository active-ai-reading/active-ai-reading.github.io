---
title: "A better Figure 4"
description: Putting GD and Muon on one ratio scale shows where each measure flips, and that they don't flip together.
paper: muon-adamw-finetuning-gap
role: visualization
task: redo-graph
by: [IdoRavid]
---

## The original

<figure style="margin: 1.5rem 0;">
  <img
    src="{{ '/assets/img/posts/muon-figure-4/fig4-original.png' | relative_url }}"
    alt="The paper's Figure 4: four panels. (a) MSR and (b) perturbation size sigma-50 for GD and Muon against data budget after 10^4 steps; (c) normalized MSR and (d) MSR ratio after one step, with dashed theory curves."
    style="display: block; width: 100%; height: auto;"
    loading="lazy"
  >
  <figcaption>Figure 4 from Li et al. (2026), arXiv 2611.03633, CC BY 4.0.</figcaption>
</figure>

Around the end of the paper, the authors try to explain AdamW's robustness relative to Muon.
To do this, they invented several definitions that correspond to robustness, and derived theoretical and empirical estimates for them.

Because the paper as a whole, and this part specifically, is packed with definition, i tried to illustrate Figure 4 in a way that is easier to grasp.

Figure 4 tests the paper's theory on a toy setup with linear memory. The claim: The MSR robustness measure is dataset-size dependant, where Muon works for small datasets and GD for larger ones.


The issues i had with the original figures:

- Panels (a, b) and (c, d) are two different experiments (10<sup>4</sup> steps with d = 256, and one step with d = 512) that look almost exactly the same.
- In (a) and (b) the crossing is the whole point, but you see it as two almost parallel lines touching on a log axis.
- The x-axis ranges are different in every panel, so you can't line them up.
- The theorem assumes γ > 1 and predicts a limit of 3π/8, but neither is shown in the graph.

## The redesign

<figure style="position: relative; left: 50%; transform: translateX(-50%); width: min(1280px, calc(100vw - 2rem)); margin: 1.5rem 0;">
  <img
    src="{{ '/assets/img/posts/muon-figure-4/fig4-redo.svg' | relative_url }}"
    alt="Redrawn Figure 4. Left: GD divided by Muon for MSR and sigma-50 after 10^4 steps; sigma-50 crosses 1 at gamma about 1.3, MSR at about 5.4. Right: normalized MSR after one step with theory curves, and the MSR ratio crossing 1 at gamma about 4.7 and approaching the limit 3 pi over 8."
    style="display: block; width: 100%; height: auto;"
    loading="lazy"
  >
</figure>

The values come  from the paper's PDF since we dont have a repo. i used Claude to assist me in getting the values from the  figure's vector file. They are accurate since its vectorized.

## What we changed:

- Split the figure into two labeled groups, one per experiment.
- Merged (a) and (b) into one plot of GD ÷ Muon, so both measures cross the same line at 1.
- Used the same y-axis for all ratio plots and the same x-axis for every plot.
- Shaded γ < 1 in the theory plots, where the theorem doesn't apply.
- Drew the 3π/8 limit and labeled the theory curves directly.
- Marked the γ where each curve crosses 1.

## What we get from it

- It's easier now to see the main claim, about where Muon and GD dominate, and where do they flip.
- Comparing the crossing directly in the two experiments is also easier.
- We can see what is covered by the theory

-
