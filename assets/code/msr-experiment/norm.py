import numpy as np

def normalize_logits(S, labels):
    S = S.copy()

    n, N = S.shape
    rows = np.arange(n)

    correct = S[rows, labels].copy()

    # Exclude correct logits from the statistics
    S[rows, labels] = 0

    mean = S.sum(axis=1) / (N - 1)

    var = (S**2).sum(axis=1) / (N - 1) - mean**2

    std = np.sqrt(var)

    # Model-level MSR (Definition 4.1)
    msr = (correct - mean).mean() / np.sqrt(var.mean())

    # Restore correct logits
    S[rows, labels] = correct

    # Normalize each query independently
    S = (S - mean[:, None]) / std[:, None]

    return S, msr