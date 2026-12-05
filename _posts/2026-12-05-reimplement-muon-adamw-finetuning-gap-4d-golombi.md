---
title: "Reimplementing Figure 4d: One-step margin-to-spread ratio"
description: "Reproduced the crossover from Muon to gradient descent. All 20 seeds favored Muon at four facts per dimension and gradient descent at five."
paper: muon-adamw-finetuning-gap
task: reimplement
by: [golombi]
---

## What I reimplemented

I reimplemented Figure 4d, which compares the margin-to-spread ratio (MSR) of full-batch gradient descent (GD) and Muon after one update from zero in a linear associative memory. MSR measures how far the correct logit is above the average incorrect logit, relative to the spread of the incorrect logits.

I used the paper's dimension of 512 and all 21 data budgets, from 0.25 to 64 facts per dimension. I increased the number of seeds from five to 20 per budget to check how consistently the crossover appeared. Both optimizers saw the same Gaussian key-value pairs within each trial. [Figure 4d and Appendix E.1.1](https://arxiv.org/html/2611.03633v2)

## The code

The complete Python script below runs all 420 trials, prints the per-budget summary, and recreates the plot. It uses NumPy, Matplotlib, and threadpoolctl. The plot shows the mean and one standard deviation across seeds, with a closer look at the individual results around the crossover.

```python
from time import perf_counter

import numpy as np
import matplotlib.pyplot as plt
from threadpoolctl import threadpool_limits

DIMENSION = 512
BUDGETS = np.array([
    0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6,
    8, 10, 12, 16, 20, 24, 32, 48, 64,
])
SEEDS = range(20)

def one_step_weights(keys, centered_values):
    # At zero, all classes have equal softmax probability.
    gd = centered_values.T @ keys
    left, _, right_t = np.linalg.svd(gd, full_matrices=False)
    return gd, left @ right_t


def margin_to_spread(weights, keys, centered_values, value_gram):
    n = len(keys)
    queries = keys @ weights.T
    correct = np.einsum("ij,ij->i", queries, centered_values)

    # Each query's logits sum to zero because the candidate values are centered.
    wrong_mean = -correct / (n - 1)
    total_squares = np.einsum("ij,ij->i", queries @ value_gram, queries)
    wrong_variance = (total_squares - correct**2) / (n - 1) - wrong_mean**2
    return np.mean(correct - wrong_mean) / np.sqrt(np.mean(wrong_variance))


def check_against_explicit_logits():
    rng = np.random.default_rng(321)
    for n in (6, 24):
        keys = rng.standard_normal((n, 12))
        values = rng.standard_normal((n, 12))
        centered_values = values - values.mean(axis=0)
        gram = centered_values.T @ centered_values
        gd, muon = one_step_weights(keys, centered_values)
        expected_gd = values.T @ (np.eye(n) - np.ones((n, n)) / n) @ keys
        np.testing.assert_allclose(gd, expected_gd, atol=1e-12)
        np.testing.assert_allclose(muon.T @ muon, np.eye(12), atol=1e-12)
        for weights in (gd, muon):
            logits = keys @ weights.T @ values.T
            wrong = logits[~np.eye(n, dtype=bool)].reshape(n, n - 1)
            expected = (logits.diagonal() - wrong.mean(axis=1)).mean()
            expected /= np.sqrt(wrong.var(axis=1).mean())
            actual = margin_to_spread(weights, keys, centered_values, gram)
            np.testing.assert_allclose(actual, expected, rtol=1e-12)

check_against_explicit_logits()
print("Explicit-logit checks passed above and below full rank.")

def run_sweep():
    rows = []
    ratios = np.empty((len(BUDGETS), len(SEEDS)))
    for budget_index, budget in enumerate(BUDGETS):
        n = int(budget * DIMENSION)
        for seed_index, seed in enumerate(SEEDS):
            rng = np.random.default_rng(np.random.SeedSequence([seed, n, DIMENSION]))
            keys = rng.standard_normal((n, DIMENSION))
            values = rng.standard_normal((n, DIMENSION))
            values -= values.mean(axis=0)
            gram = values.T @ values

            gd, muon = one_step_weights(keys, values)
            gd_msr = margin_to_spread(gd, keys, values, gram)
            muon_msr = margin_to_spread(muon, keys, values, gram)
            ratio = gd_msr / muon_msr
            ratios[budget_index, seed_index] = ratio
            rows.append((budget, n, seed, gd_msr, muon_msr, ratio))
    return rows, ratios


start = perf_counter()
with threadpool_limits(limits=4, user_api="blas"):
    rows, ratios = run_sweep()
elapsed = perf_counter() - start

means = ratios.mean(axis=1)
standard_deviations = ratios.std(axis=1, ddof=1)
gd_wins = (ratios > 1).sum(axis=1)
adjacent_steps = np.diff(ratios, axis=0)
print(f"{len(rows)} trials in {elapsed:.1f} s")
print("gamma      mean       SD        min        max       GD wins")
for budget, row, mean, sd, wins in zip(BUDGETS, ratios, means, standard_deviations, gd_wins):
    print(f"{budget:5g}    {mean:.5f}    {sd:.5f}    {row.min():.5f}    {row.max():.5f}"
          f"    {wins:2d}/{len(SEEDS)}")
print(f"Strictly increasing mean: {bool(np.all(np.diff(means) > 0))}")
print(f"Increases across adjacent budgets: {(adjacent_steps > 0).sum()}/{adjacent_steps.size}")
print(f"Seed-indexed curves strictly increasing: {np.all(adjacent_steps > 0, axis=0).sum()}/{len(SEEDS)}")

def plot_results():
    with plt.rc_context({
        "font.size": 10, "axes.spines.top": False, "axes.spines.right": False,
        "axes.labelcolor": "#23334a", "text.color": "#18273c",
        "xtick.color": "#344761", "ytick.color": "#344761",
    }):
        fig, (overview, detail) = plt.subplots(
            1, 2, figsize=(10.5, 4.6), gridspec_kw={"width_ratios": [1.5, 1]}
        )
        for axis in (overview, detail):
            axis.axhline(1, color="#607189", linestyle=":", linewidth=1.3)
            axis.set_axisbelow(True)
            axis.grid(axis="y", color="#dfe6ed")
            axis.set_xlabel("Facts per dimension (γ)")
            axis.set_ylabel("MSR(GD) / MSR(Muon)")

        overview.fill_between(
            BUDGETS, means - standard_deviations, means + standard_deviations,
            color="#006b8c", alpha=0.19
        )
        overview.plot(
            BUDGETS, means, "o-", color="#006b8c", markersize=3.5,
            linewidth=1.8, label="Mean ± 1 seed SD"
        )
        theory_budget = np.geomspace(16, 64)
        leading_ratio = 3 * np.pi / 8 * (1 - 9 / (10 * theory_budget))
        overview.plot(
            theory_budget, leading_ratio, "--", color="#a44619",
            linewidth=1.7, label="Large-budget approximation"
        )
        overview.set_xscale("log")
        overview.minorticks_off()
        ticks = [0.25, 0.5, 1, 2, 4, 8, 16, 32, 64]
        overview.set_xticks(ticks)
        overview.set_xticklabels([f"{tick:g}" for tick in ticks])
        overview.set_title("All data budgets", loc="left", fontweight="bold")
        overview.legend(loc="lower right", frameon=False, fontsize=9)

        for budget in (4, 5, 6):
            index = np.flatnonzero(BUDGETS == budget)[0]
            offsets = np.linspace(-0.10, 0.10, len(SEEDS))
            detail.scatter(budget + offsets, ratios[index], color="#006b8c", s=16, alpha=0.63)
            detail.scatter(budget, means[index], color="#003e53", s=43, marker="D", zorder=4)
        detail.set_xticks([4, 5, 6])
        detail.set_xlim(3.65, 6.35)
        detail.set_title("Individual seeds near the crossover", loc="left", fontweight="bold")

        fig.suptitle("One-step associative memory at dimension 512", x=0.075, ha="left",
                     fontsize=15, fontweight="bold")
        fig.tight_layout(rect=(0, 0, 1, 0.92), w_pad=2.3)
    return fig

figure = plot_results()
plt.show()
```

