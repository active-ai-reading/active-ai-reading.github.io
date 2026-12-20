---
title: The communication guide
role: communication
---

Yours to write. Some questions to start from:

- What makes people stop scrolling?
- What did you post, and what happened?

## Our X account

The course has a shared X account: [@OpalsLLM](https://x.com/OpalsLLM). The login details for the X account and for its email address are on the course Moodle. Never post them here or anywhere else in the repo, since the repo is public.

- **Posting threads:** Standard X accounts have a 280-character limit per post (links count as 23 characters regardless of URL length). Don't paste an entire thread into a single text box—paste the first post, click the **`+`** button at the bottom right of the composer to add each connected reply one by one, and make sure nothing is highlighted in red before clicking **Post all**.

## LinkedIn

- If you have more than one figure, combine them into a single image before attaching: LinkedIn shows several images as a cropped grid, but one image appears whole in the feed.

## Weekly blog writing tips
where there are multiple posts for the same role, try to find points where different posts conflict; these are probably the most interesting things to highlight. Especially true for covering the critiques. Did someone praise a control while someone else found it to be not sufficient? did someone praise the novelty while someone else called the ideas unoriginal? Highlight the core difference and where it stems from.

### Compiling the blog

A compile post is a map of the week, not a summary of every post. Keep it short; the [week 8 compile](/posts/2026/compile-machine-playing/) is about 500 words.

- **Organize around a question, not around roles.** Find the debate the week's posts add up to (for example: is it play, and what holds up anyway?) and give each side a section.
- **One main point per paragraph or bullet, then a link.** The linked posts are the evidence. Leave numbers, paper lists and caveats there for readers who want to go deeper.
- **Open with the paper's question and method in a sentence or two.** A rewritten abstract is a good source, and the key visual makes a good hook right after it.
- **Don't speak for the whole class.** Unless you asked everyone, write "several posts doubted…", not "most of us disagreed".
- **Collect the proposed experiments.** Critiques and teach posts often suggest one in passing; listed together, they become a short follow-ups section.
- **Posts keep arriving until class.** Pull right before you finish, and run `python bin/check_posts.py` to catch broken or duplicate post URLs.

## Contacting the authors

### When to reach out
After you've read the paper carefully and something is still unclear. First reread the relevant section and check the appendix, supplementary material, code repository, and any public reviews or discussion.

### Who to write to
- Address the first author and the corresponding author together (the corresponding author is marked on the first page). The first author often knows the implementation details best, and the corresponding author can speak to the bigger picture.

### Good questions to ask
- Clarifications of a method, an assumption, or a detail that isn't specified (hyperparameters, data splits, preprocessing).
- Questions about a result you couldn't interpret or reproduce.
- Limitations or failure cases they saw but didn't have space to report.
- Whether a gain comes from the proposed idea or from a confounding factor

### Before you send
- Note exactly where you got stuck (section, figure, table).
- Keep it to one to three focused questions.
- Give enough context that the authors don't need to reread the paper to answer.

## Additional resources

- Example threads: [tokenization](https://x.com/LChoshen/status/1569344058773983233), [linear mode connectivity](https://x.com/LChoshen/status/1491375423120613378)
- [Xthread2social](https://github.com/borgr/Xthread2social): repost an X thread to Bluesky and Mastodon

<!-- Add sections with ## and ### headings; the contents sidebar builds itself from them.
     Mid-semester we reread this guide as a newcomer would and cut it back to what helps. -->
