---
title: "Literature review of Is this machine playing?"
description: One sentence summary of your take.
paper: machine-playing
task: literature
by: sprinzak
---

<!-- Keep the block for your task, delete the others. To cite, add the BibTeX to _bibliography/references.bib and use the cite tag (see the guide page). -->
---
title: "Literature review of Is this machine playing?"
description: The paper joins classical play theory with LLM-agent research, and what it adds is a test of whether an agent with no task and no reward still plays.
paper: machine-playing
task: literature
by: sprinzak
---

**4 crucial topics that precede the article**

This paper is mainly related to four areas of research: theories of play, intrinsic motivation and open-ended learning, LLM agents in simulated worlds, and learning through written memory.

## 1. Theories of play

Scholars of play disagree about its purpose, but they agree on its features. Huizinga describes play as activity inside freely adopted rules [(Huizinga, 1938)](https://en.wikipedia.org/wiki/Homo_Ludens), and Suits makes the voluntary acceptance of unnecessary obstacles the defining trait of games [(Suits, 1978)](https://en.wikipedia.org/wiki/The_Grasshopper:_Games,_Life_and_Utopia). Caillois adds make-believe, which he calls mimicry [(Caillois, 1961)](https://en.wikipedia.org/wiki/Man,_Play_and_Games). Burghardt, writing on animal play, lists repetition without rigid stereotypy as a diagnostic criterion [(Burghardt, 2005)](https://mitpress.mit.edu/9780262524537/the-genesis-of-animal-play/). Piaget stresses activity pursued for the pleasure of the activity itself [(Piaget, 1962)](https://en.wikipedia.org/wiki/Play,_Dreams_and_Imitation_in_Childhood).

Developmental psychology adds that play is also how children learn. Gopnik compares children's exploratory play to scientific inquiry [(Gopnik et al., 1999)](https://en.wikipedia.org/wiki/The_Scientist_in_the_Crib).

What is different about this paper is that it turns these criteria into four behavioral signatures and looks for them in a machine. It deliberately leaves open whether the machine enjoys anything.

## 2. Intrinsic motivation and open-ended learning

AI has long tried to let agents choose their own experience. Curiosity methods turn prediction error or learning progress into a reward ([Schmidhuber, 1991](https://people.idsia.ch/~juergen/curiositysab/curiositysab.html); [Pathak et al., 2017](https://arxiv.org/abs/1705.05363); [Burda et al., 2018](https://arxiv.org/abs/1810.12894)). Autotelic methods let agents generate and practice their own goals [(Colas et al., 2022)](https://arxiv.org/abs/2012.09830). POET and XLand expand the set of worlds an agent faces ([Wang et al., 2019](https://arxiv.org/abs/1901.01753); [Open Ended Learning Team et al., 2021](https://arxiv.org/abs/2107.12808)). Der and Martius even use the term "playful machine" for self-organizing robots [(Der and Martius, 2012)](https://link.springer.com/book/10.1007/978-3-642-20253-7).

In all of these, something engineered defines progress, and learning happens by optimizing a policy. This paper asks instead what an already capable agent does when no reward, verifier or curriculum says which activities are worth pursuing.

## 3. LLM agents in simulated worlds

Several systems place LLM agents in rich environments. Generative Agents act out routines from seeded identities and memories [(Park et al., 2023)](https://arxiv.org/abs/2304.03442). MineDojo and SIMA center on tasks given in language ([Fan et al., 2022](https://arxiv.org/abs/2206.08853); [SIMA Team et al., 2024](https://arxiv.org/abs/2404.10179)). Voyager explores Minecraft through a prompted curriculum and stores verified code skills [(Wang et al., 2024)](https://arxiv.org/abs/2305.16291). Project Sid gives agents traits and community objectives [(Altera.AL et al., 2024)](https://arxiv.org/abs/2411.00114). Other systems have LLMs write their own training problems, but filter them with explicit notions of interestingness or executable verifiers ([Faldor et al., 2024](https://arxiv.org/abs/2405.15568); [Zhao et al., 2025](https://arxiv.org/abs/2505.03335)).

What is different about this paper is that its agent is never prompted to generate tasks, create, experiment or play. The authors observe whether such activity arises anyway in a world that did not exist during training.

## 4. Learning that lives in text

Eko's weights never change. Its notes do. This follows work on reusable skill libraries (Voyager) and on text that is optimized with an LLM as the update rule ([Yuksekgonul et al., 2024](https://arxiv.org/abs/2406.07496); [Agrawal et al., 2026](https://arxiv.org/abs/2507.19457)), which coding assistants like Claude Code have made common. The paper splits memory into episodic and semantic files, a distinction taken from Tulving [(Tulving, 1972)](https://en.wikipedia.org/wiki/Episodic_memory).

What is different about this paper is the source of the learning. Earlier systems learn against a task or an objective. Here, what Eko learns depends on what it chooses to do, and the authors show it with memory edits. Deleting one technique from the notes removes the matching skill.

## Closest neighbor

The closest prior work is [*LLM Agents Beyond Utility*](https://arxiv.org/abs/2510.14548) by Nachkov et al. It also has a language agent propose its own tasks and keep file-based memory. The two differ in two ways. That work inserts task generation as an explicit stage, while Eko is given no such stage. And it studies a disembodied workspace, while Eko has a simulated body in a physics world. This is why the paper can claim that activity of this kind arises without being prompted.

## Bigger picture

The paper borrows its method from ethology: watch first, catalogue behavior in an ethogram, then test whether it matters. The test is that agents with thirty hours of experience outperform agents with empty memory on held-out goals. The authors also propose play as a phase of learning that comes before work, like a childhood, and they warn that self-directed agents need sandboxed playgrounds.

What I find particularly interesting is how the paper joins two literatures that rarely meet. Play theory supplies the criteria, and LLM-agent research supplies the subject. That leaves a question open: how much of what looks like play comes from the model's training, and how much from the setup around it, such as the keep-going message and the memory files?