## Results

The reproduction matched the paper's reported endpoints to two decimal places. The mean GD-to-Muon MSR ratio rose from 0.52893 at 0.25 facts per dimension to 1.16220 at 64. The paper reports 0.53 and 1.16, with a crossover near five facts per dimension. [Appendix E.1.1](https://arxiv.org/html/2611.03633v2)

| Facts per dimension | Mean GD-to-Muon MSR ratio | Seed SD | Seeds favoring GD |
|---:|---:|---:|---:|
| 0.25 | 0.52893 | 0.00207 | 0/20 |
| 4 | 0.97492 | 0.00089 | 0/20 |
| 5 | 1.00798 | 0.00083 | 20/20 |
| 6 | 1.03201 | 0.00107 | 20/20 |
| 64 | 1.16220 | 0.00055 | 20/20 |

The ratio increased at every adjacent budget in all 20 seed sweeps. At five facts per dimension, GD's mean MSR advantage was about 0.8%, yet every seed favored GD. The 420 trials took 138 seconds on CPU.

## What I learned

Every trial at four facts per dimension favored Muon, and every trial at five favored GD. The crossover was consistent across seeds even where the difference was small. These two sampled budgets bracket the crossover in this one-step associative memory.

I also learned that the MSR can be computed exactly without building the full matrix of query-candidate logits. Centering the candidate values gives each query a zero sum across logits, and the value Gram matrix gives the sum of squared logits. I verified the calculation against explicit logits on small examples. This made the full budget sweep practical on CPU.
