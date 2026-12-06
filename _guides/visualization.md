---
title: The visualization guide
role: visualization
---

Yours to write. Some questions to start from:

- How do you decide which figure to redo?
- What didn't work?

## Additional resources

- [Writing tips](https://docs.google.com/document/d/14Wax8M5w8F_8miDlYJ9-I6wqpelxlXjCEUbkNzNMqqE/edit?usp=sharing): see *Graphics*, *Caption*, *Floating aids*
- [SciSketch](https://chatgpt.com/g/g-68a174e566f481918a83751d1ae06bd5-scisketch): a scientific-figure assistant from the Weizmann design team (needs a Weizmann EDU ChatGPT account first)

<!-- Add sections with ## and ### headings; the contents sidebar builds itself from them.
     Mid-semester we reread this guide as a newcomer would and cut it back to what helps. -->

## Principles that make a figure work

From the graphics section of the [paper-sharpener writing guide](https://github.com/borgr/paper-sharpener/blob/main/skills/paper-review/references/writing-guide.md).

- **Saliency should equal importance.** Name the largest, highest-contrast and most central element of your figure. If it is not the message, the figure is pointing the reader at the wrong thing. Keep everything else boringly the same, because when too much stands out nothing is remembered.
- **Imagine the path the eye makes.** Count how many places the eye has to visit to get the message and how far apart they are. Put related things next to each other, and remove whatever adds a stop without adding information.
- **Pop-up is best, easy is second, slow is worthless.** The best message is visible in one second, before the reader starts thinking about the figure. If it cannot pop up, it should at least be fast.
- **A figure should stand on its own.** Readers jump to figures first. Start the caption with the claim the figure makes ("Training helps"), use full words instead of variable names, and avoid terms defined only in the text.

## How to spot a good/bad visualization?

### Bad Figure tell: Requires effort from the reader

Figures that require the reader to perform calculations and/or mental effort to understand data points across the figure are not helpful.
The goal of visualization it to easy the reading and understanding process on the reader's side.

#### Example: Multi-Stream Attention Residuals

In Fig2 of the article, in order to understand the numner of layers per chosen point on the triangle;
one must draw parallel lines from the point to each side of the triangle, take the intersection points in percentages and multiply it with the total number of layers (39).
This requires much effort and makes user skip it all together, which misses the important quality gradient created there (FLOPs and KV cache size).

## How to improve an existing graph/diagram?

### Make the main takeaway visible at a glance

Before redesigning a figure, identify the one conclusion the reader should take from it.

Then ask: Can the reader understand this conclusion without comparing multiple curves, estimating distances, or performing calculations?

For example, if the important result is the improvement between two methods, consider showing that improvement directly rather than forcing the reader to calculate it.

**The lesson:** A good redesign doesn't just make a figure prettier. It makes its main message easier to understand.

### Spend color only on what you want the reader to see

Color pulls the eye, so every colored element competes for attention. Decide what the reader should notice first, give only that a color, and keep everything else gray or white.

**The lesson:** If everything is colored, nothing stands out.

## How to visualize the core idea of a paper?

### Show what is new by contrasting it with what already exists

When visualizing a new idea, showing how it works is not always enough. Comparing it with existing approaches can make the innovation much easier to understand.

For example, in *Scaling up Test-Time Compute with Latent Reasoning*, I compared three approaches: increasing model parameters, generating more reasoning tokens, and reusing the same layers through recurrent depth.

By allowing readers to switch between these approaches, the visualization highlights **what changes and what stays the same** in each one.

**The lesson:** Sometimes the clearest way to explain a new idea is to show how it differs from what came before.
