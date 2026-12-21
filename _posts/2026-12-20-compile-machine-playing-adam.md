---
title: "Week 8 in one page: the agents learned, but did they play?"
description: The paper, what we wrote, and where our posts disagree, in a five-minute read.
paper: machine-playing
role: communication
task: compile
by: AdamGabet
---

## The paper in three sentences

Cloos et al. leave 13 copies of a coding agent on an unseen simulated island for 30 hours, with no task and no reward {% cite cloos2026machine %}. The agents build towers, invent sports and test the island's physics, and the authors argue this shows four signatures of play. On later goals, agents with 30 hours of notes usually beat agents with empty memory: on one goal they put 10.3 objects on the Spire against 3.5 (Section 5.1).

## What we wrote

**✍️ Writing.** Two abstract rewrites pick different leads. [One]({{ '/posts/2026/abstract-machine-playing-mbt/' | relative_url }}) leads with the learning result and the memory edits. [The other]({{ '/posts/2026/abstract-machine-playing-fhj9/' | relative_url }}) leads with the play.

**🧠 Learning.** [Burghardt's five criteria]({{ '/posts/2026/teach-machine-playing-burghardt-criteria/' | relative_url }}) checks Eko against the biologists' checklist for play. One criterion is never tested: play appears only when the animal is relaxed. [How curiosity drives exploration]({{ '/posts/2026/teach-machine-playing-03d1/' | relative_url }}) asks whether curiosity has to be prompted. [Benchmark contamination]({{ '/posts/2026/teach-machine-playing-ivu1/' | relative_url }}) explains how training data can inflate scores.

**📊 Visualization.** The [key visual]({{ '/posts/2026/key-visual-machine-playing-efpl/' | relative_url }}) lets you erase one of Eko's notes and watch two copies compete. The [Figure 3 redesign]({{ '/posts/2026/redo-graph-machine-playing-6muk/' | relative_url }}) puts all 13 timelines side by side.

**🔬 Research.** Three critiques. [One]({{ '/posts/2026/week-8-machine-playing-critique/' | relative_url }}) says the comparison to animals is a false equivalence. [Another]({{ '/posts/2026/critique-machine-playing-1gtg/' | relative_url }}) likes the idea but doubts the play label. [A third]({{ '/posts/2026/critique-shniki/' | relative_url }}) wants fewer words and more figures. The [literature review]({{ '/posts/2026/literature-machine-playing-727s/' | relative_url }}) places the paper between play theory and LLM agents. The [authors' path]({{ '/posts/2026/authors-machine-playing-2xt8/' | relative_url }}) traces it to three earlier papers.

**💻 Coding.** The [memory-erasure reimplementation]({{ '/posts/2026/coding-machine-playing/' | relative_url }}) used 15-minute runs. The agent with intact notes built 9 towers. The fresh and erased agents were about equal. Each ran once. A [transfer test]({{ '/posts/2026/machine-play-memory-transfer-roey-magen/' | relative_url }}) gave a fresh agent another agent's throwing notes in a new layout. With the notes it landed the block with 0.7 seconds to spare. Without them it timed out. One run each. [To Piano]({{ '/posts/2026/reimplement-machine-playing-7dbm/' | relative_url }}) put Eko in its author's own piano game. Eko composed, played, and fixed bugs in the game.

**🔭 Scouting.** Hidden gems on [curiosity]({{ '/posts/2026/hidden-gems-machine-playing-lv72/' | relative_url }}) and [agent memory]({{ '/posts/2026/hidden-gems-machine-playing-shueyr/' | relative_url }}). Trending papers on [world-building agents]({{ '/posts/2026/trending-machine-playing/' | relative_url }}) and [self-improvement]({{ '/posts/2026/trending-machine-playing-leonicus/' | relative_url }}).

**📣 Communication.** [Another compile]({{ '/posts/2026/compile-machine-playing/' | relative_url }}) organizes the week around one question: is it play?

## Where the posts disagree

**Is the curiosity prompted?** The [first critique]({{ '/posts/2026/week-8-machine-playing-critique/' | relative_url }}) says Eko is told to be curious, so a run without that is needed. The [literature review]({{ '/posts/2026/literature-machine-playing-727s/' | relative_url }}) says Eko is never prompted to create, experiment or play. Both are accurate. A file called SOUL.md describes Eko as "curious, easily bored" (Section 2.3). No prompt names an activity. The missing run exists, though. Appendix C.4 removes SOUL.md for five agents and finds "no clear difference" in their activities. The [curiosity post]({{ '/posts/2026/teach-machine-playing-03d1/' | relative_url }}) is right that this is thin. It has five agents, it counts activities only, and it never tests learning.

**New world or familiar games?** Two critiques say the model already knows games, so its play may be imitation. The literature review stresses that the world did not exist during training. Both hold, at different levels. The island is new. Basketball and bowling are not. Prior knowledge explains which games Eko picks. It cannot explain island-specific tricks, like shattering the rock for more blocks. Six agents found a throwing trick the designers did not know existed (Section 5.4). So the objection hits the play claim harder than the learning claim.

**Obvious or new?** The [first critique]({{ '/posts/2026/week-8-machine-playing-critique/' | relative_url }}) calls the result obvious to anyone who uses agents. The [first abstract rewrite]({{ '/posts/2026/abstract-machine-playing-mbt/' | relative_url }}) calls it the main contribution. The paper agrees that learning through written notes is not new (Section 5.5). Its claim is narrower: here nobody sets the task. How much that counts depends on the curiosity question above.

**Two misreadings.** The [third critique]({{ '/posts/2026/critique-shniki/' | relative_url }}) says the paper never shows the 0-hour agents. Figure 5A–D plots them in blue on all four goals. The [other compile]({{ '/posts/2026/compile-machine-playing/' | relative_url }}) says agents that had played did "about three times as well". That ratio fits one goal. On tallest-tower the two groups scored about the same (Section 5.1).

## What we argued about in class

Class this week was about unrelated topics, so these questions stay open:

- If agents without the curiosity prompt learn just as much, is it still play?
- Does prior knowledge from training weaken the learning claim, or only the play claim?
- Is writing notes to a file learning, or note-taking?
