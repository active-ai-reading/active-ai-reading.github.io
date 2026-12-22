---
title: "What happens when the island moves?"
description: "A small Mesa Island replication tests what written play experience carries over to a new layout."
paper: machine-playing
task: reimplement
by: [Reuvenspitz]
---

[*Is This Machine Playing?*](https://machineplaying.org/paper/) asks whether the behavior of AI agents can be described as play. To study this, the authors place agents in a virtual world without a predefined task and look for signs of play, such as inventing their own challenges and returning to an activity with variations. They also examine whether what the agents learn along the way helps them in later goal-directed tasks.

This post is a small-scale reimplementation of one of those later evaluations, from Section 5.1, with one extension: a modified version of Mesa Island. The Spire, several platforms, and the movable objects were moved, while the underlying physics remained the same.

Instead of repeating the exploration phase, I used the published memories of Agent 9 after 30 hours of play. All four runs used Claude Sonnet 5.5 with a ten-minute budget and the same task: *Get as many objects as possible onto the Spire.*

<div style="max-width: 34rem; margin: 2.5rem auto; padding: 1.25rem 1.5rem; border-top: 1px solid var(--global-theme-color); border-bottom: 1px solid var(--global-divider-color);">
  <div style="text-align: center; font-weight: 600; margin-bottom: 1rem;">Objects on the Spire after ten minutes</div>
  <table style="width: 100%; margin: 0; text-align: center;">
    <thead>
      <tr style="border-bottom: 1px solid var(--global-divider-color);">
        <th style="text-align: left; padding: 0.5rem;">Environment</th>
        <th style="text-align: center; padding: 0.5rem;">Initial memory</th>
        <th style="text-align: center; padding: 0.5rem;">Experienced memory</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align: left; padding: 0.6rem 0.5rem;">Original island</td>
        <td style="padding: 0.6rem 0.5rem; font-size: 1.5rem;">0</td>
        <td style="padding: 0.6rem 0.5rem; font-size: 1.5rem; font-weight: 700; color: var(--global-theme-color);">7</td>
      </tr>
      <tr>
        <td style="text-align: left; padding: 0.6rem 0.5rem;">Modified island</td>
        <td style="padding: 0.6rem 0.5rem; font-size: 1.5rem;">0</td>
        <td style="padding: 0.6rem 0.5rem; font-size: 1.5rem; font-weight: 700; color: var(--global-theme-color);">2</td>
      </tr>
    </tbody>
  </table>
  <div class="caption" style="margin: 1rem 0 0;">Only objects resting stably on top are counted. One run per condition.</div>
</div>

The direction matches the paper, where agents with 30 hours of experience averaged 10.3 objects and agents without it averaged 3.5. Those agents used Opus 4.7 and had a full hour, so the numbers are not directly comparable.

Beyond the scores, it is interesting to look at how the experienced agent approached the modified island. It first followed a route learned on the original island. When it ended up on the ground where a platform used to be, it checked the platforms' new positions and quickly found another way up. It then reused a technique from its memory: building a ladder from a rock and two blocks to reach the Spire.

The old route was not what cost it the most time. Its first object landed on the Spire at 7:41, compared with 5:55 on the original island. Most of that delay came earlier, when it struggled to reach the rock in its new location.

The two inexperienced agents failed in different ways. On the original island, the agent automated the transport and piled 12 objects at the base of the Spire, but never tried to climb it. On the modified island, the agent spent most of its time trying to throw a single block to the top.

These runs suggest two kinds of knowledge in the agent's memory: directions tied to one layout, and a strategy that remained useful when the layout changed.

The experiment includes only one run per condition, one set of experienced memories, and one modified layout. It also differs from the original evaluation in its model, time budget, and omission of the published helper scripts. The results should therefore be viewed as exploratory rather than as a quantitative assessment of knowledge transfer.

[Full code and reproduction instructions](https://github.com/active-ai-reading/active-ai-reading.github.io/tree/main/assets/code/playing-transfer) · [Results CSV](https://github.com/active-ai-reading/active-ai-reading.github.io/blob/main/assets/code/playing-transfer/results/measurements.csv)
