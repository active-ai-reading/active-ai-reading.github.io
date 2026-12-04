---
title: "Week 6 in one page: LLM-JEPA"
description: How LLM-JEPA works, what it might be learning, and a reproduction in which the regex gain disappears once the baseline learns to stop.
paper: llm-jepa
task: compile
by: [Reuvenspitz]
---

## Beyond next-token prediction

Can language models benefit from learning not only what to generate, but also how to represent information internally?

Inspired by computer vision, [LLM-JEPA](https://arxiv.org/abs/2509.14252) adds an embedding prediction loss to the standard next-token prediction objective. Given two views of related information, such as a natural-language description and its corresponding code, the model learns to predict the representation of one from the other.

A [literature review](https://active-ai-reading.github.io/posts/2026/literature-llm-jepa/) puts this idea in context, while a [short video](https://active-ai-reading.github.io/posts/2026/extras-jepa-llm/) and a [poster](https://active-ai-reading.github.io/posts/2026/llm-jepa-poster/) offer visual introductions.

The implementation is particularly appealing in its simplicity: the LLM itself serves as both encoder and predictor, with no additional computation at inference. A [rewrite of Section 3.1](https://active-ai-reading.github.io/posts/2026/week-6-copyedit-section-3-1/) clarifies the predictor's role, and a [visual SQL example](https://active-ai-reading.github.io/posts/2026/llm-jepa-three-minute-video/) follows one training example step by step.

## What does the model actually learn?

Predicting representations introduces a fundamental problem: mapping every input to the same vector would minimize the JEPA loss without learning anything meaningful. Two posts explain this problem of representation collapse and how different methods avoid it. [One starts from a toy example](https://active-ai-reading.github.io/posts/2026/teach-llm-jepa-1pxl/) and shows that switching to cosine distance does not help, and [the other also covers dimensional collapse](https://active-ai-reading.github.io/posts/2026/teach-llm-jepa-Representation_Collapse/), where embeddings shrink into a small subspace. Vision methods add negative examples, variance penalties or a slowly updated target encoder. LLM-JEPA relies instead on next-token prediction: the model must keep enough information to generate the right tokens. As both posts note, this does not guarantee that the particular embeddings compared by the JEPA loss stay informative.

The authors interpret their geometric findings as evidence of improved structure. As the [key points post](https://active-ai-reading.github.io/posts/2026/key-points-llm-jepa-adam-gabet/) summarizes, the singular values of the differences between text and code embeddings drop by orders of magnitude, and the text and code clusters line up in t-SNE. A [critique asking whether the gains come from better representations or from regularization](https://active-ai-reading.github.io/posts/2026/critique-llm-jepa-chenshani/) notes that collapse would shrink those differences as well, so these figures alone cannot tell the two apart. It suggests measuring embedding norms, effective rank and variance. A [paper highlighted in this week's scouting](https://active-ai-reading.github.io/posts/2026/trending-llm-jepa-zu30/) reports a related pattern in vision-language models: auxiliary alignment losses may improve performance by changing the model's shared weights rather than the representations it uses.

## Looking closer at the results

The paper's largest gains come from regular-expression generation, where a description and its regex are two clean views of the same thing. On tasks without such natural pairs, the gains shrink to about one point, as the key points post notes.

Figure 3 is the paper's argument that the JEPA term is needed: the next-token loss stays about the same, yet accuracy rises from 52% to 71%. A [critique of the experimental setup](https://active-ai-reading.github.io/posts/2026/critique-llm-jepa-7iiv/) points out that the figure does not state k or label its x-axis, and that for k > 0 the baseline is measured on a `[PRED]` token it never trained on. The same critique questions exact string matching for regular expressions that may be semantically equivalent. A [small-scale reproduction of Figure 3](https://active-ai-reading.github.io/posts/2026/reimplement-llm-jepa-figure-3/), using a small Transformer, finds that reducing the JEPA loss comes with a somewhat higher next-token loss in its setting.

The week's most consequential finding came from a [reproduction of the regular-expression experiment](https://active-ai-reading.github.io/posts/2026/reimplement-llm-jepa-eos/). With Llama-3.2-Instruct, the official training code pads with the end-of-turn token, and its data collator removes every padding token from the loss. As a result, real end-of-turn tokens are never trained either, and the baseline frequently generates the correct expression followed by unwanted tokens. With a separate padding token, the gap disappears:

| | Standard fine-tuning | LLM-JEPA |
|---|---:|---:|
| Original code | 53.9% | 72.6% |
| With the fix | 84.0% | 84.1% |

The same post confirms the critique's concern about exact string matching. Many of the baseline's "errors" are correct expressions that already end in `.*`, followed by another `.*`. Since `X.*.*` matches exactly the same lines as `X.*`, these answers are correct but scored as wrong. The post also runs the measurement suggested above. The JEPA vectors are almost identical for matching and unrelated text–code pairs (cosine 0.9997 vs. 0.9996), which is evidence of representation collapse.

These findings are limited to one model, one dataset, one predictor configuration and three seeds, although an independent GitHub reproduction cited in the post reports the same result over five seeds. Even so, they connect the theoretical concerns raised in the reading directly to an empirical result.

## What remains open?

Do the gains on the other datasets survive the same fix? Spider and GSM8K are also scored in ways that depend on where the output ends, and they have not been rerun. A second question comes from the same post. After plain fine-tuning, the probability of ending the answer at the right place drops from 0.72 to 0.52, while LLM-JEPA keeps it at 0.84. Why JEPA preserves stopping in this setting remains unclear.

Beyond this implementation, can representation prediction help models combine familiar concepts in new ways, or distinguish meaningful differences from superficial ones? The [proposed follow-up experiments](https://active-ai-reading.github.io/posts/2026/followups-llm-jepa-qkhy/) offer ways to investigate these questions.

The broader research direction remains interesting, even if the evidence for this particular implementation is less convincing than it initially appears.

## Further reading

- **Reframing the paper:** Four alternative abstracts emphasize different aspects of the contribution, its motivation and its limitations ([1](https://active-ai-reading.github.io/posts/2026/abstract-llm-jepa/), [2](https://active-ai-reading.github.io/posts/2026/abstract-llm-jepa-7vhf/), [3](https://active-ai-reading.github.io/posts/2026/abstract-llm-jepa-roey-magen/), [4](https://active-ai-reading.github.io/posts/2026/copyedit-llm-jepa-9ucd/)).
- **Implementation:** A [reimplementation of the custom attention mask](https://active-ai-reading.github.io/posts/2026/llm-jepa-custom-attention-mask/) checks that text and code are encoded without seeing each other.
- **Related research:** [JEPA across modalities](https://active-ai-reading.github.io/posts/2026/trending-llm-jepa-w6td/), [alternative latent-space objectives](https://active-ai-reading.github.io/posts/2026/trending-llm-jepa-zu30/), and [language-invariant embeddings and recurrent models](https://active-ai-reading.github.io/posts/2026/hidden-gems-llm-jepa-43bm-adam/).
- **Beyond this week's paper:** [Recent work on AI research agents, peer-review detection and context management](https://active-ai-reading.github.io/posts/2026/scouting-week6-NA/).
