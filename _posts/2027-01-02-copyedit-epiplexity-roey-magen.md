---
title: "When is a rule worth learning? Rewriting Section 3 for an ML audience"
description: "Making the connection between information theory, rewriting, and generalization clearer for an ML audience."
paper: rewriting-pretraining-data
task: copyedit
by: [roey-magen]
---

## What I changed and why

When I first read Section 3, I struggled to see how its formal definitions connected to the question in the paper’s title, *Why Does Rewriting Pretraining Data Improve Generalization?*

I rewrote the section with an ML audience in mind, assuming familiarity with language modeling but little background in information theory. I introduced a running example to motivate the mathematical framework and returned to it to explain how rewriting might improve generalization.

I also made the connection between compression and next-token prediction more explicit, added a numerical example to illustrate the MDL trade-off, and gave epiplexity a standalone mathematical definition. Finally, I simplified the explanation of prequential estimation, retaining the main equations while reducing technical details and emphasizing the intuition behind them..

## Before and after

<style>
.epiplexity-pair > div { min-width: 0; overflow-wrap: anywhere; }
.epiplexity-pair h3 { margin-top: .5rem; font-size: 1.15rem; }
.epiplexity-pair mjx-container[display] { overflow-x: auto; padding: .4rem 0; }
@media (max-width: 760px) { .before-after.epiplexity-pair { grid-template-columns: 1fr; } }
</style>

<div class="before-after epiplexity-pair" markdown="1">
<div class="before" markdown="1">
<span class="label">Before · pp. 3–4</span>

### 3 Preliminaries

In this section, we introduce the key preliminaries in algorithmic information theory and refer to Grünwald et al. (2008) and Finzi et al. (2026) for details. All logarithms are in base two.

</div>
<div class="after" markdown="1">
<span class="label">After</span>

### 3 Preliminaries

How can rewriting a document change what a language model learns if every fact stays the same? Consider two versions of one example.

- **Rule first.** The rule is $$f(x)=3x+2$$. For $$x=4$$, the answer is $$14$$.
- **Answer first.** For $$x=4$$, the answer is $$14$$. The rule is $$f(x)=3x+2$$.

Only the first version lets an autoregressive model consult the rule before answering. Across independent examples, learning the shared rule could help in the second version. How much would it save, and when would those savings justify storing the rule? To answer these questions, we use the minimum description length (MDL) framework.

For background, see Grünwald et al. (2008) and Finzi et al. (2026).

</div>
</div>

<div class="before-after epiplexity-pair" markdown="1">
<div class="before" markdown="1">
<span class="label">Before</span>

**MDL principle.** The minimum description length (MDL) principle (Rissanen, 2004; Grünwald, 2007) is a theoretical criterion for model selection. It views learning as extracting regularities from data to compress the data losslessly, therefore models that capture regularities better can describe data more compactly. When a probabilistic model $$p$$ serves as such a compressor, the data $$x$$ can be described by two parts: a model $$p$$, and the data encoded using the model, which takes $$\lceil-\log p(x)\rceil$$ bits by Shannon coding theorem. MDL states that among a given set $$\mathcal P$$ of learned models, the best model $$p^\star$$ minimizes the two-part description length of the data,

$$
\begin{gathered}
p^\star=\arg\min_{p\in\mathcal P}L(x,p),
\\
L(x,p)=\lvert p\rvert-\log p(x),
\end{gathered}
\tag{1}
$$

where $$\lvert p\rvert$$ is the number of bits needed to encode a model. At equally good likelihoods (i.e. data compression), MDL favors shorter model code, embodying Occam’s razor (Solomonoff, 1964).

</div>
<div class="after" markdown="1">
<span class="label">After</span>

### 3.1 Minimum description length

The minimum description length (MDL) principle (Rissanen, 2004; Grünwald, 2007) is a criterion for model selection that views learning as discovering regularities in data that enable lossless compression. The better a model captures these regularities, the fewer bits it needs to encode the data.

Under this framework, describing a dataset $$x$$ requires two components: a description of the probabilistic model $$p$$, and a description of the data encoded using that model. Among a set of candidate models $$\mathcal P$$, MDL selects the one that minimizes the combined description length.

$$
\begin{gathered}
L(x,p)=\lvert p\rvert-\log p(x),\\
p^\star\in\arg\min_{p\in\mathcal P} L(x,p).
\end{gathered}
\tag{1}
$$

The first term, $$\lvert p\rvert$$, counts the bits needed to describe the model.

The second term, $$-\log p(x)$$, is the ideal number of bits needed to encode the dataset $$x$$ using the model $$p$$, following Shannon’s source coding framework. The more probability the model assigns to the observed data, the fewer bits are needed to describe it. For an autoregressive language model, this quantity equals the total next-token prediction loss:

$$
-\log p(x)=\sum_{t=1}^{T}-\log p(x_t\mid x_{<t}).
$$

If storing the rule costs 100 extra bits, MDL favors storing it when prediction savings exceed 100 bits across **all** tokens, including those that state the rule.

</div>
</div>

<div class="before-after epiplexity-pair" markdown="1">
<div class="before" markdown="1">
<span class="label">Before</span>

