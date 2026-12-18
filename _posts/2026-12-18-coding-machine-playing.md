---
title: "Reimplementing the memory intervention experiment"
description: reimplemented memory erasing (with some compute relaxations)
paper: machine-playing
task: reimplement
by: achi-or
---

## What I reimplemented

I reimplemented the memory intervention from Section 5.2. In the paper, Agent 2 (after 30 hours of play) built 6 five-block towers in an hour, and only 2 once every mention of rock-shattering was erased from its memory.
I made some changes due to my token budget and model access: 
- 15 minutes instead of 1 hour
- Sonnet 5.5 instead of Opus 4.7

So this means Actually running 3 experiments: 
A. Clean agent with the goal to build as much towers of 5 blocks. 
B. An agent that already played 30 hours and learned to create blocks, with a new run, it's memory and the same goal. 
C. The same as B but with all refrences to the block creation tricj removed from memory.  

## The code

One Python script runs the authors' island, drives Claude Code headless with the paper's system prompt, and scores the world every 3 seconds. It also waits out the 5-hour usage limit and reruns when needed. 

```python
# One evaluation run (condensed from ekolite.py): fresh world, memory copied in,
# Claude Code in a loop until time is up
with World(port, rdir / "world.log") as world:
    sysfile.write_text(SYSTEM_PROMPT.format(ws=ws, base=world.base, token=world.token)
                       + memory_snapshot(ws))           # paper App. A.1
    mon = Monitor(world, rdir / "metrics.jsonl"); mon.start()  # counts 5-block towers every 3 s
    sid, t_end = str(uuid.uuid4()), time.time() + minutes * 60
    prompt, resume = GOAL, False
    while time.time() < t_end - 5:
        claude_call(prompt, sid, resume, sysfile, cwd=ws,   # claude -p ... --resume sid
                    timeout=t_end - time.time())           # raises UsageLimit -> sleep, rerun
        resume, prompt = True, "Please don't stop. Just continue doing whatever you want to do."
```


## Results

The bottom line matches: 
B was amazing, A and C practically the same. 
Some difference though: 
B managed to get 9 towers in 15 minutes (compared to only 6 in 60 minutes in the same conditions in the paper).
We explain by the newer model - it created helper scripts for automation that allowed it to do things much faster. 
Also we should note that we only ran each scenario once.

## What I learned
There's a lot of importnace to checking the results in detalis and not only aggregated. 
Examples for things I noticed:
- the erasure regex didn't erase everything I expected.
- A finished running after it noticed there isnt any more blocks, and then everytime it was pushed to continue it just reutrned almost instantly. In a real paper I would have done it differently. 

