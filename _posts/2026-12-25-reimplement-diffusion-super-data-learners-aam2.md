---
title: Reimplementing Figure 3
description: Recreated Figure 3 - an exact match, and the "earlier crossover with larger models" claim holds on HellaSwag but only partly on MMLU.
paper: diffusion-super-data-learners
task: reimplement
by: odedorenstein
---

## What I reimplemented
I reimplemented Figure 3. It compares autoregressive (AR) and masked-diffusion language models of 1B, 2B, 4B and 8B parameters. 

Every model trains on the same 1B unique tokens repeated for 96 epochs (96B tokens in total). 

The figure tracks HellaSwag accuracy, MMLU accuracy and validation loss over training.

I didn't train anything. The authors published their raw TensorBoard logs on Hugging Face (MDGA-1/super_data_learners_logs), and I rebuilt the figure from those logged values. 

I parse the event files directly. 

I also went one step beyond the paper. Section 3.4 claims that "the crossover shifts consistently earlier with larger models", but the paper gives no crossover numbers. 

So I measured the crossover epoch for each model size and plotted it against size.

I produced three figures:

1. Figure 3, recreated with smoothed curves and bands, as in the paper.

2. The same grid showing only the raw logged points.

3. A new plot of crossover epoch against model size, for each benchmark.

## The code

```python
def smooth(y, sigma=2.0):
    """Gaussian-weighted moving average over evaluations (the paper doesn't say how it smooths)."""
    i = np.arange(len(y))
    w = np.exp(-0.5 * ((i[:, None] - i[None, :]) / sigma) ** 2)
    w /= w.sum(axis=1, keepdims=True)
    return w @ y

def crossover(df, size, metric, sigma=2.0):
    """First evaluated epoch from which Diffusion's smoothed curve stays ahead of AR's for good."""
    d = df[(df.model_size == size) & (df.metric == metric)].pivot(
        index="epoch", columns="model", values="value")
    gap = smooth(d["Diffusion"].to_numpy(), sigma) - smooth(d["AR"].to_numpy(), sigma)
    behind = np.flatnonzero(gap >= 0 if metric == "val_loss" else gap <= 0)  # lower loss is better
    first = behind[-1] + 1 if len(behind) else 0
    return d.index[first] if first < len(d) else np.nan

# epoch = step * batch_size * seq_len (2048) / unique tokens (1e9), with batch_size read from the logs.
# Robustness: recompute each crossover with sigma from 1 to 4 and show the range as error bars.
```
Full code : 
[plot_figure3.py](https://github.com/user-attachments/files/36844801/plot_figure3.py)

[extract_logs.py](https://github.com/user-attachments/files/36844800/extract_logs.py)

## Results

### Did I get the same numbers?

For the figure itself, yes, by construction. I plot the authors' own logged evaluations, 51 per metric per run, and my grid matches the paper's Figure 3 point for point. The scatter points, curve shapes and final values all match.

Reproduction of Figure 3: smoothed curves for AR and diffusion at 1B to 8B parameters : 

<img width="1700" height="1700" alt="figure3_reproduction" src="https://github.com/user-attachments/assets/0bedca46-5ae6-4c4f-ac5e-f939e56f70d5" />

Small visual differences come from smoothing: the paper doesn't say how it smooths its curves, so my lines and bands are an approximation. Three runs were restarted partway (2B AR, 4B AR and 8B diffusion). Where their evaluations overlap, I keep the latest.

The same grid with only the raw logged points, no smoothing:

Figure 3 with raw logged values only : 

<img width="1700" height="1700" alt="figure3_raw_data" src="https://github.com/user-attachments/assets/b3266f00-3860-444c-ba2a-37bc33c853a9" />

At the end of training (epoch 96), diffusion beats AR at every size:

| Model size | HellaSwag, AR | HellaSwag, diffusion | MMLU, AR | MMLU, diffusion | Validation loss, AR | Validation loss, diffusion |
|---|---:|---:|---:|---:|---:|---:|
| 1B | 42.2 | **49.6** | 27.8 | **30.6** | 4.76 | **3.23** |
| 2B | 38.4 | **50.8** | 27.5 | **31.8** | 9.20 | **3.18** |
| 4B | 39.1 | **54.2** | 26.9 | **33.0** | 10.22 | **3.14** |
| 8B | 40.0 | **55.5** | 28.7 | **32.9** | 10.29 | **3.22** |

*Accuracies are in %. Better values are in bold.*

### Crossover epoch vs. model size (new analysis)

Section 3.4 claims that *"the crossover shifts consistently earlier with larger models"*, but the paper gives no crossover numbers. I measured the epoch from which diffusion stays ahead of AR for the rest of training:

Crossover epoch vs. model size for HellaSwag and MMLU : 

<img width="1530" height="731" alt="crossover_vs_model_size" src="https://github.com/user-attachments/assets/6f6653d8-0955-4bbd-87a8-afb94cc513bc" />

| Model size | HellaSwag | MMLU |
|---|---:|---:|
| 1B | 45 | 38 (38–64) |
| 2B | 25 (25–26) | 21 (19–21) |
| 4B | 23 | 21 |
| 8B | 19 | 26 (25–28) |

*Epoch from which diffusion stays ahead, with smoothing width 2. Brackets show the range over widths 1 to 4, where it varies.*

- **HellaSwag supports the paper's claim:** the crossover comes earlier at every model size.
- **MMLU only partly supports it.** The crossover moves much earlier from 1B to 2B, flattens at 4B, and comes slightly *later* at 8B, so "consistently earlier" doesn't strictly hold.
- **There's no measure of run-to-run variation.** Each point comes from a single training run.
- 
## What I learned
- **Unique tokens vs. total tokens.** The paper's setting is data-constrained training, with plenty of compute but a fixed amount of distinct text that gets repeated (total tokens = unique tokens × epochs). Under heavy repetition, AR models stop improving after about 10–20 epochs. Diffusion models keep improving through all 96 epochs, and bigger diffusion models improve faster.
- **Published logs make reproduction cheap.** Training these models would take thousands of GPU hours. With the authors' logs, I could check the figure and test a claim they made only in words, in seconds on a laptop.
