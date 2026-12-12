---
title: "follow-ups of Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap"
description: One sentence summary of your take.
paper: muon-adamw-finetuning-gap
task: followups # critique | literature | followups | authors
by: achi-or
---

<!-- Keep the block for your task, delete the others. To cite, add the BibTeX to _bibliography/references.bib and use the cite tag (see the guide page). -->


<!-- FOLLOW-UPS -->
## Follow-ups worth doing
### Where is the fragility located?
The paper shows muon creates more forgetting than adamw (for the relevant TPR), we want to understand where in the model this fragility comes from. 
Is it in the MLP? the attention? the early layers? the last layers? 

The experiment will be to try and train multiple times (for the 2 TPR levels on the different sides of the crossover):
- Everything is trained with adamw, except for the MLP that uses muon
- Everything is trained with adamw, except for the Attention that uses muon
- Divide the layers to three chronological groups, then train 3 times, each time two groups are trained with adamw and one with muon
For each of the trained models, test the forgetting phenomena against the full adamw and muon baseline and see if we can point the specific part of the model.
An acceptable result will also be - only the combination of different modules creates the phenomena (none of our new experiments had it).

### Adversarial robustness and MSR
Inspired by the Carlini-Wagner adversarial attack, that maximizes the largest wrong logit and it's distance from the correct logit (after it passes it), 
and it's similarity (and important diffrences) to MSR, we want to ask if adversarial robustness is correlated to the forgetting robustness the paper looks for. 
  The experiment will be to suggest 3 predictors of forgetting: MSR, the effect of random noise in weight space on the loss, and the effect of targeted adversarial noise in the weight space on the loss.  

### Train with a MSR regulator
It's the most direct way to see if the MSR is causal to the forgetting phenomena. The specific details matter - it's easy to trick MSR e.g. by making all wrong logits the same
It is also suggested in the paper. 
