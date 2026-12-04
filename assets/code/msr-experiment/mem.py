import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(42)


def associative_memory(d, gamma):
    N = d * gamma

    U = rng.standard_normal((N, d), dtype=np.float32)
    V = rng.standard_normal((N, d), dtype=np.float32)

    # Negative gradient direction at W = 0
    G = (V - V.mean(axis=0)).T @ U

    # Exact Muon orthogonalization
    P, _, Qt = np.linalg.svd(G, full_matrices=False)

    weights = {
        "GD": G,
        "Muon": P @ Qt,
    }

    return U, V, weights