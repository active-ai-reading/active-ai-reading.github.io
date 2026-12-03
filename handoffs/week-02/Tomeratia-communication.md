# Handoff - Extras (explainer video) - week 2 (Multi-Stream Attention Residuals)

**What I tried.** A short explainer video in the 3Blue1Brown style, made with Manim (Python), with a voiceover from the macOS `say` voices through `manim-voiceover`. One visual metaphor for the main idea: instead of a single residual stream, each layer attends over the outputs of all previous layers.

**What was harder than expected.** Keeping the narration in sync with the animation, and rendering time. Every change means a re-render, so lock the script before you polish the visuals. Rendering in high quality is slow on a laptop, so render drafts in low quality.

**One tip.** Put the video in `assets/video/` and embed it with `{% include video.liquid path="assets/video/<name>.mp4" controls=true %}`. Keep the file small (a few MB). Also check the `by:` field: it must match your GitHub username exactly, including capital letters, or the post is not linked to your profile.
