---
title: "Critique of Why Does Rewriting Pretraining Data Improve Generalization?"
description: "The question is excellent and the controls are better than usual, but the measure that carries the explanation comes out negative, and the matched control removes over half of the gain from fictional rewriting."
paper: rewriting-pretraining-data
role: research
task: critique
by: [Tomeratia]
---

## Summary of the claims

Pretraining on text that a small model has rewritten often helps a larger model, even on skills the small model lacks. [Park et al.](https://arxiv.org/abs/2612.30115) explain this with a **rewriting-pretraining gap**:

1. **Rewriting is easy to learn.** They model it as looking up a field in the source and filling a template, and show that a short RASP-L program does this (Proposition 4.1).
2. **Learning from rewrites is hard in a useful way.** Rewriting changes what the learner has to predict, so it must store more structure. They measure this with *epiplexity*, the description length of the best model within a compute budget. Three constructions (deletion, reordering, fictional rewriting) provably increase it (Propositions 5.1–5.3).
3. **The two go together in practice.** On three synthetic knowledge tasks, rewriting raises both out-of-distribution (OOD) accuracy and estimated epiplexity (Table 3).
4. **Rewrites need not be true.** "Bichsel's Revenge", which invents an arbitrary renaming of entities, beats a factual rewrite on two-hop questions (Table 5).

## Strengths

- **A real puzzle, stated well.** Section 1 explains why distillation, new knowledge and data augmentation each fall short as explanations.
- **The theory makes a surprising prediction, and the authors test it.** If structure matters more than content, false rewrites should help too. Few explanations of synthetic data take that kind of risk.
- **They ran the right controls.** Appendix I.1 repeats the original data to match token counts. Appendix I.2 runs the fictional format with no renaming. Much of my critique is possible only because these results are reported.
- **They looked inside the rewriting model.** Removing the 20 top-ranked attention heads cuts rewriting accuracy from 99.4% to 51.4%, while removing 20 random heads leaves it at 95% or above (Table 7).
- **The conclusion is honest.** Section 7 says the propositions show that an increase "is possible rather than describe rewritings used in practice", and that the link to generalization is empirical.

## Weaknesses

### The epiplexity estimate is hard to interpret

**It is negative.** Epiplexity stands for the length of a model in bits, so it cannot be below zero. Yet Table 3 reports −279.8 Mbit for extraction and −0.122 Mbit for reversal, both on the original data. The paper does not comment on this.

By Equation 65, a negative value means that the final model's loss on held-out data is higher than the average loss it had on each new training block. Appendix H.1 suggests a cause: the original data is *repeated* to match token counts. If copies of a fact fall in different blocks, later blocks look easy because the model has already seen them, while the held-out facts stay hard. This is my reading, and the paper could check it directly.

If it is right, "epiplexity went up" partly means "the model overfits less". That is close to restating the improved generalization, not explaining it.

**Table 3 pairs numbers from different training sets.** Appendix I.1 says that the epiplexity in the "no rewriting" rows was estimated on the *repeated* set, but the accuracy in those rows comes from the unrepeated one. For composition this matters: the repeated set scores 55.3% exact match, not 48.6% (Table 10). Against that fairer baseline, the gain from rewriting is 7.9 points instead of 14.6.

**Higher epiplexity does not mean higher accuracy across tasks.** Reversal with rewriting has 0.106 Mbit and 26.7% accuracy. Composition *without* rewriting has 0.016 Mbit and 48.6%. The claim holds only within a task, where there are two to four conditions, all chosen because they were expected to help.

### The evidence for fictional rewriting is thin

Table 5 compares Bichsel's Revenge (75.1% exact match) with the identity rewrite (63.2%). But the fictional version also contains more types of composed statements. The matched control, the same format with no renaming, appears only in Appendix I.2:

| Rewriting (Table 11) | First-token | Exact match | Epiplexity (Mbit) |
|---|---|---|---|
| Identity | 70.2 ± 1.2 | 63.2 ± 4.2 | 0.269 ± 0.006 |
| Same format, no renaming (factual) | 78.5 ± 1.7 | 70.0 ± 3.6 | 0.350 ± 0.006 |
| Bichsel's Revenge (fictional) | 80.8 ± 2.0 | 75.1 ± 1.8 | 0.374 ± 0.011 |

So 6.8 of the 11.9 points come from the format, which is factual. Only 5.1 points can be credited to the fiction. With three runs each, a Welch t-test on that difference gives p ≈ 0.12 for exact match and p ≈ 0.21 for first-token accuracy. This assumes that ± is a standard deviation, which the paper never says. If it is a standard error, the evidence is weaker still.

The text also overstates this. Section 6.3 argues that because no renaming "does not perform better than random permutation", nontrivial renaming "is important". That does not follow: *not better* is also what we would see if renaming made no difference. Appendix I.2 has the version the data supports: fiction does "at least as well".

### The rewriting model's part is overstated

**The extraction "rewrites" are not rewrites of the source.** Table 2 shows a biography going in and a new one coming out. According to Appendix H.2.1, the model actually receives the person's name, gender and six attributes, and the prompt in G.1 asks it to write a biography from them. That is generating text from a table.

**They are not factual either.** Section 6.3 says all the earlier rewritings "preserve facts". The example in Appendix F.1 invents parents, a family of farmers and a job as a farm laborer, and has someone born in 1834 finish university in 1996. The scoring checks only the six attributes. By the paper's own definition, statements not entailed by the basic facts, much of this biography is not factual. The extraction result therefore mixes paraphrase, reordering and invention.

**The "cannot solve the task itself" comparison is not like for like.** In Table 2 the rewriting model is trained on the basic facts D and scores 0.7% on composition. The learner's baseline is trained on D₀, which also includes two-hop statements for the in-distribution facts, and scores 48.6% with no rewriting at all. The low score may reflect the missing two-hop statements, not a missing ability.

**The useful idea comes from people.** For reversal and composition, the prompts in Appendix G spell out the exact output sentence, and for the fictional rewrite the renaming is supplied as input. A few lines of string replacement would produce the same data. This supports "the rewrite is simple", but tells us little about why open-ended rewriting by a language model works.

### The theory, the experiments and the puzzle do not quite meet

- **The proven rewrites are not the tested ones.** The propositions delete or move a secret key of a pseudorandom function. The experiments add paraphrases and "Paul has a self named Paul". No experiment tests deletion or reordering on its own.
- **The theory does not say which rewrites help.** It shows that epiplexity *can* rise, but nothing in it links that rise to a given downstream task. A rewrite that adds plenty of useless structure should also raise epiplexity. Would it help? This is the obvious way to falsify the explanation, and it is missing.
- **The motivating case is not tested.** The puzzle is a small model helping a much larger one. Here the rewriting model and the learner are both 1.1B TinyLlama models.
- **The setting is far from pretraining.** By my count, the rewritten reversal set has about 3,800 short statements (1,000 facts, 800 reversed facts, 2,000 identities). Training for 150,000 steps with batches of 512 (Appendix H.2.2) passes over it roughly 20,000 times. Web-scale models see most text once or a few times.

### Clarity

The propositions are stated before the reader has a feel for epiplexity, and a worked example with small numbers would help. Figure 2 supports the claim about internal representations by color alone. Appendix H.3 says that no-intervention baselines were computed, but they are not reported, and the matched no-renaming control is not in the figure.

## How it could have been improved

1. **Fix or explain the negative values.** Report both terms of Equation 65 separately, keep copies of a fact in the same block, and describe how the held-out split is built for the rewritten data.
2. **Try to break the claim.** Add rewrites designed to raise epiplexity without helping the task, such as an elaborate renaming of irrelevant entities. Then plot accuracy against epiplexity over many rewrites, not two to four.
3. **Put the matched control in Table 5,** with more seeds (ten would be reasonable for data this small) and a definition of ±.
4. **Test the propositions directly.** Take one corpus and only delete, or only reorder, the predictive field.
5. **Separate the ingredients of extraction.** Compare reordering only, paraphrase only, and paraphrase with invented details.
6. **Make Table 2 fair.** Train the rewriting model on D₀, the same data the learner gets.
7. **Vary model sizes,** with a small rewriter and larger learners, and add one modest run on natural text with a real prompt such as Wikipedia-style rewriting.

## Verdict

**Worth publishing? Yes, after a major revision.** As it stands I would score it just below acceptance at a top conference. The question matters, the framing is new, and the accuracy gains over the original data are large on all three tasks. But the paper's title asks *why*, and the answer rests on a measurement that gives impossible values and on a fictional-rewriting effect that shrinks by more than half under the authors' own control. Points 1–3 and 6 are cheap compared with what was already run, and they would settle most of my doubts.

**Worth pursuing? Definitely.** "Design synthetic data for the structure it makes the learner build, not for the content it preserves" is a useful and testable idea. If epiplexity, or a repaired version of it, could predict *before* a full training run which rewrite will help, it would be a practical tool for anyone building pretraining data. That is the follow-up I would most like to see.

---

*How I got the p-values:* two-sided Welch t-tests from the means and ± values in Table 11, with n = 3 per condition. Exact match: difference 5.1, standard error 2.32, t ≈ 2.2, about 2.9 degrees of freedom. First-token: difference 2.3, standard error 1.52, t ≈ 1.5, about 3.9 degrees of freedom. The epiplexity difference for the same pair is clearer (t ≈ 3.3, p ≈ 0.04).
