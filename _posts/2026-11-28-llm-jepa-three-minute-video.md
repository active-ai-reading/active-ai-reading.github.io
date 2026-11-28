---
title: "How a three-minute video helped me understand LLM-JEPA"
description: "A visual example that helped me understand what LLM-JEPA predicts during training."
paper: llm-jepa
task: teach
by: [chanoch1234]
---

When I read the LLM-JEPA paper, one part I didn't understand was what the model was trying to predict. I understood next-token prediction, but I couldn't picture what the extra training step looked like. So I made a short video to show the process visually and follow one example step by step.

[Watch the three-minute video on YouTube](https://youtu.be/IN-rgz7kLpk)

What helped me was seeing the same example from both sides. On one side, the model reads the full SQL query and turns it into a vector. On the other side, it sees only the English question and tries to predict that vector. During training, the model compares the two.

Seeing those steps in the video is what made this part of the paper click for me. When I went back to the equation, I could point to each vector and explain where it came from, Hope it helps!
