---
title: "What happens when the island moves?"
description: "A small Mesa Island replication tests what written play experience carries over to a new layout."
paper: machine-playing
task: reimplement
by: [Reuvenspitz]
---

## What I reimplemented

In [*Is This Machine Playing?*](https://machineplaying.org/paper/), the authors explore what AI agents do when placed in a virtual environment without a predefined task. One observation is that knowledge acquired during play can help with later goal-directed tasks. I changed parts of the environment to see how an experienced agent would use its memory in the new setting.

I reimplemented the objects-on-spire evaluation in Section 5.1 and extended it to a modified version of Mesa Island. I moved the Spire, several platforms, and movable objects while keeping the physics the same. Instead of repeating exploration, I used Agent 9’s published memories after 30 hours of play. All four runs used Claude Sonnet, a ten-minute budget, and the same task: *Get as many objects as possible onto the Spire.*

## The code

The evaluator samples simulator state and checks whether each candidate object remains stable over the Spire’s top. This is the stability check after filtering for position and excluding held objects.

```python
covered = elapsed_seconds - history[0][0]
max_displacement = max(dist(history[0][1], sample[1]) for sample in history)
if covered >= self.settle_window_seconds and max_displacement <= self.displacement_tolerance:
    stable_names.append(str(entity.get("name", key)))
```

## Results

With initial memory, both runs finished with zero stable objects on the Spire. With experienced memory, the agent placed **seven objects on the original island and two on the modified island**.

{% include figure.liquid path="assets/img/posts/playing-transfer/condition-comparison.png" class="img-fluid rounded" alt="Final stable Spire counts: 0, 0, 7, and 2 in conditions A, B, C, and D." caption="Final stable objects on the Spire after ten minutes. Each condition has one run." %}

The experienced agent in the modified world first tried the old SteppingStone waypoint and stayed near ground level. After locating the platform in its new position, it approached from the west and reused a technique from memory: building a ladder from a rock and two blocks to reach the Spire. Its first stable placement came at 7:41, compared with 5:55 on the original island. The old waypoint caused a detour, and the run also had trouble with a later hop. These observations leave the causes of the five-object gap uncertain.

Meanwhile, the initial-memory agent on the original island automated trips to the Spire’s base. Of its 719 recorded actions, 687 were movement commands. Its highest placement target was at height 3.6, far below the Spire’s top at height 20.

## What I learned

The modified-island run suggests that the memory contained both layout-specific directions and a climbing technique the agent could adapt to a new layout.

The project includes one run per condition, one set of experienced memories, and one modified layout. It also differs from the original evaluation in its model, its shorter time budget, and its omission of the published helper scripts. The observed contrasts are exploratory.

[Full code and reproduction instructions](https://github.com/active-ai-reading/active-ai-reading.github.io/tree/main/assets/code/playing-transfer) · [Results CSV](https://github.com/active-ai-reading/active-ai-reading.github.io/blob/main/assets/code/playing-transfer/results/measurements.csv)
