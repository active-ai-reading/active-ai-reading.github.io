---
title: "Does a Higher MSR Predict Better Resistance to Noise?"
description: "I reimplemented Figure 7(a) and tested whether MSR predicts how much weight noise a model can tolerate."
paper: muon-adamw-finetuning-gap
task: reimplement
by: [chanoch1234]
---

## What I reimplemented

I wanted to see if I could reproduce Figure 7(a) by training the models myself. The figure asks whether we can look at a model before adding any noise and predict how much noise it will take to make it forget.

I trained small linear models to match keys to answers. I compared gradient descent (GD) and Muon at the same three dimensions as the paper: 64, 128, and 256. At each dimension, I tested four amounts of training data and used three random seeds. All the points in my graph come from these runs.

## The code

The key step was to measure how many of the answers the model could retrieve before adding noise were still correct after adding it.

```python
baseline = clean_scores.argmax(axis=1) == correct_answers
retained = noisy_scores.argmax(axis=1) == correct_answers
retention = retained[baseline].mean()
```

I repeated the measurement across noise levels and directions to estimate how much noise it took for retention to drop to 50%.

[Open the full Jupyter notebook]({{ '/assets/img/posts/muon-figure-7a/reimplement_figure7a_matching_dimensions.ipynb' | relative_url }})

## Results

![My reimplementation of Figure 7(a): MSR versus the amount of weight noise needed to lose half the answers]({{ '/assets/img/posts/muon-figure-7a/figure7a_matching_dimensions.png' | relative_url }})

The x-axis shows MSR: how far the correct answer's score is above the wrong answers' scores, relative to how spread out those wrong scores are. The y-axis shows how much noise it takes for the model to lose half of the answers it could retrieve before adding noise. Each marker averages three runs.

For GD, higher MSR went with greater resistance to noise at all three dimensions. For Muon, the same pattern was clear at 128 and 256 dimensions, with Spearman correlations of 0.93 and 0.97. At 64 dimensions, the relationship was weaker (0.40). These correlations are calculated across individual runs, before averaging the markers.

My graph did not match Figure 7(a) exactly. For gradient descent, higher MSR generally went with greater resistance to noise, as in the paper. For Muon, I saw the same pattern at 128 and 256 dimensions, but the relationship was much less consistent at 64.

One possible reason is that I used the same model dimensions but tested only four training data sizes per dimension, over a narrower range than the paper. This gave me fewer points and may have left out parts of the curve where the pattern is clearer. I don’t know if that explains the difference. To check, I would rerun the 64-dimensional experiment using the same data sizes as the paper and keep the rest of my setup fixed.
