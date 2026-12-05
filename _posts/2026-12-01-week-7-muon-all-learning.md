---
title: "Discarding the low singular values to improve Muon's speed"
description: Muon scales even tiny singular values to one. Preserving only the larger ones can reduce computation while preserving performance.
paper: muon-adamw-finetuning-gap
task: teach
by: shachar731945
---

## Why this matters

Looking at the linear algebra of the paper and how it uses an approximation made me question what other options exist or have been tried.
Also, since the method scales all the singular values to 1, I wondered whether this is intentional or a side effect, and how significant it is;
some singular values can be much larger than others, so amplifying the small ones creates unwanted noise.

Searching for related papers online gave me this paper which deals with this very issue.

We should care because this offers a faster method with comparable performance,
whereas the Newton-Schulz method can amplify noise as it takes all the singular values toward one.

## The idea

The researchers want to capture the dominant singular directions while suppressing weaker directions that can be sensitive to noise.

The problem is that directly computing the singular value decomposition (SVD) of $M \in \mathbb{R}^{n \times n}$ takes $O(n^3)$ with standard algorithms.
In Muon, $M$ is a momentum matrix built from gradients. Here we use a square matrix for simplicity, with $n$ as its dimension; the method also works for rectangular matrices.
The authors use a sketch with $r$ columns ($r \ll n$) before orthogonalizing, with a total time complexity of $O(rn^2)$ in this square-matrix example.

We'll detail the algorithm in a few steps:

1. We generate a matrix $\Omega \in \mathbb{R}^{n \times r}$ with random entries drawn from a standard Gaussian distribution.
We create $Y=M\Omega \in \mathbb{R}^{n \times r}$.

The multiplication gives directions with larger singular values a stronger contribution to $Y$, making them easier to capture. $Y$  approximates the dominant left-singular subspace; it does not guarantee that the top $r$ directions are preserved exactly.

2. We perform QR decomposition on $Y$ to obtain $Q \in \mathbb{R}^{n \times r}$.
The columns of $Q$ are orthonormal and span the same space as the columns of $Y$, approximating the dominant left-singular subspace of $M$.

3. We project $M$ into the column space of $Q$ by computing $B=Q^{\mathsf{T}}M \in \mathbb{R}^{r \times n}$.
Because $Q$ approximates the dominant directions of $M$, $B$ retains those directions while suppressing much of the tail.

4. We apply the Newton-Schulz algorithm to $B$ to move its singular values toward 1, producing $\operatorname{Ortho}(B)$.
For a fixed number of iterations, the rectangular matrix operations cost $O(nr^2)$, rather than $O(n^3)$ for a square matrix.

5. We take the resulting $\operatorname{Ortho}(B) \in \mathbb{R}^{r \times n}$ and create the output $O=Q\operatorname{Ortho}(B) \in \mathbb{R}^{n \times n}$.
We embed the result back into the original space using $Q$. The output has the original matrix shape but rank at most $r$: it approximates the full matrix-sign update rather than reproducing it exactly.

Taking into account all the matrix multiplications and decompositions of this process compared to the previous one,
gives us a complexity of $O(rn^2)$ compared to $O(n^3)$, which can improve performance substantially when $r \ll n$.

The choice of $r$ is a trade-off: a smaller $r$ reduces computation and can suppress more weak directions, but may also discard useful information. A larger $r$ can retain more information, at a higher computational cost.

All in all, the authors present an algorithm that reduces noise and does so in a shorter asymptotic time.


## Learn more

[Link to the article](https://arxiv.org/pdf/2509.11983)
