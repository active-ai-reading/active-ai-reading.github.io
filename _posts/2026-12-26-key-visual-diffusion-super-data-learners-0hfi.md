---
title: "The core idea"
description: What the new figure makes obvious that the old one didn't.
paper: diffusion-super-data-learners
task: key-visual
by: sprinzak
chart:
  chartjs: true # enables ```chartjs code blocks. Also available: echarts, plotly, vega_lite (see the showcase)
---

 
The paper's main claim is about scarcity: when there is little unique text and it has to be repeated, diffusion language models overtake autoregressive (AR) ones. The visualization shows that shift, and then a key reason for it.
 
<iframe id="crossover-viz" src="{{ '/assets/html/diffusion-crossover/core-idea.html' | relative_url }}" title="Diffusion crossover explorer: how unique text shifts the point where diffusion overtakes" loading="lazy" style="display: block; width: 100%; height: 1650px; border: 0;"></iframe>
<script>
  window.addEventListener("message", (e) => {
    const h = e.data && e.data.crossoverHeight;
    if (h) document.getElementById("crossover-viz").style.height = h + 4 + "px";
  });
</script>
 
*[Open the visualization at full size]({{ '/assets/html/diffusion-crossover/core-idea.html' | relative_url }}).*
 
## What to notice
 
- **Drag the slider from scarce to plentiful.** The crossover moves right. With 10B or more unique tokens, it doesn't happen within the paper's 96B-token training budget. That doesn't mean it never would.
- **Repeat the sentence.** AR gets 8 puzzles per epoch, one per word, but always the same 8. Diffusion gets only one, but it keeps changing: 66 different puzzles after 96 epochs.
 
## Design decisions
 
- **One setting, not all of them.** My first version also covered model size, data quality, sparsity and noise, and the core idea got lost.
- **Blue is always AR and red is always diffusion,** as in the paper's figures. A filled box is a visible word and an empty box is a hidden one.
- **The slider only stops at the five amounts the paper tested,** so each curve is one of the paper's own.
 
## Caveats
 - Changing puzzles are not the whole reason. The paper also credits predicting words in any order and diffusion's extra compute, and doesn't rank the three.
- The curves were read from Figure 1 of the [paper](https://arxiv.org/abs/2511.03276) (HellaSwag, 1B-parameter models). The crossover points were calculated from its smoothed lines, since the paper doesn't state them.
 
