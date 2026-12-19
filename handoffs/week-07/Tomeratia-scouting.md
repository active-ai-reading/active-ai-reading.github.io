# Handoff - Recent papers nobody is talking about - week 7 (Muon vs AdamW after fine-tuning)

**What I tried.** I started from the week's paper's main lesson (an optimizer's pretraining gain can flip after fine-tuning) and searched arXiv, sorted by submission date, for the last few weeks of papers that mention Muon together with fine-tuning, forgetting or optimizers. I kept only papers that compare optimizers *across two stages or budgets*, and checked each one against the Hugging Face papers list to make sure it was not trending.

**What was harder than expected.** Most new Muon papers are about making Muon faster or distributed. Only a few ask the week's question. A keyword search returns many irrelevant hits (there is even a particle-physics "muon" paper), so read the titles carefully.

**One tip.** The arXiv API (`export.arxiv.org/api/query?...&sortBy=submittedDate`) gives you the newest papers on a topic in one request, and `huggingface.co/api/papers/<arxiv id>` tells you quickly whether a paper is on the trending list.
