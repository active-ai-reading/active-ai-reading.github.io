---
title: "Week 8 in one page: Is this machine playing?"
description: An AI agent left on an island with no task learns things that help it later. This week's posts question whether that counts as play and propose experiments that would test their doubts.
paper: machine-playing
task: compile
by: [ItamarFruchter]
---

## Learning with no task

**Can an AI agent learn useful skills when nobody gives it a task?** In [*Is this machine playing?*](https://arxiv.org/abs/2610.07130), Cloos et al. put 13 copies of a coding assistant in charge of a body on an unfamiliar island for 30 hours, with no task and no reward, and watched what they did.

<iframe src="{{ '/assets/html/eko-learning-through-play/index.html' | relative_url }}" title="Can an AI Learn by Playing? — explore Eko’s island and test a memory edit" loading="lazy" style="display: block; width: 100%; height: 1050px; border: 0; border-radius: 16px; scroll-margin-top: 90px;"></iframe>

*This week's [key visual](/posts/2026/key-visual-machine-playing-efpl/). [Open it at full size]({{ '/assets/html/eko-learning-through-play/index.html' | relative_url }}).*

The agents built towers, invented games and ran physics experiments. When later given a task, agents that had played first did about three times as well as fresh ones. Everything they learned was in notes they wrote for themselves: erasing one note removed the matching skill. A [rewritten abstract](/posts/2026/abstract-machine-playing-mbt/) argues that this is the paper's main result and should lead.

## Is it really play?

Several posts doubted the paper's title question, for three reasons:

- **The curiosity is in the prompt.** Each agent is told it is "curious, easily bored" ([critique](/posts/2026/week-8-machine-playing-critique/), [teach](/posts/2026/teach-machine-playing-03d1/)).
- **The model already knows games** from its training, so its play may be imitation ([critique](/posts/2026/week-8-machine-playing-critique/), [critique](/posts/2026/critique-machine-playing-1gtg/), [literature](/posts/2026/literature-machine-playing-727s/)).
- **Not every criterion for play is checked.** Biologists also require that play appear only when the animal is safe and unstressed, and the paper never tests this ([teach](/posts/2026/teach-machine-playing-burghardt-criteria/)).

[Another critique](/posts/2026/critique-shniki/) points to what the paper leaves out, such as how the control agents and the non-Claude agents behaved.

Whether or not it is play, the critiques agree that this is an interesting direction and worth pursuing.

## What holds up

The learning result. A [reimplementation](/posts/2026/coding-machine-playing/) with a newer model and shorter runs reproduced the memory-erasure experiment: the agent with intact memory far outperformed both the fresh agent and the one whose note was erased. Each condition ran once.

## Eko in a new world

One [reimplementation](/posts/2026/reimplement-machine-playing-7dbm/) gave Eko a different island: a piano game its author has developed for years, source code included. When its world was the project folder, Eko composed a piece without ever opening the game. When it was told the running game was its world, it played, recorded its own pieces, and found and fixed bugs that got in its way. That leaves a new question: if an agent can change its world's code, where does playing end and developing begin?

## Experiments we'd run

1. **Stress-test the play.** If it is play, a countdown or a score should make it go away ([teach](/posts/2026/teach-machine-playing-burghardt-criteria/)).
2. **The two-island test.** Make a technique work on one island and fail on an identical one, then check whether the agent's notes guide what it does or only what it says ([hidden gems](/posts/2026/hidden-gems-machine-playing-shueyr/)).
3. **Remove the curiosity properly.** Run agents without the curiosity prompt, in a world unlike any known game, and compare what they learn ([teach](/posts/2026/teach-machine-playing-03d1/), [critique](/posts/2026/critique-machine-playing-1gtg/)).

## Further reading

[Authors' earlier work](/posts/2026/authors-machine-playing-2xt8/) · [Literature review](/posts/2026/literature-machine-playing-727s/) · Hidden gems on [exploration](/posts/2026/hidden-gems-machine-playing-lv72/) and [memory](/posts/2026/hidden-gems-machine-playing-shueyr/) · [Trending](/posts/2026/trending-machine-playing/)
