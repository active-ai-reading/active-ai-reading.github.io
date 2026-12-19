---
title: "Critique of machine-playing"
description: Machine Playing overexagerates its conclusions and hides key details in the model's ability to have actual self-paly
paper: machine-playing
task: critique # critique | literature | followups | authors
by: shachar731945
---

<!-- Keep the block for your task, delete the others. To cite, add the BibTeX to _bibliography/references.bib and use the cite tag (see the guide page). -->

<!-- CRITIQUE -->
## Summary of the claims

The article puts an agent controlling a character in a world, allowing to control the character's movements, actions using CLI commands.
The agent is exposed to the world throguh a textual file describing each object, velocities, locations etc.
The agent "learns" by writing memories, skills and abilities in a memory file which the agent can write and read from (for its context).
The agent is initiated by nothing but a file explaining the agent's capabilities in the world without any direct or specific goal.

From here, the writers see that as agent exist in the world, they devise games and actions with self imposed rules that improve the agent's abilities (using the memory file it writes), meaning they create and play games without any actuasl specific goal.

## Strengths

The article runs multiple simulations to demonstrate the principle proposed; the conclusions therefore become more reliable and is not execused by an excidental success of "learning".

The article also shows metrics that show that agents which had more time playing succeeded in different tasks better than agents that didn't have have time "plyaing" before.

## Weaknesses

The biggest problem of the article is that it equates the agent's behaviour to a natural animal's behaviour in nature (including human).
This is not the case for several reasons and doing so undermines the conclusion the writers would like the readers to have:

First, the agent is explicitely directed to act in a curious and explorative manner in its `SOUL.md` file:
"These experiments include a SOUL.md workspace file describing Eko as curious, easily bored, and interested in exploring and learning"

There is no need for the agent to act in such manner and it is a programmed behaviour by the users.
This shows the behaviour of the agent is not "natural" in nature and a further experiment that doesn't have this clause is necessary.

Second, the model doesn't act as clean-slate actor in the world without any prior knowledge that learns from zero.
The model is a *VERY* large LLM that was trained on the entirety of human knowledge.

This makes an agent based on those LLMs act in a manner that is related to the knowledge that it already knows.
This is expressed in the games the agent chooses to play (basketball, bowling), the spelling of its own name, the understanding of velocity and coordinate positions etc.

Implying (as the writers did) that the agent "learned by playing" is an overreach at the least.
The model has internal knowledge of how such a world would work, it is only figuring out small quircks like physics changes from the real world.

Saying that the model is learning is not quite true, the model is trained on games, and so it is of course clear that it would play games possible to it.

In summary, the citation of many writers and articles that studied ethology of animals in order to compare is a false equivalence.
The starting point of their articles is much different than those of the agents.

## How it could have been improved

The writers should have less implied the connection to natural animals and creatures of nature.
Either the writers should have addressed the different starting point of animal-ethology vs "agent-ethology" or should have implied and state different conclusions.

For example, the writers did address in a short manner (in section 5.5) that
"A large and fast-
growing body of research addresses this by having LLM agents learn not through weight updates but through
in-context learning and the construction of external artifacts: libraries of reusable skills"

If the writers find good enough relation between the two, they should focused on this connection and how this article supports this general body of work

## Verdict

Would you accept it? Is the direction worth pursuing? Why?

Depends on the standard of article-acception I may have accepted it as showing an initial single proof of concept that opens the door to more body of work.
The small amount of agents don't show trends in their behaviour, convergence of their learning and such.

At most it shows something that is very obvious to the reader who knows and uses agents, I dont think there is an innovation or a big leap here in any way.
An article that uses agents to write code in a language which the agent has never known before will do the same work even though this is a known proven ability of agnets.

I think such direction is worth pursuing only if we change the starting position to that of animals in nature such that;
They don't have any culture or prior knowledge beforehand, they are not programmed to be curious (maybe curiosity will be emrged naturally from the need to survive) and such.
