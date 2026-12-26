---
title: "Figures 1-4 with the crossover highlighted"
description: Marking where diffusion overtakes AR in every panel shows the crossover claims hold clearly on HellaSwag, but much less on MMLU.
paper: diffusion-super-data-learners
task: redo-graph
by: shachar731945
---

## The original

Figures 1-4 of the paper ([pages 6-9](https://arxiv.org/pdf/2511.03276#page=6)) are the core of its argument.
Each one is a grid: a row for each setting (unique data, data quality, model size or sparsity) and a column for each metric (HellaSwag, MMLU and validation loss).
In each panel, AR (blue) and diffusion (red) are trained on the same data, and at some point the diffusion curve passes the AR curve.

The paper's claims are about *when* this crossover happens: later with more unique data, later with higher data quality, earlier with larger models.
However, the figures never mark the crossover, so the reader has to find each intersection by eye and compare across rows.
Every panel also has its own y-axis, so heights can't be compared between rows either.

## The redesign

The authors published their raw logs on [Hugging Face](https://huggingface.co/datasets/MDGA-1/super_data_learners_logs), so I redrew all four of them from their own output.

![Figure 1 redrawn with the crossover marked in each panel.](/assets/img/posts/2026-12-26-week-9-figures-crossover-highlighted/figure1_crossover.png)

![Figure 2 redrawn with the crossover marked in each panel.](/assets/img/posts/2026-12-26-week-9-figures-crossover-highlighted/figure2_crossover.png)

![Figure 3 redrawn with the crossover marked in each panel.](/assets/img/posts/2026-12-26-week-9-figures-crossover-highlighted/figure3_crossover.png)

![Figure 4 redrawn with the crossover marked in each panel.](/assets/img/posts/2026-12-26-week-9-figures-crossover-highlighted/figure4_crossover.png)

*The dashed line marks the point from which diffusion's smoothed curve stays ahead of AR's.*

The paper's "Put Together" rows are now separate figures, with AR and diffusion in their own columns:

![Figure 1's curves put together, AR on the left and diffusion on the right.](/assets/img/posts/2026-12-26-week-9-figures-crossover-highlighted/figure1_put_together.png)

*The same view for the other figures: [Figure 2](/assets/img/posts/2026-12-26-week-9-figures-crossover-highlighted/figure2_put_together.png), [Figure 3](/assets/img/posts/2026-12-26-week-9-figures-crossover-highlighted/figure3_put_together.png), [Figure 4](/assets/img/posts/2026-12-26-week-9-figures-crossover-highlighted/figure4_put_together.png).*

## What changed and why

- **A dashed line at every crossover, labelled with where it happens.** The paper's claims are about crossover timing, so the timing should be read off the figure, not estimated by eye.
- **Panels in the same column share one x-axis and one y-axis.** The crossover lines line up vertically, so you can watch them move from row to row very easily! For example, in Figure 3's HellaSwag column the line moves left as the model grows.
- **Validation loss on a log scale.** AR's loss climbs to about 10 near the end of training, which flattened all the other curves.
- **Figure 1 uses total tokens on the x-axis.** Each row is trained on the same total tokens, so in order for the x-axis to be shared between the rows, the x-axis was changed to the total number of tokens instead of epochs. The number of epochs can be calculated from it and doesn't really matter in and of itself.
- **"Put Together" as its own figure.** In the paper it was one more row of very thin, hard-to-separate lines. The scale stays the same in both columns, so they are easy to compare by eye as they lie side by side.

## What the crossover lines show

Once the crossover is marked, it is easy to check each claim against the figures:

| Figure | Paper's claim | HellaSwag | MMLU | Validation loss |
|---|---|---|---|---|
| 1 (unique data, 0.5B → 96B) | Later with more unique data | 18 → 44 → 88 → none → none ✓ | 13 → 37 → 96 → none → none ✓ | 3 → 14 → 38 → none → none ✓ |
| 2 (data quality, low → high) | Later with higher quality | 28 → 37 → 44 ✓ | 80 → 29 → 37 ✗ | 15 → 18 → 14 ✗ |
| 3 (model size, 1B → 8B) | Earlier with larger models | 44 → 24 → 21 → 17 ✓ | 37 → 20 → 19 → 25 ~ | 14 → 9 → 7 → 5 ✓ |
| 4 (8B dense, 8B1A MoE, 1B dense) | Earliest to latest in that order | 17 < 26 < 44 ✓ | 25, 14, 37 ✗ | 5 = 5 < 14 ~ |

*Crossover in epochs (Figure 1: in billions of total tokens). ✓ = agrees with the claim, ✗ = doesn't, ~ = partly.*

On HellaSwag, all four figures agree with the paper's claims. On MMLU, the crossover ordering mostly doesn't hold.
This shows that HellaSwag does support the conclusions of the paper and MMLU doesn't (but doesn't contradict them either).
The MMLU results are too noisy to show anything. MMLU has four options, so random guessing gets 25%, and the results across the figures mostly stay between 25% and 32%, while on HellaSwag the same models climb to 35-59%.
So MMLU isn't the right tool for the mission: the figures tell us that the models just hadn't learned the task as well as they learned HellaSwag, in any setting.

All in all, the claim that diffusion ends ahead of AR when unique data is scarce holds in every panel.
The claim that the crossover "shifts consistently" with quality, size and sparsity rests mainly on HellaSwag and on one run per setting, so I think the paper states it more strongly than the figures support.

