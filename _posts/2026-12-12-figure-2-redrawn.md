---
title: "A better Figure 2: bigger models hand the win to AdamW sooner"
description: One chart that shows at a glance what the four original panels say together.
paper: muon-adamw-finetuning-gap
task: redo-graph
by: [liadber]
---

## The original

Figure 2 makes a single point: the larger the model, the less pretraining text per parameter it takes before AdamW overtakes Muon. The paper shows this as four separate panels, one per fine-tuning task (GSM8K, StackMathQA, Alpaca, MusicPile), each with a falling line. To get the message, a reader has to work out what "Crossover TPR" means, realize that a falling line means Muon's advantage fades earlier, and then compare four panels to notice that they all tell the same story.

## The redesign

{% include figure.liquid path="assets/img/posts/2026-12-12-figure-2-redrawn/figure2-redrawn.png" class="img-fluid rounded" caption="Where AdamW wins (orange) grows as models get larger. Data: Table 2, Appendix E.2." %}

Same conclusion, same 20 numbers (Table 2, Appendix E.2). Nothing added, nothing changed. It's now one chart: the orange area is where AdamW wins, and it takes over more of the chart as you move right toward larger models. The title states the takeaway, and the color shows who wins where.

## What changed and why

I started from the one sentence I wanted the chart to carry: in larger models AdamW wins with less data, on all four tasks. Every decision follows from it.

- Merged the four panels into one, so "on all four tasks" is visible at once.
- Colored only AdamW's region, since that's the finding. Where AdamW wins on more tasks, the orange gets darker.
- Turned the tasks into thin gray lines, because the differences between them aren't the story.
- Gave each task its own line style, so you can follow it through the point where all four meet.
- Wrote the title and the y-axis in plain words, so the conclusion is on the chart itself instead of behind a term.
