---
title: "Three ways downhill: building intuition for SGD, AdamW and Muon"
description: Throw balls on loss landscapes and watch SGD, AdamW and Muon hop down step by step, then train a 2×2 weight matrix to see what real Muon does that a 2-D map can't show.
paper: muon-adamw-finetuning-gap
task: key-visual
by: [ItamarFruchter]
---

## Why optimizers

This week's paper compares two optimizers, Muon and AdamW, and finds something surprising: Muon reaches a *lower* pretraining loss, yet once there is enough pretraining data for the model's size, AdamW-pretrained models learn new tasks while forgetting less. Same loss does not mean the same model.

To follow that argument you first need a feel for what each optimizer actually does with a gradient. This visual is a playground for building that intuition.

## The visualization

<iframe id="optimizer-viz" src="{{ '/assets/html/optimizer-intuition/index.html' | relative_url }}" title="Three ways downhill: an interactive optimizer playground" loading="lazy" style="width: 100%; height: 2100px; border: 0;"></iframe>
<script>
  window.addEventListener("message", (e) => {
    const h = e.data && e.data.optimizerVizHeight;
    if (h) document.getElementById("optimizer-viz").style.height = h + 20 + "px";
  });
</script>

*[Open the playground at full size]({{ '/assets/html/optimizer-intuition/index.html' | relative_url }}).*

## How to use it

- **Throw a ball.** Click anywhere on a map. Three balls start on the same spot and hop downhill one step at a time (Step, Play, or the space bar). The view then tilts into 3D; drag to rotate. Arrows show the slope, the momentum and the next hop.
  - **SGD** hops in proportion to the slope.
  - **AdamW** scales each axis by its own recent steepness.
  - **Muon** (2-D version) takes a fixed-length stride along its momentum.
- **Many balls.** Hundreds of random throws per optimizer, side by side, with the share that reach the global minimum.
- **Matrix: real Muon.** On a 2-D map Muon shrinks to "a fixed-length stride". Its real idea needs a matrix: each optimizer trains a 2×2 weight matrix, drawn as the ellipse it maps the unit circle to, toward a target. The inputs vary mostly along one *common* direction and only a little along a *rare* one.
  - Muon's step is always a circle: every direction gets the same stride, so the rare direction learns as fast as the common one.
  - SGD's step is a thin sliver, so the rare direction crawls.
  - Rotate the inputs with θ: SGD and Muon don't change at all, while AdamW, which works entry by entry along the coordinate axes, does.

## Things to try

- **Ravine vs rotated ravine:** AdamW shines when the valley lines up with the axes and zig-zags when it's turned 45°.
- **Plateau:** SGD barely moves on flat ground; AdamW and Muon cross it.
- **Learning-rate decay off:** Muon's fixed stride never settles; it circles the minimum.
- **Matrix mode, lower the rare variance c:** SGD slows down a lot, Muon barely notices.

## Design decisions

- The same three colors everywhere: orange SGD, blue AdamW, pink Muon.
- Step-by-step first, so you can see each optimizer's rule acting on one hop before watching full trajectories.
- The 2-D Muon is labeled as a stand-in. The matrix panel exists because a point on a map has no singular directions, and equalizing those is what makes Muon Muon.

## Caveats

- These toys show how the update rules differ, not the paper's result. That needs a real network, where two optimizers reach about the same loss at different points and then react differently to fine-tuning.
- The maps are smooth and noise-free; real training uses noisy minibatch gradients over millions of parameters.
- The matrix panel uses an exact polar factor (UVᵀ) instead of Newton–Schulz iterations, and one hand-picked 2×2 problem in which Muon happens to win on speed.
- The default learning rates are hand-picked; which optimizer "wins" on a map depends heavily on them.
