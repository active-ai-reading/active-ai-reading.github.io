---
title: "SOAP: What if Adam worked in a better coordinate system?"
description: A 45-degree rotation explains how SOAP uses gradient correlations to decide how much to move in each direction.
paper: muon-adamw-finetuning-gap
task: teach
by: [Shueyr]
---

## Why this matters

AdamW uses recent gradients to scale the update for each weight individually. But what if two weights' gradients usually move together? SOAP learns directions that can combine several weights, then applies Adam-style scaling along those directions. That gives us another way to think about the optimizer choice in this week's Muon–AdamW paper {% cite vyas2024soap li2026muonadamw %}.

## What a 45° rotation reveals

Suppose a model has two weights with gradients $g_1$ and $g_2$. We keep a running average of the squared gradients and their product. Say those averages give us

$$
S=\begin{pmatrix}5&4\\4&5\end{pmatrix}.
$$

Both squared gradients average to $5$. AdamW uses those two numbers to scale the update, giving both weights a multiplier of about $1/\sqrt{5}$. The off-diagonal $4$ is the average of $g_1g_2$. It tells us the two gradients tend to move together.

Rotate the axes by 45° and the gradient components become $(g_1+g_2)/\sqrt{2}$ and $(g_2-g_1)/\sqrt{2}$. Squaring and averaging gives $(5+5+2\cdot4)/2=9$ for the sum and $(5+5-2\cdot4)/2=1$ for the difference. These axes are the eigenvector directions of $S$. The same scaling rule now gives multipliers of about $1/3$ and $1$. The update is scaled down more in the direction where the two gradients reinforce each other.

## How SOAP does this for a weight matrix

For a layer with weight matrix $W$, the gradient $G$ has the same shape. SOAP tracks which rows of $G$ move together by averaging $GG^\top$. Each entry of that product is a dot product between two rows. It does the same for columns by averaging $G^\top G$. As in the two-weight example, the eigenvectors of these averages give SOAP its new axes. The matrices $Q_L$ and $Q_R$ hold the axes for the rows and columns, respectively {% cite vyas2024soap %}.

1. **Rotate.** Express the current gradient $G$ and its running average $M$ in the new coordinates as $G'=Q_L^\top GQ_R$ and $M'=Q_L^\top M Q_R$.
2. **Scale.** Let $V$ be the running average of the squared entries of $G'$. The core update is $U'=M'/(\sqrt{V}+\epsilon)$, with the square root and division taken entry by entry. The small constant $\epsilon$ keeps the denominator away from zero.
3. **Rotate back.** The update in the original coordinates is $U=Q_L U' Q_R^\top$. Take the step $W\leftarrow W-\eta U$, where $\eta$ is the learning rate.

Finding the axes is the expensive part, so SOAP reuses them for several steps and updates $V$ every step.

## What would happen after fine-tuning?

SOAP's authors report faster pretraining than AdamW in their large-batch experiments. This week's paper shows why it's worth evaluating the resulting model after fine-tuning, too. Muon reached a lower pretraining loss, yet at large pretraining budgets AdamW gave a better tradeoff between learning the new task and retaining what the model had already learned. A follow-up could pretrain with SOAP at the same model size and token budget. After fine-tuning all three models to the same loss on the new task, which one has the lowest loss on the old data? {% cite vyas2024soap li2026muonadamw %}
