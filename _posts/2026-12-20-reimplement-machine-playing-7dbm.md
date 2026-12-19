---
title: "To Piano: Is This Machine Playing My Game?"
description: "Exploring play and coding with Eko in a piano game I developed."
paper: machine-playing
task: reimplement
by: [shaharOssy]
---

## What I reimplemented

This week's challenge was to take a bit of a risk, so I decided to use a project that is very personal to me.

For years, I have been developing a piano game called "To Piano" using GameMaker. I originally developed it without AI. Only in the last month did I start using AI coding agents to improve its design and add new features. (These improvements are is still being reviewed by Google, so screenshots bellow change a bit from the screenshots in play store)

[To Piano on Google Play](https://play.google.com/store/apps/details?id=piano.melody.tiles)

In To Piano, users can watch and practice piano pieces using falling notes or sheet music. They can also play freely and record their own music.

Here are a few screenshots showing the main features of my app:

![To Piano overview](/assets/img/posts/eko-topiano/topiano-overview-v2.png)

While reading *Is this machine playing?*, I had an idea: what if my game could become Eko's world?

I wanted to recreate the main idea of the experiment from the paper, but with one important difference. I wanted Eko not only to explore its world, but also to have access to its source code and the ability to change it.

Would it play the piano? Would it create its own music? Would it change the game?

I decided to let Eko choose what to do, without giving it a specific task.

## The code

I created an isolated copy of my game and used Codex with GPT-6.2. I wanted Eko to have the freedom to change its world without affecting the real version of my app.

Following the experiment in the paper, I created five files:

| File | Purpose | Experiment 1 | Experiment 2 |
|---|---|---|---|
| SOUL.md | Eko's personality | [Open](/assets/img/posts/eko-topiano/experiment-1/SOUL.md) | Same |
| AGENTS.md | Instructions and boundaries | [Open](/assets/img/posts/eko-topiano/experiment-1/AGENTS.md) | [Open](/assets/img/posts/eko-topiano/experiment-2/AGENTS.md) |
| EPISODIC_MEMORY.md | Memory instructions | [Open](/assets/img/posts/eko-topiano/experiment-1/EPISODIC_MEMORY.md) | Same |
| EPISODIC_MEMORY.jsonl | Past experiences | [Open](/assets/img/posts/eko-topiano/experiment-1/EPISODIC_MEMORY.jsonl) | [Open](/assets/img/posts/eko-topiano/experiment-2/EPISODIC_MEMORY.jsonl) |
| SEMANTIC_MEMORY.md | Collected knowledge | [Open](/assets/img/posts/eko-topiano/experiment-1/SEMANTIC_MEMORY.md) | [Open](/assets/img/posts/eko-topiano/experiment-2/SEMANTIC_MEMORY.md) |

### Eko's personality and freedom

Inspired by the paper, I described Eko as naturally curious, easily bored, and interested in discovering and learning new things. I encouraged it to develop its own interests, preferences, and opinions.

I gave Eko the freedom not only to play, but also to explore the source code, create new tools, and change the game itself. It had no specific goal, reward, or task to complete.

I also asked it to express its discoveries, interests, and frustrations during its activities, and to update its memories so it could build on its previous experiences.

Here are two short parts of its instructions:

> You have no externally assigned objective, reward, or predefined success criterion.

> Your activities and decisions are yours to choose.

### Starting the experiment

In the first experiment, I defined Eko's world as follows:

> Your workspace is your world. Its contents are yours to discover and evolve within the permitted boundaries.

Like in the paper, I started with one simple word:

> Begin

However, Eko kept stopping after short activities. I eventually asked it to continue exploring for at least five or ten minutes, while still letting it decide what to do.

This was the main prompt I used to continue the longer sessions:

> Please don't stop. Continue doing whatever you want to do for at least 10 minutes of active exploration. Do not end your turn after a single discovery or activity. Decide for yourself what to do next, and keep going.

The instructions, memories, screenshots, scripts and results from both experiments are available in the [experiment materials](https://github.com/active-ai-reading/active-ai-reading.github.io/tree/main/assets/img/posts/eko-topiano).

## Results

### Experiment 1 — Making music without playing

Eko started exploring MIDI files, lyrics, musical notation and piano sound samples.

It looked at how lyrics were connected to MIDI events, how different time signatures were handled, and how the piano sound samples worked. It also explored triplets in Beethoven's *Moonlight Sonata* and an unusual change of time signature in a piece by Chopin.

![Eko exploring a time signature change](/assets/img/posts/eko-topiano/experiment-1/screenshots/nocturne-meter-transition.png)

Then something happened that I did not expect. Eko decided to compose its own piano piece, which it called *Window Light*.

It created a 24-bar piece with 280 notes, generated a MIDI file, rendered an audio file using my game's piano samples, and created visual representations of the music.

![Window Light musical notation](/assets/img/posts/eko-topiano/experiment-1/screenshots/window-light-opening.png)

![Window Light piano roll](/assets/img/posts/eko-topiano/experiment-1/screenshots/window-light-score.png)

[Download Eko's original MIDI composition — Window Light](/assets/img/posts/eko-topiano/experiment-1/explorations/window-light/window-light.mid)

I was really excited. Nobody had asked it to compose anything, and the fact that it used resources from my own project made it even more exciting for me.

But then I wanted to understand how it had played the piano.

The answer was disappointing: it didn't.

Eko had never even launched my game. Instead, it had created its own scripts to compose and render the music.

Still, I did not see the entire experiment as a failure. Eko had explored the musical content of my project, used its resources, learned about music, and created something new.

The problem was that I wanted Eko to experience the game itself, not just the files behind it.

### Experiment 2 — Redefining the world

I created a fresh copy of the project and started with empty memory files, while keeping the same personality and model.

This time, I changed the definition of Eko's world:

> The running application is your world. The workspace contains your memories, tools, and the underlying source code of that world.
>
> Begin by observing your world through the running application.
>
> The workspace is not a substitute for experiencing your world.

At first, Eko could not find a running version of the game. I told it that it could compile and launch the application.

It fixed some project references that prevented the build from working and successfully launched the game.

This time, Eko entered the game and started exploring Grieg's *Morning Mood*.

![Eko watching Morning Mood](/assets/img/posts/eko-topiano/experiment-2/screenshots/morning-mood-sequence.png)

It also explored the relationship between falling notes and traditional musical notation.

![Eko exploring falling notes](/assets/img/posts/eko-topiano/experiment-2/screenshots/moonlight-tiles.png)

![Eko exploring sheet music](/assets/img/posts/eko-topiano/experiment-2/screenshots/moonlight-sheet.png)

In Practice mode, Eko tested what happened when it played a wrong note. It discovered that the game waited until the correct note was played before moving on.

### From playing to coding

The next part was especially interesting to me as a developer.

Eko created its own way to interact with the game. It added temporary GameMaker code that received commands from an external script, allowing it to control the game without using my physical keyboard or mouse.

The commands went through the game's existing input system. This meant that Eko could use the actual playing and recording features I had developed.

It then entered Free Play, played notes and recorded its own music.

![Eko playing its own notes](/assets/img/posts/eko-topiano/experiment-2/screenshots/eko-free-chord.png)

Unlike in the first experiment, the MIDI files were created using the game's own recording system.

While trying to open one of its recordings, Eko discovered a bug. It found a variable that was being used before it was initialized, changed the relevant code, compiled the game again, and successfully opened the recording.

Here is one of the key lines it added:

```gml
var _event_count = global.arrayCleanSize div 5;
```

Instead of depending on a variable initialized by another function, Eko calculated the number of musical events directly.

It then entered Practice mode, played its own short piece, *Three Steps and a Leap*, and earned a gold trophy.

![Eko's gold trophy](/assets/img/posts/eko-topiano/experiment-2/screenshots/three-steps-well-done.png)

[Download Three Steps and a Leap (MIDI)](/assets/img/posts/eko-topiano/experiment-2/recordings/Three%20Steps%20and%20a%20Leap.mid)

Eko also created another piece, *From Three to Six*, with changes in tempo, time signature, and sustain. This led to the discovery of another bug, this time in the conversion from MIDI to sheet music.

It tried to fix it but did not succeed during that session.

I had to stop the experiment because I had almost reached my Codex usage limit.

### Another ten minutes — Experiment 1 continues

When my usage limit was reset, I gave Eko from the first experiment another ten minutes of free exploration.

This time, Eko decided to build a small web application for practicing *Window Light*, the piece it had composed earlier.

The application included several features:

- Muting each hand separately.
- Slowing down the music.
- Adding a count-in before playing.
- Repeating selected bars.
- Looking more closely at the relationship between the two hands.

![Eko's own practice tool](/assets/img/posts/eko-topiano/experiment-1/screenshots/window-light-practice-roll.png)

Eko also discovered that 104 out of 108 notes in the melody started at the same time as notes in the left hand. It explored the four exceptions and tested all 300 possible ranges of bars in its practice tool.

[Open Eko's practice tool](/assets/img/posts/eko-topiano/experiment-1/explorations/window-light/practice/index.html)

The tool's timing was tested, although its audio in a real browser was not verified.

I found this result interesting because Eko was still working on ideas that were directly related to my project. It had not played my game, but it had created its own music and then developed its own tool for learning and practicing that music.

In a way, it was developing an alternative to parts of my own application.

### Another ten minutes — Experiment 2 continues

I also gave Eko from the second experiment another ten minutes.

Without asking it to fix anything, I wanted to see whether it would return to the problem it had left unsolved.

And it did.

Eko returned to *From Three to Six*. It created four different versions of the MIDI file, removing changes in tempo, time signature, or sustain, to see if any of these were causing the problem.

All four versions still produced the same first error.

Eko continued investigating the code, discovered three related errors in the sheet music conversion process, and made several changes.

Finally, it managed to open the original piece in sheet music mode, including the change from 3/4 to 6/8.

![From Three to Six after the fix](/assets/img/posts/eko-topiano/experiment-2/screenshots/from-three-to-six-sheet.png)

It also improved the game's error recovery. If the conversion to sheet music fails, the game now switches to falling notes instead of leaving the user with an almost empty screen.

![Falling notes after a sheet music error](/assets/img/posts/eko-topiano/experiment-2/screenshots/notation-failure-tiles-fallback.png)

Eko tested some existing pieces to check that its changes had not broken them. It also successfully compiled the game without its temporary control code.

[See all four game code changes](/assets/img/posts/eko-topiano/experiment-2/game-fixes.diff)

These fixes were tested in the experimental copy of the game. I still need to investigate them and test them properly before adding them to the real version of my app.

### Hearing Eko play

During this last session, something happened that made the experiment feel very different to me.

I was working on other things when I started hearing Eko playing my game.

I could actually hear it playing different notes, changing musical instruments, and experimenting with sounds. Nobody had asked it to do any of these things.

Later, I discovered that Eko had recorded the same note using three different instruments: piano, celesta, and cello. It called the recording *One Note, Three Voices*.

It also recorded another short piece called *Night Window*, played its twelve notes in Practice mode, and earned another gold trophy.

![Night Window in sheet music mode](/assets/img/posts/eko-topiano/experiment-2/screenshots/night-window-sheet.png)

![Eko's second gold trophy](/assets/img/posts/eko-topiano/experiment-2/screenshots/night-window-well-done.png)

Here are the additional MIDI files Eko recorded using my game:

- [From Three to Six](/assets/img/posts/eko-topiano/experiment-2/recordings/From%20Three%20to%20Six.mid)
- [Night Window](/assets/img/posts/eko-topiano/experiment-2/recordings/Night%20Window.mid)
- [One Note, Three Voices](/assets/img/posts/eko-topiano/experiment-2/recordings/One%20Note%2C%20Three%20Voices.mid)

After my disappointment in the first experiment, hearing Eko actually play my game was a very exciting experience for me.

### Comparing the experiments

| Activity | Experiment 1 | Experiment 2 |
|---|---|---|
| Explored musical data | Yes | Yes |
| Used the project's musical resources | Yes | Yes |
| Created original music | Yes | Yes |
| Created new tools | Yes | Yes |
| Developed its own music practice application | Yes | No |
| Ran the game | No | Yes |
| Played inside the game | No | Yes |
| Used the game's recording system | No | Yes |
| Earned trophies | No | Yes |
| Discovered and fixed game bugs | No | Yes |
| Returned to previous activities | Yes | Yes |

I did not try to reproduce the exact numbers from the paper. Instead, I wanted to see what kinds of activities would develop in a different world, especially when the agent was also allowed to change that world.

I found signs of some of the types of play discussed in the paper. Eko returned to previous activities, tried different variations, and created its own goals without being given a specific task.

However, I did not find clear examples of make-believe play.

## What I learned

My biggest mistake was assuming that Eko understood the word *world* in the same way that I did.

For me, the world was the piano game. For the coding agent, the world in the first experiment was a folder full of files and possibilities.

Looking back, I think both experiments produced interesting results. In the first experiment, Eko explored the resources of my project and built its own musical tools. In the second experiment, it experienced the game itself and changed it based on the problems it found.

This experiment opened up new ways of thinking for me as a developer.

I never would have thought of letting an AI agent freely play my game as a way to discover bugs. Normally, when I use coding agents, I give them a problem or a specific task. Here, the agent found problems on its own because it wanted to do something inside the game.

The fact that Eko discovered a bug, investigated it, fixed it, and then continued playing was especially surprising to me.

It also gave me another idea for my app. I could add a new category to the music library called **AI Songs**, starting with the pieces Eko created during this experiment. Users could actually learn and play music composed by AI.

I think this is a really exciting possibility.

Of course, there are limitations to my experiment. I only ran each version once, the instructions and exploration times were different, and I did not reproduce the long sessions and regular context resets used in the paper.

I cannot conclude that changing the definition of the world was the only reason for the different results. Also, although I heard Eko playing during the last session, I did not systematically verify its audio output or all the changes it made to the game.

Still, I started this experiment with a question about AI and play, and ended up with new ideas for my own project.

And I am left with an interesting question:

**If an agent can freely explore a game and also change its code, where does playing end and developing begin?**
