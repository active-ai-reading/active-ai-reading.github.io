---
title: "The points that matter in Diffusion LMs as data learners"
description: The key takeaways readers should walk away with, and where the paper buries them.
paper: diffusion-super-data-learners
task: key-points
by: [your-github-username]
---

<!-- Keep the sections that fit your task, delete the rest. -->
# Key points
1. Diffusion models may suggest a data-compute tradeoff
  When compared to Diffusion models, AR architectures learn faster initially. However, when saturated, diffusion models continue benefiting when repeatedly exposed to the same data.
(figure 1)
IMO this can be emphasised with less graphs/benchmarks and at a more central location in the paper. The paper is mostly ablations anyway, so visualize your main point (two lines that cross) and then detail the ablations.

2. Diffusion trades compute efficiency for data effienecy
  The authors ablate over many test data sizes(python code), and shows diffusion saturates at a later stage then AR. This however at a great computational cost, as tokens are repeatedly digested with random masks.
(Section 3.6)

# Takeaway
When data is scarce, diffusion based architectures may yield a better learning model, albeit in the price of more compute during training and inference.
<!-- For key-points: list the 3 points most readers should leave with, where the paper currently says them, and how they could be emphasized better (title? figure 1? first sentence of the intro?). -->
