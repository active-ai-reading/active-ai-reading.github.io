---
title: "What should an agent remember after playing?"
description: "Two recent papers on how agents learn from experience and whether their memories guide their decisions."
paper: machine-playing
role: scouting
task: hidden-gems
by: [Shueyr]
---

In this week's paper, *[Is this machine playing?](https://arxiv.org/abs/2610.07130)*, Eko spends 30 hours exploring a virtual island and learns new skills by writing notes about its experience. Removing a false belief about stacking blocks even improves one agent's tower-building performance (Section 5.3).

What should an agent remember, and how should it use that memory?

## Two recent papers worth reading

**[How Much Should an Agent Remember? Deployment Lessons from Self-Distilled Memory for LLM Agents](https://arxiv.org/abs/2611.26361)** (Jayaram et al., IBM Research, 19 Nov 2026).

The authors use an LLM to extract one to three short lessons from each of the agent's past attempts, including both successes and failures. Similar lessons are merged into reusable guidelines, which are then added to the model's context during new tasks. This allows the agent to learn from experience without updating its weights.

On AppWorld, where agents use APIs to manage emails or make payments, the best amount of guidance varies by model. DeepSeek-V3.2 goes from 79.8% to 89.3% task completion with all 191 guidelines. Meanwhile, gpt-oss-120b improves from 39.9% to 51.2% with all 199 guidelines and reaches 55.4% with about 29 selected guidelines (Table 2). The authors chose the best retrieval configuration on the test set, so that comparison needs independent validation.

One recurring guideline told the agent to stop searching when a page contained fewer results than the page limit. The agent assumed the limit was 20 when it was actually 5, so it stopped after one full page. As with Eko's stacking rule, following a learned guideline made performance worse.

**[DC-Bench: Does Agent Memory Keep What Decisions Depend On?](https://arxiv.org/abs/2612.01503)** (Oks et al., Cal Poly, UC Berkeley and Xero, 1 Dec 2026).

How can we tell whether an agent actually uses what it remembers? The authors construct 800 pairs of agent histories across eight simulated domains. Within each pair, the agent sees the same current observation but must make a different decision because of an earlier event. For example, an agent ordering a kettle reaches the same gift-wrap screen whether it selected the right color or the wrong one. The screen doesn't show the color. Should the agent proceed to payment or go back and change its selection?

The authors measure two things separately: whether the relevant information can be retrieved from memory and whether the agent makes the correct decision in both histories. Their method, DC-Ledger, keeps a structured record of the facts that could change the agent's next action. It achieves 37.5% paired decision accuracy, compared with 27.9% for the strongest existing memory method and 41.7% using the full history (Table 2), while requiring roughly a third of the full-history prompt length. Even when a separate reader correctly recovers the relevant information from DC-Ledger in both histories, the agent still chooses at least one wrong action in 59.4% of those pairs (Section 5.3).

## A question for this week's paper

Could we design two otherwise identical islands where a stacking technique works in one and fails in the other? Let Eko try the technique on each island in separate runs, then reset the visible scene. Could Eko correctly explain which technique works and still choose the wrong one? Following the first paper, we could vary how many of Eko's notes it receives and test how that affects both recall and action.

