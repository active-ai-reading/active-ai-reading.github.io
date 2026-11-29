---
title: "Visualizing Core ideas"
description: "Visualizing how recurrent depth scales test-time compute in latent space without generating extra output tokens."
paper: recurrent-depth-latent-reasoning
role: visualization
task: key-visual
by: [gilk717]
---

## Core idea

We are aware of two scaling axes that can be used to achieve stronger intelligence from models:
1. Bigger models - Use more data to train more parameters.
2. Chain-of-thought - Use test time compute by training the model to output more tokens.

The paper's core idea is to allow for test time compute, but by using latent space reasoning instead of more output tokens. 
The architecture to allow it is the recurrent depth architecture. 


## The figure

{% include figure.liquid path="assets/img/posts/main-visualization-recurrent-depth/latent-recurrence-infographic.svg" class="img-fluid rounded" caption="Latent-space recurrence adds test-time compute without extra output tokens." %}

## How to read it

- **A new scaling axis** A test time compute scaling axis that isn't dependent on the number of output tokens, or on training data.  
- **Recurrent depth architecture** An architecture to allow the new test time compute scaling axis. 
