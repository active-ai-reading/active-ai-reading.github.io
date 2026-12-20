---
title: "Is this paper too long for no reason?"
description: A critique about 'Is this machine playing?'. 
paper: machine-playing
task: critique
by: [shniki]
---

## Summary of the claims
The paper took 13 (+10 barely mentioned) coding agents and placed on a sandbox they invented - a make believe world with common physics properties. The agents started running with no prompt or purpose but being curious and documenting (actions, concepts, results etc.).

The main claim of the paper is that the agents started 'playing', as philosophies define it, and experimenting out of curiosity. These led up to discovering unknown facts about the world (planted intentionally and even unintentionally), which later resulted higher performance doing tasks than 0-hours agents.

## The research itself - Strength
This paper was super interesting to read. It investigated agents as philosophies investigate human. And discovered human-like traits in these type of machines. Which means playing isn't necessary wasting time, but allows bigger discoveries. Similarly to how Newton discovered gravity, by playing with an apple.

As currently we expect LLMs to do critical thinking by feeding it what critical thinking should look like and some facts. I personally liked the childhood analogy. It made me think, what if we could simulate LLMs "evolution" by letting it nourish in some sandbox world. Thus achieve bigger discoveries by reinventing.

## Visualization - Strength
As the paper focuses on how coding agents handle in some made up world (without any task). It had some great visualizations. By visualizing the agents and their actions, including their thoughts and timeline, one can simply understand where this paper is going through without even reading the actual text.

Furthermore visualizing the files inputted into the agents, led to a better understanding of the format. Every visual felt like its own experiment with long and detailed text about what's presented/tested.

I also really liked figure 6 which unfortunately was dropped from the main paper and shoved into the appendix.

## Writing for the sake of writing - Weakness
As the paper main strength was that the visualization was so good I didn't have to actually read some parts of the paper. It results some obvious issues about unnecessarily text such as in sections 3 and 4.3. Some of which could simply be reduced to simple images of the agent doing some action and succeeding/failing. It missed visualization where it really counted.

## What about the control group and the non Claude agents - Weakness
The paper did mention the control group of 0 hours agents, and it did mention the 30 hours Claude agents outperformed them, but what happened to the other agents? We did they divide to completely drop the OpenAI agents? They vaguely showed in a graph that the Claude agents has better “imagination” and did much much more experiments than the others. But is that a reason to completely omit the experiment done on the other agents? 

Furthermore, they did not show the performance of the 0 hours agents. They were given one hour to finish the task, which is plenty more time than it needed to finish stacking 10 blocks. Did they start experimenting as well due to the extra time? Did they reach conclusions faster due to actively trying to look for some?

## Assumptions without reasons - Weakness
The paper had some assumptions it used without reasoning when constructing the model. This had me questioning what would have happened if the timeout duration under 30 seconds? Why did they had to define curious yet still be so brutal with the stop? Why did resetting the agent session every wall-clock hour help? What would have happen to some of the other not-much-active agents if they were told there exist somethings they don't know yet about this world?

## How it could have been improved
I would have mentioned (at least shortly) all experiments and reasoning for actions, and reduced some of of the text to visuals.

## Verdict
The concept of the paper left me super intrigued. Thus although I wished some further information about the experiments was mentioned, it only made me wonder what else can I (or other people) test on this model. Which counts as a success for the writers.
