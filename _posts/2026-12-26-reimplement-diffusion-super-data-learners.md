---
title: "Reimplementing the masking process: how much new signal does each epoch give a diffusion LM?"
description: "I reimplemented the corruption process of masked diffusion and counted, epoch by epoch, how many prediction problems are new for diffusion and for AR. No training needed, and it runs in 20 seconds."
paper: diffusion-super-data-learners
role: coding
task: reimplement
by: [Tomeratia]
---

## What I reimplemented

The paper gives three reasons why diffusion LMs keep improving on repeated data while AR models overfit (Section 1). The third is **built-in Monte Carlo augmentation**: "the diffusion objective explicitly averages over corruption patterns, turning each sequence into many informative variants." Section 3.4 states the count: a sequence of length $$L$$ has $$2^L$$ masked versions, while an AR model only ever sees its $$L$$ prefixes. The paper also adds a caveat: "not every corruption yields distinct signal."

Training the models to reproduce the crossover itself takes GPU hours. Instead, I reimplemented the **corruption process** from Section 2.2 (draw $$t \sim U(0,1)$$, then mask each token independently with probability $$t$$), and measured the augmentation claim directly, *without training anything*:

> Over many epochs on the same data, how many of the prediction problems each model trains on are actually **new**?

## What counts as a "prediction problem"

$$2^L$$ is technically true but not very informative. With $$L = 128$$, almost every random mask is new, so "new mask" means almost nothing. What a model really learns from is: *at this position, given what I can see around it, predict this token*. So I defined a prediction problem as **(local context, target)**:

- **AR:** the $$2K$$ characters to the left of position $$i$$, and $$x_i$$.
- **Diffusion:** the $$K$$ characters on each side of a *masked* position $$i$$, where some neighbors may also be masked, and $$x_i$$.

Both get the same number of context slots ($$2K$$). The local window is what makes "the same problem" meaningful. It is also roughly where a small model gets most of its information.

## The code

```python
def dlm_problems(x, K, V, rng):
    """(x_t[i-K..i+K] without i, x_i) for every masked position i, with a fresh mask."""
    t = rng.random((x.shape[0], 1))                 # one noise level per sequence (Sec. 2.2)
    masked = rng.random(x.shape) < t                # mask each token independently with prob. t
    xt = np.where(masked, MASK, x)
    ...                                             # take the window around each position
    return keys[masked.reshape(-1)]                 # only masked positions are trained on
```

Every epoch draws a new mask for every sequence. I keep a set of all problems seen so far and measure what fraction of this epoch's problems is new. For AR, the problems are identical every epoch, so the new fraction drops to 0 after epoch 1.

Full code: [augmentation.py](/assets/code/diffusion_super_data_learners/augmentation.py), with raw numbers in [results.json](/assets/code/diffusion_super_data_learners/results.json). It needs only NumPy and Matplotlib and runs in about 20 seconds on a laptop CPU.

**Data:** 1,000 sequences of 128 characters (128,000 characters) from *Pride and Prejudice*, repeated for 64 epochs, with windows $$K = 2, 3, 4$$.

## Results

<img src="/assets/img/posts/reimplement-diffusion-super-data-learners/augmentation.png" alt="Left: percentage of each epoch's prediction problems never seen before, for AR (drops to 0 after epoch 1) and for diffusion with three window sizes (declining slowly). Right: number of distinct prediction problems seen so far, relative to AR's total." loading="lazy" style="display: block; width: 100%; max-width: 100%; height: auto;">

| Window | AR: distinct problems (all in epoch 1) | Diffusion: new in epoch 2 | epoch 8 | epoch 64 | Diffusion: distinct after 64 epochs |
| --- | ---: | ---: | ---: | ---: | ---: |
| ±2 | 36,613 | 23% | 8% | 1% | 161,446 (4.4× AR) |
| ±3 | 72,526 | 48% | 32% | 12% | 826,643 (11.4× AR) |
| ±4 | 97,249 | 63% | 50% | 33% | 1,696,543 (17.4× AR) |

What I take from this:

1. **The augmentation is real.** After the first epoch, AR gets **nothing new**: every later epoch is an exact repeat. Diffusion keeps meeting problems it has never trained on. With a ±4 window, a third of epoch 64 is still new.
2. **But "not every corruption yields distinct signal", and you can see how much.** The new fraction falls steadily. With a small window (±2), diffusion runs out of new problems almost as fast as AR, at 1% new by epoch 64. The $$2^L$$ count hugely overstates the useful variety, because most masks look the same up close.
3. **Diffusion starts behind.** In epoch 1 diffusion sees only about half as many distinct problems as AR (20,492 vs 36,613 for ±2), because only the masked positions are trained on, and that is about half of them on average. It passes AR in the third epoch (1.2× AR's total by then, for every window). This matches the paper's picture that AR learns faster at first and diffusion wins only after many repetitions (Figure 1).
4. **Wider context means more variety.** The bigger the context a model actually uses, the longer the augmentation keeps paying off. That fits the paper's finding that **larger** models reach the crossover earlier (Section 3.4): a model that can use more context gets more out of each new mask.

## What this does and does not show

This is a count, not a trained model. It shows that the **supply** of new training signal is much larger for diffusion and lasts longer, which is one of the paper's three explanations. It does not show that a model can actually *use* that signal, or how much of the crossover comes from this factor rather than any-order modeling or extra compute. The paper itself says input noise added to AR helps but "cannot close the gap" (Figures 5 and 6), so augmentation is not the whole story.

## What I learned

- **Pick a measurable version of a claim.** "$$2^L$$ variants" sounds dramatic but is not testable as it stands. Defining *what the model learns from* (a local prediction problem) turned it into something I could count.
- **A cheap measurement can still test a paper's explanation.** I first tried to reproduce the crossover itself by training two small models. That needs a GPU for hours, which is not realistic for a one-week task on a laptop. Counting the training signal took 20 seconds and still checks one of the paper's central arguments.
