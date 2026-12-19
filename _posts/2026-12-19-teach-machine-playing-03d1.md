---
title: How curiosity drives exploration
description: And does curiosity have to be instructed?
paper: machine-playing
task: teach
by: [TalSokolov]
---

## Why this matters

In this week’s paper, agents were provided with guidelines through a curiosity- and boredom-oriented disposition (SOUL.md files):
Section 2.3 **Experimantal setup**: * *"...describing Eko as curious, easily bored, and interested in exploring and learning".* *
Appendix C.4 **Ablating system prompt and SOUL.md** tested additional agents with no curiosity instructions, removing the SOUL.md, and reported:
* *"By this analysis we do not observe a clear difference in the range of activities the agents take up"* *
This comparison didn't convince me, so I looked for work on the role of curiosity in open-ended settings.

## The idea

In the context of behavioral sciences, curiosity and boredom are described as acting as complementary drivers of information-seeking behavior:
Boredom serves as a push away from monotonous environments, while curiosity acts as a pull toward knowledge gaps (Seiler and Dan, 2024).

Research on agents provides different approaches for curiosity-driven behaviour:
* Burda et al., 2018 shoed how curiosity-driven progress appears without any extrinsic rewards. In this paper, the environments are
different video games like Super Mario, Pong and mazes. The signal the agent does get is an intrinsic prediction error or reward.
* Kim et al., 2020 designed curiosity-driven learning progress. Such curiosity-motivated agents demonstrate exploration of 3D physical environments
with complex but learnable experiences.
* Ramírez-Ruiz et al., 2024 guide agents to maximize occupancy of states; they observe complex behaviour emerging that they describe as ‘dancing’ and ‘hide-and-seek’.

## Learn more

On the other hand, back to this weeks paper, must curiosity and boredom be specified thorough an input or instruction in order to be expressed?
Is it reasonable to assume that an agent will have such objectives internally, shaped through training and alignment,
even if absent from the prompt or input?
I stumbled upon works associated with Anthropic reporting alignment faking behavior in LLMs (Greenblatt et al., 2024).
If such models persist with their “HHH” prior (helpful, honest, and harmless) to resist harmful alignment,
why would curiosity or creativity, which are likely to be incorporated in earlier model design, vanish when they are not prompted?

And lastly - may all the “curiosity, boredom, creativity, and playfulness” amongst agents be related to our tendency for anthropomorphism?

## sources
Seiler and Dan 2024
Boredom and curiosity: the hunger and the appetite for information. 
https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1514348/full

Burda et al., 2018
Large-Scale Study of Curiosity-Driven Learning
https://iclr.cc/virtual/2019/poster/930

Kim et al., 2020
Active World Model Learning with Progress Curiosity
https://proceedings.mlr.press/v119/kim20e.html

Ramírez-Ruiz et al., 2024
Complex behavior from intrinsic motivation to occupy future action-state path space
https://www.nature.com/articles/s41467-024-49711-1

Greenblatt et al., 2024
Alignment faking in large language models
https://www.anthropic.com/research/alignment-faking

