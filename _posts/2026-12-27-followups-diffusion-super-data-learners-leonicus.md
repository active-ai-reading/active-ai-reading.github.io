---
title: "Stacking the fixes, then routing by topic: two follow-ups on diffusion data learners"
description: "Measuring how much of the diffusion advantage AR recovers when noise and data augmentation are combined, and testing whether problems should be routed by how much training data their topic had."
paper: diffusion-super-data-learners
role: research
task: followups
by: [leonicus]
---

## Follow-ups worth doing

[*Diffusion Language Models are Super Data Learners*](https://arxiv.org/abs/2511.03276) shows that when data is repeated many times, a masked diffusion model eventually overtakes an autoregressive (AR) model of the same size. It also tries to help the AR model, with random input masking (Figure 5) or dropout (Figure 6). Each helps, but neither closes the gap.

However, the two fixes are tried one at a time, at a single setting of 1B parameters, 1B unique tokens and 96 epochs. That leaves two questions. How far can AR get when the fixes are combined? And since the winner depends on how much data there is, can we choose between AR and diffusion problem by problem?

## 1. How much of the gap can combined fixes close?

**The question.** Do noise and data augmentation add up, overlap, or reinforce each other?

The answer changes how we read the paper. If two fixes each recover 30% of the gap and together recover 60%, stacking more of them is promising. If together they still recover about 30%, they are probably doing the same job, and something else separates the two models.

**The factors.** Each one is either off or on.

| Factor | What the AR model gets | What it tests |
| --- | --- | --- |
| Input masking | Some input tokens hidden, with a new mask every epoch. The targets stay clean. | Noise in the data |
| Dropout | Random activations zeroed | Noise in the model |
| Rewriting | Some repeats replaced by paraphrases of the same document | Variety in wording |
| Order augmentation | Some repeats presented right to left, marked with a direction token | A cheap taste of any-order modeling |

A short one-factor sweep picks the "on" level of each factor before the main experiment. For masking, it should include rates below 10%, which is the lowest and best rate the paper reports.

**The experiment.**

1. **Check that the gap exists at small scale.** Train about 100M-parameter AR and diffusion models on 100M unique tokens for 96 epochs. If diffusion doesn't pull ahead, increase the epochs or the scale before going on.
2. **Run all 16 combinations**, with three seeds each. That is 48 AR runs, or about 460B training tokens in total, roughly the cost of five of the paper's 96B-token runs (in tokens, at a much smaller model size).
3. **Give diffusion the same help** where it applies (dropout and rewriting). Otherwise we'd be comparing a tuned AR model with an untuned diffusion model.
4. **Confirm the best combination** at 1B parameters, next to plain AR and diffusion.

**What to measure.** The main number is the share of the gap that a combination closes:

$$
\text{gap closed} = \frac{\text{AR with fixes} - \text{plain AR}}{\text{plain diffusion} - \text{plain AR}}
$$

A value of 0 means no help, and 1 means AR has caught up. Report it next to the gap against diffusion with the same help, and for each pair of factors report the *interaction*: how much the pair gains beyond the sum of its two separate gains.

One number at the end of training would hide too much, so I'd also report:

- **The best checkpoint and the last one.** A fix may raise AR's peak, or only delay its decline.
- **The crossover point.** A fix that leaves the final gap but pushes the crossover much later still matters to anyone with a limited budget.
- **Seed spread.** [Ayelet Seeman's critique]({% post_url 2026-12-26-critique-diffusion-super-data-learners-ilak %}) points out that the AR baselines in Figures 5 and 6 differ although their stated settings match. All combinations here should share one baseline, with error bars.


## 2. Can we route each problem by how much data its topic had?

**The question.** If some topics are plentiful in training and others are scarce, should questions on scarce topics go to a diffusion model and the rest to an AR model?

Figure 1 suggests so: with less unique data, diffusion overtakes AR, and with more, AR stays ahead for the whole training budget. But each of those runs changes the size of the *entire* corpus. A real corpus is uneven, with plenty of text on some topics and little on others. A model might learn a scarce topic partly from what it picks up on the plentiful ones, so the paper's result may not carry over to topics inside one corpus.

**The setup.** Pick six topics in advance, say medicine, law, sport, cooking, history and programming. Build one mixed corpus in which three topics are plentiful and three are scarce, with about nine times less unique text each. Train one AR model and one diffusion model on this same corpus, repeating every document equally often.

The router is then a lookup table, fixed before any results come in:

| The problem's topic had | It goes to |
| --- | --- |
| Plenty of training data | The AR model |
| Little training data | The diffusion model |

**The experiment.**

1. **Label and split.** Assign every training document a topic with a classifier, and hold out documents and questions for testing.
2. **Swap the roles.** Build a second corpus where the scarce topics become plentiful and the reverse. Without the swap, we couldn't tell "little data" from "a topic that happens to be hard".
3. **Train both models on both corpora**, with three seeds each. At about 100M parameters, with 45M unique tokens per plentiful topic, 5M per scarce topic and 64 epochs, that is 12 runs and about 115B training tokens.
4. **Test each topic separately** with multiple-choice questions built the same way for all six topics. Check first that both models score clearly above chance.

**What to compare.**

| Strategy | Who answers |
| --- | --- |
| Always AR | The AR model, for every topic |
| Always diffusion | The diffusion model, for every topic |
| Route by data amount | The table above |
| Random routing | Either model, in the same proportion as the router |
| Best per topic | Whichever model does better on a validation set, as an upper bound |

Each topic counts equally in the average, and scarce and plentiful topics are also reported separately. All strategies are scored from the same 12 runs.

**How to read it.**

- Routing beats both single models and comes close to "best per topic": the amount of data is enough to choose a model. Next, vary the amount in more steps to find where the choice should flip.
- Diffusion wins on scarce and plentiful topics alike: repetition matters more than a topic's share of the corpus, and there is nothing to route.
- AR wins on the scarce topics too: they are probably borrowing from the rest of the corpus, so the paper's whole-corpus result doesn't apply topic by topic.
- "Best per topic" beats routing by data amount: routing helps, but something besides quantity decides the winner.

**The cost.** Routing means training and serving two models. It has to beat "always diffusion" in accuracy, or match it while sending fewer problems to the slower model.

## Which one first?

**The first.** It produces the strongest AR recipe we know how to build, and the routing experiment should use that recipe for its AR model. Otherwise, a win for diffusion on scarce topics might only show that plain AR was an easy opponent.
