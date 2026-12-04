from mem import associative_memory
from norm import *
import numpy as np
import matplotlib
matplotlib.use("TkAgg")
import matplotlib.pyplot as plt


def measure_robustness(scores, labels, levels, repeats=5):
    # Only evaluate facts learned by both optimizers
    common = np.logical_and.reduce([
        S.argmax(axis=1) == labels
        for S in scores.values()
    ])

    labels = labels[common]

    scores = {
        name: S[common]
        for name, S in scores.items()
    }

    curves = {
        name: np.zeros(len(levels))
        for name in scores
    }

    for _ in range(repeats):
        # Same noise for both optimizers
        noise = rng.standard_normal(
            next(iter(scores.values())).shape,
            dtype=np.float32,
        )

        for i, alpha in enumerate(levels):
            for name, S in scores.items():
                perturbed = S + alpha * noise

                predictions = perturbed.argmax(axis=1)

                retention = np.mean(predictions == labels)

                curves[name][i] += retention / repeats

    return curves


d = 256
gammas = [2, 8, 16]
levels = np.linspace(0, 4, 21)
rng = np.random.default_rng(42)

results = []

fig, axes = plt.subplots(1, len(gammas), figsize=(13, 4))

for ax, gamma in zip(axes, gammas):
    U, V, weights = associative_memory(d, gamma)

    # Sample queries to reduce computation.
    # All N candidate values are still considered.
    labels = rng.choice(
        len(U),
        size=min(len(U), 512),
        replace=False,
    )

    scores = {}
    msrs = {}

    for name, W in weights.items():
        S = U[labels] @ W.T @ V.T

        scores[name], msrs[name] = normalize_logits(
            S, labels
        )

    curves = measure_robustness(scores, labels, levels)

    for name, curve in curves.items():
        # Interpolate the 50% retention crossing
        alpha50 = np.interp(
            0.5, curve[::-1], levels[::-1]
        )

        results.append((gamma, name, msrs[name], alpha50))

        ax.plot(
            levels,
            curve,
            label=f"{name}, MSR={msrs[name]:.2f}",
        )

        print(
            f"gamma={gamma:2}, {name:4}, "
            f"MSR={msrs[name]:.3f}, "
            f"alpha50={alpha50:.3f}"
        )

    ax.axhline(0.5, linestyle="--", color="gray")
    ax.set_title(f"Data budget = {gamma}")
    ax.set_xlabel("Relative noise strength")
    ax.set_ylabel("Retention rate")
    ax.legend()

plt.tight_layout()
plt.savefig("robustness.png", dpi=300, bbox_inches="tight")