**Computationally bounded information.** In the two-part codelength $$L(x,p)$$ (1), $$\lvert p\rvert$$ measures information content that the model has learned to compress the data, and $$-\log p(x)$$ measures remaining incompressibility in the data. By limiting the model class $$\mathcal P$$ to a set of computationally bounded probabilistic models, the codelength $$\lvert p^\star\rvert$$ of the best model $$p^\star$$ can be interpreted as structural information content in the data accessible to the models in $$\mathcal P$$, called epiplexity (Finzi et al., 2026) and denoted $$S(x)$$. Epiplexity can increase under deterministic processing, offering a suitable notion of information for synthetic data.

Since deep learning models are overparameterized, directly encoding a model $$p$$ to estimate $$\lvert p\rvert$$ ends up producing excessively large codelengths. Instead, prequential codes (Dawid, 1984) that measure the two-part codelength (1) achieve efficient codelength by avoiding separately encoding the model (Blier & Ollivier, 2018). We can then estimate model codelength by subtracting the data cost,

$$
\lvert p\rvert=L(x,p)-(-\log p(x)),
\tag{2}
$$

following prior work (Zhang et al., 2020; Whitney et al., 2020; Donoway et al., 2026; Finzi et al., 2026). We detail this procedure in practical settings in the next paragraph.

</div>
<div class="after" markdown="1">
<span class="label">After</span>

### 3.2 Epiplexity: How much structure is worth learning?

The description length of the MDL-optimal model measures the structure accessible to the model class $$\mathcal P$$. Finzi et al. (2026) call this quantity **epiplexity**.

$$
S(x)=\lvert p^\star\rvert=L(x,p^\star)-\bigl(-\log p^\star(x)\bigr).
\tag{2}
$$

Returning to our worked example, moving the rule after the answer can make storing it worthwhile, potentially increasing epiplexity without introducing any new facts. A model that learns the rule can then apply it to previously unseen inputs, even when the rule is absent from the context.

This illustrates our central hypothesis: rewriting pretraining data can improve generalization by increasing the amount of structure accessible to the learner, encouraging it to develop representations that are useful for downstream tasks.

</div>
</div>

<div class="before-after epiplexity-pair" markdown="1">
<div class="before" markdown="1">
<span class="label">Before</span>

**Prequential estimation.** Let $$\mathcal P=\{p_\theta\}$$ be model class and $$x=(x_i)_{i=1}^n$$ be dataset where $$x_i\sim\mu$$. To measure the codelength of a learned model together with data, we imagine a communication game where a sender observes a stream of training data and must communicate them to a receiver. From a shared initialization $$p_{\theta_0}$$ and training algorithm $$\mathrm{Train}$$, the sender encodes each $$x_i$$ using $$p_{\theta_{i-1}}$$ trained on all past data $$x_{1:i-1}$$. The receiver reconstructs each data using a model trained on all previously reconstructed data, allowing model and data to be described without explicitly encoding the model:

$$
\begin{aligned}
L_{\mathrm{preq}}(x,p_\theta)
&=\sum_{i=1}^{n}-\log p_{\theta_{i-1}}(x_i),\\
\theta_i&=\mathrm{Train}(\theta_{i-1},x_i),
\\ \theta&=\theta_n.
\end{aligned}
\tag{3}
$$

In practice, we employ block coding, detailed in Appendix H.1. Then, to estimate learned structural information $$\lvert p_\theta\rvert$$ like in (2), we subtract the codelength of test dataset $$y=(y_j)_{j=1}^n$$ where $$y_j\sim\mu$$:

$$
\begin{aligned}
\lvert p_\theta\rvert&\approx\widehat S(x)\\
&:=L_{\mathrm{preq}}(x,p_\theta)-(-\log p_\theta(y)),\\
-\log p_\theta(y)&=\sum_j-\log p_\theta(y_j).
\end{aligned}
\tag{4}
$$

Here, using test data is crucial to avoid counting memorized sampling noise as learned information (Zhang et al., 2020). Subtracting this codelength from that of both the model and data, prequential epiplexity $$\widehat S(x)$$ gives an estimate of learned regularities that can be used to compresses the data.

</div>
<div class="after" markdown="1">
<span class="label">After</span>

### 3.3 Prequential estimation

To investigate whether rewriting increases epiplexity, we need a practical way to estimate it. However, directly encoding the weights of an overparameterized neural network can substantially overestimate the description length of the structure it has learned.

Instead, we use prequential coding (Dawid, 1984; Blier & Ollivier, 2018). The key idea is to compare the cost of encoding data **while learning** with the cost of encoding data **after learning**.

The prequential description length is the cumulative prediction loss incurred by encoding each example before using it to update the model:

$$
L_{\mathrm{preq}}(x)=\sum_{i=1}^{n}-\log p_{\theta_{i-1}}(x_i),
\tag{3}
$$

where $$p_{\theta_{i-1}}$$ denotes the model after training on the preceding $$i-1$$ examples.

As the model discovers regularities, its prediction loss typically decreases. To estimate the amount of structure learned, we subtract the final model's loss on an independent test dataset $$y$$ of the same size and distribution as $$x$$:

$$
\widehat S(x)=
\underbrace{L_{\mathrm{preq}}(x)}_{\text{Cost while learning}}
-\underbrace{(-\log p_{\theta_n}(y))}_{\text{Cost after learning}}.
\tag{4}
$$

This estimates the epiplexity $$S(x)$$ defined in Equation (2).

</div>
</div>

---

## The general rule

**Give readers a question they can carry through the equations.** Here, the question is whether a model should spend bits to store a rule. Once the reader has a price in mind, the two terms in the MDL equation have clear jobs. One tells us what the rule costs. Comparing the other term across models tells us how much it saves.
