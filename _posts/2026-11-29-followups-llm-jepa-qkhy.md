---
title: "Follow-ups of LLM-JEPA"
description: Two experiments to explore whether LLM-JEPA helps models develop better understanding rather than simply improving accuracy.
paper: llm-jepa
role: research
task: followups
by: [shaharOssy]
---

## Follow-ups worth doing

The paper shows that adding JEPA to regular LLM training improves performance. However, getting more correct answers does not necessarily mean better understanding.

As a mathematics teacher, I find this difference interesting. I would like to suggest two follow-up experiments to explore it.

### 1. Can the model combine familiar ideas in new ways?

Imagine a student who knows how to calculate the area and perimeter of a rectangle. Now we ask the student to calculate the area when given only the perimeter and the length of one side.

The student does not need to learn a new rule, but needs to combine two familiar rules independently. This ability is called compositional generalization.

This mathematical example is just an analogy for the experiment I propose.

In the paper, the authors train models to translate descriptions of text patterns into regular expressions (code). I suggest using the same type of task, but changing how the training and test examples are selected.

During training, the models could learn rules such as:

- A string that starts with a digit.
- A string that ends with a letter.
- A string that contains at least three characters.

During testing, the models would need to combine these rules in ways they had not seen during training.

To avoid the influence of previous training, we could train two small models from scratch: one with regular training and one with LLM-JEPA.

If the advantage of JEPA is greater on new combinations than on familiar ones, it would provide stronger evidence that JEPA helps models develop more general and useful representations of knowledge.

### 2. Can the model ignore unimportant differences without losing important ones?

Consider three sentences:

A. The dog chased the cat.

B. The cat was chased by the dog.

C. The cat chased the dog.

Sentences A and B are written differently but have the same meaning. Sentences A and C contain exactly the same words but have different meanings.

In one of their experiments, the authors used paraphrases (different ways of expressing the same meaning) during training.

I suggest extending this experiment by testing the models on groups of three sentences like these.

Would the internal representation of A be more similar to B than to C? Would this happen more often in the model trained with JEPA?

We could also ask the models who chased whom and compare their answers, rather than looking only at their internal representations.

I think this experiment is worth doing because making representations more similar might also cause the model to lose important information.

A good abstraction should help the model ignore differences that do not matter, without ignoring differences that do.

### Conclusion

Rather than simply measuring accuracy, these experiments could help us understand whether LLM-JEPA allows models to use their knowledge more flexibly and focus on meaning rather than just words.
