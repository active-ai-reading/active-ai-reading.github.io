---
title: "Critique of Is this machine playing?"
description: Yes, but is it really playing?.
paper: machine-playing
task: critique
by: [ohad-agadi]
---

<!-- Keep the block for your task, delete the others. To cite, add the BibTeX to _bibliography/references.bib and use the cite tag (see the guide page). -->

<!-- CRITIQUE -->
## Summary of the claims
The paper investigates weather LLM-based agents can engage in "play"-like behaviour, and learn, without being assigned a specific reward function, target or score.
They then claim that agents are capable for independently generate unique and diverse activity. The authors also reference several human behavioural characteristics for play that the agent satisifed.

## Strengths
The research question is in my opinion interesting and intriguing. Ablations regarding memory intervention produced interesting results. 
Architecture was relatively simple, both in the aspect of coding agents used, and in the engineering itself (non-bloated costume engine, using some of roblox guts which 
is developed for similar settings).

## Weaknesses 
I am personally not convinced of the paper's claims. 
The setting of a video games with this set of basic-but-familiar instructions introduces bias. LLMs are trained on the internet, thus already contains knowledge about these types of sandbox video-games,
video-games in general, and costume game scripting. The paper does not (or can not) prove that the alleged "playful" behaviour is not simply this bias.

## How it could have been improved
My above claims regard a pre-introduced bias to popular coding agents. Removing this bias will strengthen the paper's claims. I however do not know how to achieve that.
Possibly a less sophisticated engine that does not know anything about video games. Alternatively a different setting that is less prone to this bias.   

## Verdict
Cool idea and solid execution, Albeit vague conclusion.

Would you accept it? Is the direction worth pursuing? Why?
This is an intersting direction that is worth pursuing IMO. Even in a preliminery, sub-optimal environment, results are already interesting and somewhat promising. 
Refining the methodology might be a worth folllow-up.
