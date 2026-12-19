---
title: "Literature review of Is this machine playing?"
description: The paper joins classical play theory with LLM-agent research, and what it adds is a test of whether an agent with no task and no reward still plays.
paper: machine-playing
task: literature
by: sprinzak
---

**4 crucial topics that precede the article**

This paper {% cite cloos2026machine %} is mainly related to four areas of research: theories of play, intrinsic motivation and open-ended learning, LLM agents in simulated worlds, and learning through written memory.

## 1. Theories of play

Scholars of play disagree about its purpose, but they agree on its features. Huizinga describes play as activity inside freely adopted rules {% cite huizinga1938homo %}, and Suits makes the voluntary acceptance of unnecessary obstacles the defining trait of games {% cite suits1978grasshopper %}. Caillois adds make-believe, which he calls mimicry {% cite caillois1961man %}. Burghardt, writing on animal play, lists repetition without rigid stereotypy as a diagnostic criterion {% cite burghardt2005genesis %}. Piaget stresses activity pursued for the pleasure of the activity itself {% cite piaget1962play %}.

Developmental psychology adds that play is also how children learn. Gopnik compares children's exploratory play to scientific inquiry {% cite gopnik1999scientist %}.

What is different about this paper is that it turns these criteria into four behavioral signatures and looks for them in a machine. It deliberately leaves open whether the machine enjoys anything.

## 2. Intrinsic motivation and open-ended learning

AI has long tried to let agents choose their own experience. Curiosity methods turn prediction error or learning progress into a reward {% cite schmidhuber1991curious %} {% cite pathak2017curiosity %} {% cite burda2018rnd %}. Autotelic methods let agents generate and practice their own goals {% cite colas2022autotelic %}. POET and XLand expand the set of worlds an agent faces {% cite wang2019poet %} {% cite openended2021xland %}. Der and Martius even use the term "playful machine" for self-organizing robots {% cite der2012playful %}.

In all of these, something engineered defines progress, and learning happens by optimizing a policy. This paper asks instead what an already capable agent does when no reward, verifier or curriculum says which activities are worth pursuing.

## 3. LLM agents in simulated worlds

Several systems place LLM agents in rich environments. Generative Agents act out routines from seeded identities and memories {% cite park2023generative %}. MineDojo and SIMA center on tasks given in language {% cite fan2022minedojo %} {% cite sima2024scaling %}. Voyager explores Minecraft through a prompted curriculum and stores verified code skills {% cite wang2024voyager %}. Project Sid gives agents traits and community objectives {% cite altera2024sid %}. Other systems have LLMs write their own training problems, but filter them with explicit notions of interestingness or executable verifiers {% cite faldor2024omniepic %} {% cite zhao2025absolute %}.

What is different about this paper is that its agent is never prompted to generate tasks, create, experiment or play. The authors observe whether such activity arises anyway in a world that did not exist during training.

## 4. Learning that lives in text

Eko's weights never change. Its notes do. This follows work on reusable skill libraries {% cite wang2024voyager %} and on text that is optimized with an LLM as the update rule {% cite yuksekgonul2024textgrad %} {% cite agrawal2026gepa %}, which coding assistants like Claude Code have made common. The paper splits memory into episodic and semantic files, a distinction taken from Tulving {% cite tulving1972episodic %}.

What is different about this paper is the source of the learning. Earlier systems learn against a task or an objective. Here, what Eko learns depends on what it chooses to do, and the authors show it with memory edits. Deleting one technique from the notes removes the matching skill.

## Closest neighbor

The closest prior work is *LLM Agents Beyond Utility* by Nachkov et al. {% cite nachkov2025beyond %}. It also has a language agent propose its own tasks and keep file-based memory. The two differ in two ways. That work inserts task generation as an explicit stage, while Eko is given no such stage. And it studies a disembodied workspace, while Eko has a simulated body in a physics world. This is why the paper can claim that activity of this kind arises without being prompted.

## Bigger picture

The paper borrows its method from ethology {% cite tinbergen1963aims %}: watch first, catalogue behavior in an ethogram, then test whether it matters. The test is that agents with thirty hours of experience outperform agents with empty memory on held-out goals. The authors also propose play as a phase of learning that comes before work, like a childhood, and they warn that self-directed agents need sandboxed playgrounds.

What I find particularly interesting is how the paper joins two literatures that rarely meet. Play theory supplies the criteria, and LLM-agent research supplies the subject. That leaves a question open: how much of what looks like play comes from the model's training, and how much from the setup around it, such as the keep-going message and the memory files?
