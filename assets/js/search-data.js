// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-papers",
          title: "papers",
          description: "Every paper the course reads, latest week first, with everything the class wrote about it.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/papers/";
          },
        },{id: "nav-posts",
          title: "posts",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/posts/index.html";
          },
        },{id: "nav-roles",
          title: "roles",
          description: "The tasks you can take on for each paper. Pick one every week.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/roles/";
          },
        },{id: "nav-guides",
          title: "guides",
          description: "One living guide per role, written and passed on by the people who held it.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/guides/";
          },
        },{id: "nav-schedule",
          title: "schedule",
          description: "What we read each week, and who is doing what.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/schedule/";
          },
        },{id: "nav-people",
          title: "people",
          description: "Everyone writing for Active AI Reading.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-how-to-post",
          title: "how to post",
          description: "Join, add yourself, claim a task, and publish your first post in about 10 minutes.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/guide/";
          },
        },{id: "post-reimplementing-the-margin-to-spread-ratio-of-gd-and-muon",
        
          title: "Reimplementing the margin-to-spread ratio of GD and Muon",
        
        description: "I reimplemented the linear associative memory of Section 4: the one-step result (Theorem 4.2) matches the paper closely, the extended-training result does not.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-muon-adamw-finetuning-gap-30uc/";
          
        },
      },{id: "post-llm-jepa-39-s-doesn-39-t-know-when-to-stop",
        
          title: "LLM-JEPA&#39;s doesn&#39;t know when to stop",
        
        description: "I reran the official code to read its hidden JEPA positions with a logit lens. The regex gain comes mostly from the baseline not stopping, because the official code never trains the end-of-turn token. Training it lets plain fine-tuning catch up.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-llm-jepa-eos/";
          
        },
      },{id: "post-representation-collapse-when-a-perfect-loss-means-a-useless-model",
        
          title: "Representation Collapse: When a Perfect Loss Means a Useless Model",
        
        description: "Understanding why learning in embedding space can lead to trivial solutions and how modern self-supervised learning methods prevent them.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-llm-jepa-Representation_Collapse/";
          
        },
      },{id: "post-representation-collapse-when-a-perfect-loss-means-nothing-was-learned",
        
          title: "Representation Collapse: When a Perfect Loss Means Nothing Was Learned",
        
        description: "Why predicting embeddings can lead to trivial solutions and how different learning methods deal with this problem.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-llm-jepa-1pxl/";
          
        },
      },{id: "post-interesting-papers-that-came-out-3-days-ago",
        
          title: "Interesting papers that came out 3 days ago!",
        
        description: "AI agents beat the experts at research, AI ghost-reviewers get caught, and LLMs learn to tidy up their own memory.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/scouting-week6-NA/";
          
        },
      },{id: "post-how-a-three-minute-video-helped-me-understand-llm-jepa",
        
          title: "How a three-minute video helped me understand LLM-JEPA",
        
        description: "A visual example that helped me understand what LLM-JEPA predicts during training.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/llm-jepa-three-minute-video/";
          
        },
      },{id: "post-reimplementing-the-llm-jepa-custom-attention-mask",
        
          title: "Reimplementing the LLM-JEPA Custom Attention Mask",
        
        description: "Reimplementing the block-causal attention mask and verifying that it prevents information leakage between text and code representations.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/llm-jepa-custom-attention-mask/";
          
        },
      },{id: "post-literature-review-of-the-idea-not-just-the-next-token",
        
          title: "Literature review of the idea, not just the next token",
        
        description: "A literature review of LLM-JEPA.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-llm-jepa/";
          
        },
      },{id: "post-the-points-that-matter-in-llm-jepa",
        
          title: "The points that matter in LLM-JEPA",
        
        description: "LLM-JEPA gets more accuracy for the same compute and a better organized latent space, but mostly on paired text-code data.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-points-llm-jepa-adam-gabet/";
          
        },
      },{id: "post-papers-worth-knowing-this-week",
        
          title: "Papers worth knowing this week",
        
        description: "More JEPAs in Language and looped transformer distiliation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-llm-jepa-43bm-adam/";
          
        },
      },{id: "post-follow-ups-of-llm-jepa",
        
          title: "Follow-ups of LLM-JEPA",
        
        description: "Two experiments to explore whether LLM-JEPA helps models develop better understanding rather than simply improving accuracy.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-llm-jepa-qkhy/";
          
        },
      },{id: "post-critique-of-llm-jepa-better-representations-or-better-regularization",
        
          title: "Critique of LLM-JEPA: Better Representations or Better Regularization?",
        
        description: "Examining whether improved performance reflects better semantic representations or an additional regularization effect.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-llm-jepa-chenshani/";
          
        },
      },{id: "post-critique-of-when-forgetting-is-not-catastrophic-on-the-mechanics-of-spurious-forgetting",
        
          title: "Critique of When Forgetting is Not Catastrophic: On the Mechanics of Spurious Forgetting...",
        
        description: "A sharp, well-controlled mechanistic result I would accept, but it stops at factual recall and never connects its irreversible &quot;drift&quot; term to the plasticity-loss literature where it belongs.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-llm-jepa-8leq/";
          
        },
      },{id: "post-rewriting-the-abstract-of-llm-jepa",
        
          title: "Rewriting the abstract of LLM-JEPA",
        
        description: "The abstract spends five sentences clearing its throat before telling you what it did — here&#39;s a version that leads with the finding, the mechanism, and a number.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-llm-jepa-9ucd/";
          
        },
      },{id: "post-making-the-llm-jepa-abstract-clearer",
        
          title: "Making the LLM-JEPA abstract clearer",
        
        description: "Introduce JEPA, make its application to language concrete, and clarify what the experiments show.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-llm-jepa-roey-magen/";
          
        },
      },{id: "post-copyediting-llm-jepa-39-s-3-1-section",
        
          title: "Copyediting LLM-JEPA&#39;s 3.1 section",
        
        description: "Simpler explanation of the LLM-JEPA main points",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-6-copyedit-section-3-1/";
          
        },
      },{id: "post-week-5-in-one-page-spurious-forgetting",
        
          title: "Week 5 in one page: Spurious Forgetting",
        
        description: "Our focus points from a paper on when forgetting during finetuning is not catastrophic.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/compile-spurious-forgetting/";
          
        },
      },{id: "post-week-6-in-one-page-lt-paper-gt",
        
          title: "Week 6 in one page: &lt;paper&gt;",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/compile-llm-jepa-k9fk/";
          
        },
      },{id: "post-rewriting-the-abstract-of-llm-jepa",
        
          title: "Rewriting the abstract of LLM-JEPA",
        
        description: "One sentence that makes people want to click.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-llm-jepa-7vhf/";
          
        },
      },{id: "post-does-learning-to-write-a-regex-also-align-its-embedding",
        
          title: "Does learning to write a regex also align its embedding?",
        
        description: "A CPU reimplementation of Figure 3’s training-loss comparison on NL-RX-SYNTH.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-llm-jepa-figure-3/";
          
        },
      },{id: "post-papers-worth-knowing-this-week",
        
          title: "Papers worth knowing this week",
        
        description: "two papers ont the use of hidden representation on the training.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-llm-jepa-zu30/";
          
        },
      },{id: "post-spurious-forgetting-in-a-thread",
        
          title: "Spurious Forgetting in a thread",
        
        description: "An eight-post X thread presenting the paper&#39;s findings, student experiments, visualizations, and research questions.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/social-spurious-forgetting-ma4n/";
          
        },
      },{id: "post-can-predicting-an-answer-s-representation-help-a-language-model-generate-better-answers",
        
          title: "Can predicting an answer’s representation help a language model generate better answers?",
        
        description: "This poster explains how LLM-JEPA trains a language model to predict both the next token and a vector representing the answer.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/llm-jepa-poster/";
          
        },
      },{id: "post-new-abstract-for-llm-jepa",
        
          title: "New abstract for LLM-JEPA",
        
        description: "reframing the novel contributions of the paper",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-llm-jepa/";
          
        },
      },{id: "post-critique-of-llm-jepa-large-language-models-meet-joint-embedding-predictive-architectures",
        
          title: "Critique of LLM-JEPA: LARGE LANGUAGE MODELS MEET JOINT EMBEDDING PREDICTIVE ARCHITECTURES",
        
        description: "Necessity of JEPA-loss via Fig 3 is flawed; effect of different k values unclear",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-llm-jepa-7iiv/";
          
        },
      },{id: "post-papers-worth-knowing-this-week",
        
          title: "Papers worth knowing this week",
        
        description: "Two recent and trending papers about JEPA.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-llm-jepa-w6td/";
          
        },
      },{id: "post-does-the-wording-of-new-facts-change-spurious-forgetting-rerunning-figure-1-with-dossier-style-biographies",
        
          title: "Does the wording of new facts change spurious forgetting? Rerunning Figure 1 with...",
        
        description: "Starting from the paper&#39;s Figure 1 Transformer, I fine-tuned on the same new facts in two wordings, shared templates and short dossier entries. The wording changed the forgetting curve, but in opposite directions depending on where the answers come from.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-spurious-forgetting-biography-wording/";
          
        },
      },{id: "post-when-forgetting-is-not-catastrophic-x-post",
        
          title: "When Forgetting Is Not Catastrophic X post",
        
        description: "X posts for &quot;When Forgetting Is Not Catastrophic&quot;",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/communication-X-post/";
          
        },
      },{id: "post-the-core-idea-a-shortcut-that-helps-until-it-hurts",
        
          title: "The core idea: a shortcut that helps, until it hurts",
        
        description: "Why old facts vanish and come back without retraining, in one picture: a shortcut that helps the new facts, until it hurts them.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/a-better-figure-3-spurious-forgetting/";
          
        },
      },{id: "post-suppressed-not-erased-and-automatic-soundness-check",
        
          title: "Suppressed, not erased, and automatic soundness check",
        
        description: "A probe finds edited facts still readable inside the model, plus one trending paper I kept anyway: an AI reviewer trained to judge soundness.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/scouting-not-trendding-spurious-forgetting/";
          
        },
      },{id: "post-a-better-figure-1",
        
          title: "A better Figure 1",
        
        description: "removing redundancy.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-spurious-forgetting-s2ol-adamg/";
          
        },
      },{id: "post-a-better-figure-1",
        
          title: "A better Figure 1",
        
        description: "The new figure is easier to read and understand because it follows the conventional left-to-right reading direction.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-spurious-forgetting-otlt/";
          
        },
      },{id: "post-papers-worth-knowing-this-week",
        
          title: "Papers worth knowing this week",
        
        description: "A single-line optimizer adjustment may serve as the primary defense against catastrophic forgetting.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-spurious-forgetting-glmf/";
          
        },
      },{id: "post-papers-worth-knowing-this-week",
        
          title: "Papers worth knowing this week",
        
        description: "Five recent papers on forgetting during finetuning, each answering a different part of the question this week&#39;s paper raises: when is lost knowledge really gone?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-spurious-forgetting-4vdo/";
          
        },
      },{id: "post-jepa-llm-explainer-video",
        
          title: "JEPA-LLM Explainer Video",
        
        description: "Video explainer for JEPA-LLM.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/extras-jepa-llm/";
          
        },
      },{id: "post-why-did-olmo-recover-old-facts-in-only-one-experiment",
        
          title: "Why did OLMo recover old facts in only one experiment?",
        
        description: "A critique of what the two OLMo training runs tell us about recovery and how to test the explanation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-spurious-forgetting-chanoch1234/";
          
        },
      },{id: "post-a-better-figure-3",
        
          title: "A better Figure 3",
        
        description: "A schematic of the three phases of finetuning, with and without normalization, showing where the old and the new facts land and which ones are answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/better-figure-3-spurious-forgetting-yak0v/";
          
        },
      },{id: "post-papers-worth-knowing-this-week",
        
          title: "Papers worth knowing this week",
        
        description: "Two recent papers exploring how language models can acquire new knowledge while preserving previously learned capabilities.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-spurious-forgetting/";
          
        },
      },{id: "post-papers-worth-knowing-this-week",
        
          title: "Papers worth knowing this week",
        
        description: "A run of trending papers keeps finding the same thing — a lot of what we call &quot;training&quot; turns out to be one shift in activations or weights, plus a clean attention-architecture conversion that lands next to our MSAR read.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-spurious-forgetting-wge3/";
          
        },
      },{id: "post-multi-stream-attention-residuals-in-a-thread",
        
          title: "Multi-Stream Attention Residuals in a thread",
        
        description: "Social media posts for MSAR (Multi-Stream Attention Residuals), the paper that reframes the residual stream as multi-head attention over depth.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/social-spurious-forgetting-l0t7/";
          
        },
      },{id: "post-3-follow-ups-understanding-and-preventing-spurious-forgetting",
        
          title: "3 Follow-Ups: Understanding and Preventing Spurious Forgetting",
        
        description: "Exploring how semantic structure, learned abilities, and training dynamics influence spurious forgetting.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-spurious-forgetting-chenshani-droid/";
          
        },
      },{id: "post-applying-aida-for-communication",
        
          title: "Applying AIDA for Communication",
        
        description: "What&#39;s AIDA and how can we use it to improve course communication. Including a Canva template.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/extras-spurious-forgetting-75lv/";
          
        },
      },{id: "post-rewriting-section-2-forgetting-that-undoes-itself",
        
          title: "Rewriting Section 2 - Forgetting that undoes itself",
        
        description: "One sentence that makes people want to click.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-spurious-forgetting-8vno/";
          
        },
      },{id: "post-transformer-feed-forward-layers-store-memories",
        
          title: "Transformer Feed-Forward Layers Store Memories",
        
        description: "How feed-forward layers store and retrieve learned associations.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-spurious-forgetting-q0l2/";
          
        },
      },{id: "post-the-authors-path",
        
          title: "The authors’ path",
        
        description: "How Vedant Palit’s work on interpretability and Bernhard Schölkopf’s research on causality connect to spurious forgetting.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/spurious-forgetting-authors-path-yakovafgin/";
          
        },
      },{id: "post-the-authors-path-spurious-forgetting",
        
          title: "The authors’ path: Spurious forgetting",
        
        description: "How the authors’ research on mechanistic interpretability, representation learning, and learning dynamics connects to spurious forgetting.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/spurious-forgetting-authors-path-Shueyr/";
          
        },
      },{id: "post-tokenization-survey-in-a-thread",
        
          title: "Tokenization survey in a thread",
        
        description: "Social media posts for tokenization survey.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/social-spurious-forgetting-k0dv/";
          
        },
      },{id: "post-a-better-figure-5",
        
          title: "A better Figure 5",
        
        description: "Removing one direction restores forgotten facts: a direct comparison of old-fact recall before and after the intervention.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-spurious-forgetting-9xtc/";
          
        },
      },{id: "post-reproducing-spurious-forgetting-shared-keys-hide-old-facts",
        
          title: "Reproducing Spurious Forgetting: Shared Keys Hide Old Facts",
        
        description: "A ten-seed reproduction of Figure 2",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/coding-nathan/";
          
        },
      },{id: "post-a-better-figure-5",
        
          title: "A better Figure 5",
        
        description: "One panel per run, so you can see what removing the top direction does to old facts and what it costs on new facts.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/better-figure-5-spurious-forgetting/";
          
        },
      },{id: "post-rewriting-the-abstract-of-quot-when-forgetting-is-not-catastrophic-quot",
        
          title: "Rewriting the abstract of &quot;When Forgetting is not Catastrophic&quot;",
        
        description: "Forgetting during finetuning is two processes, and only one is permanent. The rewritten abstract says so in its first sentence.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-spurious-forgetting-b1wa/";
          
        },
      },{id: "post-critique-of-spurious-forgetting-paper",
        
          title: "Critique of Spurious Forgetting paper",
        
        description: "The Spurious Forgetting paper offers a cool and intuitive explanation of this odd phenomena, but assumes rather strong assumptions that might not be reproducible or hold for real-sized LLMs.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-spurious-forgetting/";
          
        },
      },{id: "post-literature-review-where-spurious-forgetting-comes-from",
        
          title: "Literature review: where spurious forgetting comes from",
        
        description: "The paper sits where four lines of work meet: catastrophic forgetting, forgetting that is actually recoverable, factual recall as associative memory, and what training choices change how much is forgotten.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-spurious-forgetting/";
          
        },
      },{id: "post-week-4-in-one-page-all-about-tokenization",
        
          title: "Week 4 in one page: all about Tokenization",
        
        description: "Our focus points from an extensive survey on tokenization",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/compile-tokenization-survey-sqat/";
          
        },
      },{id: "post-how-bpe-works-but-in-a-more-intuitive-way",
        
          title: "How BPE works but in a more intuitive way!",
        
        description: "How BPE decides what a token is.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-4-Learning-BPE-but-easier/";
          
        },
      },{id: "post-papers-worth-knowing-this-week",
        
          title: "Papers worth knowing this week",
        
        description: "Traditional tokenizers rely on fixed vocabularies, which can limit their ability to adapt to new domains and languages. These two papers explore alternative approaches to make tokenization more flexible and efficient.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-tokenization-survey/";
          
        },
      },{id: "post-tl-dr",
        
          title: "TL;DR",
        
        description: "Three points to walk away with from the tokenization survey, and why they should come earlier in the paper.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/tldr-tokenization-survey/";
          
        },
      },{id: "post-seahorses-and-strawberries-where-tokenization-leaks-through",
        
          title: "Seahorses and strawberries: where tokenization leaks through",
        
        description: "Two well-known failures, counting the letters in strawberry and producing a seahorse emoji, show the two places where the tokenizer affects what the model can read and what it can write.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/seahorses-and-strawberries-yak0v/";
          
        },
      },{id: "post-why-do-language-models-read-and-write-in-the-same-tokens",
        
          title: "Why Do Language Models Read and Write in the Same Tokens?",
        
        description: "Input and output tokenization serve different purposes. Should we really use the same tokenizer for both?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-tokenization-survey-c5xj/";
          
        },
      },{id: "post-a-clearer-figure-6-1-corpus-share-and-token-counts-relative-to-english",
        
          title: "A clearer Figure 6.1: corpus share and token counts relative to English",
        
        description: "Languages ordered by BLOOM corpus share, with English as a reference.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-tokenization-survey-chanoch1234/";
          
        },
      },{id: "post-when-two-identical-looking-words-are-not-the-same",
        
          title: "When Two Identical-Looking Words Are Not the Same",
        
        description: "How visually identical Unicode characters can change tokenization and create security vulnerabilities.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-tokenization-survey/";
          
        },
      },{id: "post-pickybpe-vocabulary-trimming-reimplemented",
        
          title: "PickyBPE - Vocabulary Trimming Reimplemented",
        
        description: "Reimplementing BPE and the PickyBPE variant. How does vocabulary trimming affects the final vocabulary?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-tokenization-survey/";
          
        },
      },{id: "post-one-text-many-token-sequences",
        
          title: "One text, many token sequences",
        
        description: "The survey&#39;s core point in one figure: a language model scores token sequences, not text, so the tokenizer is part of the model rather than a preprocessing step.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-tokenization-survey/";
          
        },
      },{id: "post-byte-level-modeling-and-latent-tokenization-chapter-9",
        
          title: "Byte-Level Modeling and Latent Tokenization - Chapter 9",
        
        description: "A side-by-side view of how byte-level approaches differ in the way they group input into latent representations",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-byte-representation/";
          
        },
      },{id: "post-follow-up-of-tokenization-survey",
        
          title: "follow-up of tokenization-survey",
        
        description: "Splintered SuperBPE",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-tokenization-survey/";
          
        },
      },{id: "post-copyedit-4-1",
        
          title: "copyedit 4.1",
        
        description: "One sentence that makes people want to click.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-tokenization-survey/";
          
        },
      },{id: "post-beyond-fixed-tokenization-new-strategies",
        
          title: "Beyond Fixed Tokenization: New Strategies",
        
        description: "Two papers extending the survey&#39;s discussion: one addressing the noted limitations of byte-level generation, and the other further exploring the claim of why fewer tokens don&#39;t necessarily mean greater efficiency.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/beyond-fixed-tokenization/";
          
        },
      },{id: "post-rewriting-the-abstract-of-tokenization-a-survey-for-modern-nlp",
        
          title: "Rewriting the abstract of Tokenization - A Survey for Modern NLP",
        
        description: "A more concise and contribution centered rewrite of the abstract.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-tokenization-survey/";
          
        },
      },{id: "post-making-the-parameter-cost-of-tokenization-visible",
        
          title: "Making the parameter cost of tokenization visible",
        
        description: "Replacing Table 2.1 with a ranked bar chart makes differences easier to see and model families easier to compare.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-tokenization-survey/";
          
        },
      },{id: "post-how-language-models-put-words-back-together",
        
          title: "How language models put words back together",
        
        description: "Understanding how language models reconstruct words from subword tokens.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-tokenization-survey/";
          
        },
      },{id: "post-reimplementing-bpe-dropout",
        
          title: "Reimplementing BPE-Dropout - !",
        
        description: "Reimplemented BPE-Dropout, with few examples.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-tokenization-survey_3/";
          
        },
      },{id: "post-rewriting-section-3-2-unigram-language-modeling-tokenization",
        
          title: "Rewriting Section 3.2 — Unigram Language Modeling Tokenization",
        
        description: "a detailed explanation of the unigram tokenization",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-tokenization-survey_2/";
          
        },
      },{id: "post-2-papers-challenging-the-tokenization-survey",
        
          title: "2 papers challenging the tokenization survey",
        
        description: "Recent papers question how we evaluate tokenizers and how we help underrepresented languages.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/two-questions-for-the-tokenization-survey/";
          
        },
      },{id: "post-making-the-small-share-of-tokenization-research-visible",
        
          title: "Making the small share of tokenization research visible",
        
        description: "Redesigning Figure 2.1 to show how few abstracts mention tokenization.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/tokenization-research-share/";
          
        },
      },{id: "post-recurrent-depth-latent-reasoning",
        
          title: "recurrent-depth-latent-reasoning",
        
        description: "Website that demonstrates the recurrent-pretraining architecture.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week4-recurrent-pretraining-demonstration-website/";
          
        },
      },{id: "post-reimplementing-bpe-from-the-survey-do-the-three-code-listings-agree-and-is-the-fast-one-really-faster",
        
          title: "Reimplementing BPE from the survey: do the three code listings agree, and is...",
        
        description: "Running Codes 3.1 to 3.3 of the tokenization survey on two novels, cross-checking them with an independent implementation, and testing the survey&#39;s claims about equivalence, wasted computation and morphemes.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-bpe-tokenization-survey/";
          
        },
      },{id: "post-reimplementing-greedy-vs-shortest-path-tokenization",
        
          title: "Reimplementing Greedy vs. Shortest-Path Tokenization",
        
        description: "Reproducing the survey&#39;s MaxMatch vs. PathPiece example and measuring when greedy segmentation is suboptimal on 2,046 synthetic strings.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-tokenization-survey_2/";
          
        },
      },{id: "post-critique-parameter-efficient-but-is-it-compute-efficient",
        
          title: "Critique: Parameter-efficient, but is it compute-efficient?",
        
        description: "A solid proof of concept at scale, but the comparisons do not control for compute, and the latent-space figures show structure rather than reasoning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-recurrent-depth/";
          
        },
      },{id: "post-reproducing-the-exit-rule-and-the-latent-trajectories-on-huginn-0125",
        
          title: "Reproducing the exit rule and the latent trajectories on Huginn-0125",
        
        description: "Per-token exit trips, what the answer would be if the loop stopped early, and the latent trajectories of every token, measured on the released model.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/recurrent-depth-exit-and-trajectories-yak0v/";
          
        },
      },{id: "post-learning-about-information-bottleneck",
        
          title: "Learning about Information Bottleneck",
        
        description: "How can we measure the usefulness of latent representations?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/Week3-learning-Information-Bottleneck/";
          
        },
      },{id: "post-key-points-regarding-latenct-reasoning",
        
          title: "Key points regarding Latenct reasoning",
        
        description: "Does latent reasoning bring LLM processing mechanisms closer to human thinking processes?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week3-The-points-that-matter/";
          
        },
      },{id: "post-a-better-graph-instead-of-table-4",
        
          title: "A better graph instead of Table 4",
        
        description: "Turning Table 4 into a diverging bar chart makes the effect of recurrent depth easier to compare across benchmarks.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-3-visualization-converted-table4-to-graph/";
          
        },
      },{id: "post-recent-work-on-recurrent-depth-language-models",
        
          title: "Recent work on recurrent-depth language models",
        
        description: "Two recent papers explore how recurrent latent reasoning can become more adaptive and more stable.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-recurrent-depth-latent-reasoning-chanoch1234/";
          
        },
      },{id: "post-recurrent-depth-latent-reasoning-in-a-thread",
        
          title: "recurrent-depth-latent-reasoning in a thread",
        
        description: "Social media posts for recurrent-depth-latent-reasoning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/social-recurrent-depth-latent-reasoning/";
          
        },
      },{id: "post-a-better-figure-lt-n-gt",
        
          title: "A better Figure &lt;N&gt;",
        
        description: "What the new figure makes obvious that the old one didn&#39;t.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-recurrent-depth-latent-reasoning/";
          
        },
      },{id: "post-thinking-without-more-tokens-visualizing-recurrent-depth",
        
          title: "Thinking Without More Tokens: Visualizing Recurrent Depth",
        
        description: "An interactive comparison of three approaches to improving language model reasoning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-recurrent-depth-latent-reasoning/";
          
        },
      },{id: "post-visualizing-a-core-idea",
        
          title: "Visualizing a core idea",
        
        description: "Do the recurrent iterations stand for reasoning?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-recurrent-depth-latent-reasoning-ts/";
          
        },
      },{id: "post-papers-worth-knowing-this-week",
        
          title: "Papers worth knowing this week",
        
        description: "Relevant latent reasoning papers",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-recurrent-depth-latent-reasoning_gil/";
          
        },
      },{id: "post-can-we-read-huginn-39-s-latent-thoughts-it-depends-on-the-lens",
        
          title: "Can we read Huginn&#39;s latent thoughts? It depends on the lens",
        
        description: "Two papers that try to decode the recurrent states of this week&#39;s model, and why they seem to disagree.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-recurrent-depth-latent-reasoning/";
          
        },
      },{id: "post-copyediting-the-introduction-of-recurrent-depth",
        
          title: "Copyediting the Introduction of Recurrent Depth",
        
        description: "What is actually new about recurrent reasoning? Making the paper&#39;s contribution clear from the start.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-recurrent-depth-latent-reasoning/";
          
        },
      },{id: "post-a-scalable-recurrent-architecture-rewritten-for-easier-understanding",
        
          title: "A Scalable Recurrent Architecture - Rewritten for Easier Understanding",
        
        description: "Rewriting the section 3.1 explaining the macro of the latent recurrent-depth model.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-recurrent-depth-latent-reasoning-shniki/";
          
        },
      },{id: "post-copyediting-section-7-of-recurrent-depth",
        
          title: "Copyediting Section 7 of Recurrent Depth",
        
        description: "Section 7 interleaves observation and speculation about the model&#39;s latent trajectories; this edit separates the two.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-recurrent-depth-latent-reasoning-eylonkrause/";
          
        },
      },{id: "post-before-you-read-msar-the-three-ideas-it-builds-on",
        
          title: "Before you read MSAR: the three ideas it builds on",
        
        description: "A short guide to the background the paper assumes: residual connections, Hyper-Connections and Attention Residuals, and the problem that leads to MSAR.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/before-you-read-msar/";
          
        },
      },{id: "post-literature-review-of-recurrent-depth-latent-reasoning",
        
          title: "literature review of recurrent depth latent reasoning",
        
        description: "How Jonas Geiping and Tom Goldstein&#39;s earlier work on efficient language models and recurrent computation converged in a new approach to test-time scaling.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/authors-path-recurrent-depth-latent-reasoning/";
          
        },
      },{id: "post-papers-worth-knowing-this-week",
        
          title: "Papers worth knowing this week",
        
        description: "Recent work extends recurrent latent reasoning to large-scale language models, multimodal generation, and hybrid reasoning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-recurrent-depth-latent-reasoning/";
          
        },
      },{id: "post-learningharness-optimize-your-learning-with-ai",
        
          title: "LearningHarness: Optimize your learning with AI",
        
        description: "My experience using an AI learning tool to read this paper.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-recurrent-depth-latent-reasoning-AdamJaber03/";
          
        },
      },{id: "post-connecting-trajectories-and-predictions",
        
          title: "Connecting trajectories and predictions",
        
        description: "Showing all component pairs and linking recurrent steps to prediction probabilities.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-recurrent-depth-latent-reasoning/";
          
        },
      },{id: "post-reproducing-figure-3-how-often-is-each-recurrence-depth-sampled",
        
          title: "Reproducing Figure 3: How often is each recurrence depth sampled?",
        
        description: "Reproducing the distribution of training depths from Section 3.3.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reproducing-figure-3-recurrence-depth/";
          
        },
      },{id: "post-literature-review-recurrent-depth-and-latent-reasoning",
        
          title: "Literature Review: Recurrent Depth and Latent Reasoning",
        
        description: "How recurrent networks, looped Transformers, and implicit reasoning lead to test-time scaling in latent space.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-recurrent-depth-latent-reasoning/";
          
        },
      },{id: "post-rewriting-the-abstract-of-scaling-up-test-time-compute-with-latent-reasoning",
        
          title: "Rewriting the abstract of Scaling up Test-Time Compute with Latent Reasoning",
        
        description: "The abstract promises dramatic gains but never shows one. Here is a version that says what the model does, what it costs, and where the gains actually appear.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-recurrent-depth-latent-reasoning/";
          
        },
      },{id: "post-retracing-hidden-state-trajectories",
        
          title: "Retracing hidden state trajectories",
        
        description: "reimplementing the experiment in the original paper, that looked at the trajectories of hidden states across recurrent steps.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/retracing-hidden-trajectories/";
          
        },
      },{id: "post-can-we-make-machine-think-more-like-humans",
        
          title: "Can we make machine think more like humans",
        
        description: "Adaptive Reasoning: Teaching Language Models When to Think and When to Write",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-recurrent-depth-latent-reasoning/";
          
        },
      },{id: "post-reimplementing-figure-1-with-additional-metrics",
        
          title: "Reimplementing Figure 1 with additional metrics",
        
        description: "Reimplemented Figure 1 and added new metrics to evaluate the model on",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-3-reimplement-and-calculate-metrics-and-graph/";
          
        },
      },{id: "post-visualizing-core-ideas",
        
          title: "Visualizing Core ideas",
        
        description: "One figure showing how three separate models become one nested model, how the blocks connect, and how the smaller models learn from the largest.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/main-visual-recurrent-depth/";
          
        },
      },{id: "post-msar-paper-on-linkedin",
        
          title: "MSAR paper on LinkedIn",
        
        description: "LinkedIn post for Multi-Stream Attention Residuals",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/linkedin-msar/";
          
        },
      },{id: "post-multi-head-depth-attention-is-not-just-multiple-queries",
        
          title: "Multi-Head Depth Attention Is Not Just Multiple Queries",
        
        description: "What MSAR really adds to AttnRes, and how the paper could make it clearer.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-points-multi-stream-attention-residuals/";
          
        },
      },{id: "post-critique-of-multi-stream-attention-residuals-msar",
        
          title: "Critique of Multi-Stream Attention Residuals (MSAR)",
        
        description: "A clever, low-cost multi-head generalization of depth-wise residual retrieval with strong, consistent pre-training gains — but the win is shown only in FLOPs and pre-training loss, not wall-clock or post-training.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-multi-stream-attention-residuals/";
          
        },
      },{id: "post-week-2-in-one-page-multi-stream-attention",
        
          title: "Week 2 in one page: Multi-Stream Attention",
        
        description: "What we read, built, redrew, challenged, and shared about Multi-Stream Attention Residuals.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/compile-multi-stream-attention-residuals/";
          
        },
      },{id: "post-research-follow-ups-worth-doing-of-multi-stream-attention-residuals",
        
          title: "Research: Follow-ups worth doing  of Multi-Stream Attention Residuals",
        
        description: "Follow-ups worth doing - continue to explore the MSAR architecture",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week2-Research-Follow-ups-worth-doing/";
          
        },
      },{id: "post-multi-stream-attention-residuals-the-author-39-s-path",
        
          title: "Multi-Stream Attention Residuals, The Author&#39;s Path.",
        
        description: "What you need to know about the authors&#39;s background.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-2-multi-stream-attention-the-authors-path/";
          
        },
      },{id: "post-literature-review-of-multi-stream-attention-residuals",
        
          title: "literature review of Multi-Stream Attention Residuals",
        
        description: "Important previous articles for this paper, building the knowledge of it",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-2-MSAR-literature-review/";
          
        },
      },{id: "post-papers-worth-knowing-this-week",
        
          title: "Papers worth knowing this week",
        
        description: "One sentence on what you found.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-multi-stream-attention-residuals/";
          
        },
      },{id: "post-trending-papers-mechanist-and-thinking-inertia",
        
          title: "Trending papers: Mechanist and Thinking Inertia",
        
        description: "Two papers on automated mechanistic interpretability and control of visible reasoning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-mechanist-thinking-inertia-yakovafgin/";
          
        },
      },{id: "post-rewriting-the-abstract-of-multi-stream-attention-residuals",
        
          title: "Rewriting the abstract of Multi-Stream Attention Residuals",
        
        description: "MSAR&#39;s most compelling result, reaching the same training loss with substantially less compute, is buried at the end of the abstract. Here is a version that puts it first.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/rewrite_abstract-multi-stream-attention-residuals/";
          
        },
      },{id: "post-a-better-figure-1-as-a-better-first-impression",
        
          title: "A better Figure 1 as a better First Impression",
        
        description: "Making the first visual explain the paper&#39;s point better.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-multi-stream-attention-residuals/";
          
        },
      },{id: "post-msar-across-tokens-then-across-depth",
        
          title: "MSAR: across tokens, then across depth",
        
        description: "Explore how causal convolutions and per-stream depth attention combine historical Transformer representations.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/msar-tokens-and-depth/";
          
        },
      },{id: "post-a-better-figure-1-c-how-residual-architectures-change-with-model-scale",
        
          title: "A Better Figure 1(c): How Residual Architectures Change With Model Scale",
        
        description: "A multiple slope chart reveals how benchmark scores change from 18B to 28B across four residual architectures.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/msar-scaling-redesign-chenshani-droid/";
          
        },
      },{id: "post-a-token-pov-through-msar",
        
          title: "A token pov through MSAR",
        
        description: "Visualising the MSAR architecure from a token focuse prespective, emphasizing the convulution across the sequence dimension.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-multi-stream-attention-residuals/";
          
        },
      },{id: "post-the-illustrated-speculative-decoder",
        
          title: "The Illustrated Speculative Decoder",
        
        description: "Speculative decoding in four pictures.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/illustrated-speculative-decoder/";
          
        },
      },{id: "post-dynamic-modification-at-inference-time",
        
          title: "Dynamic Modification at Inference Time",
        
        description: "Recent techniques for context aware model adaptation",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-multi-stream-attention-residuals/";
          
        },
      },{id: "post-follow-ups-on-multi-stream-attention-residuals",
        
          title: "Follow-ups on Multi-Stream Attention Residuals",
        
        description: "Cutting memory bandwidth overhead via asymmetric residual stream allocation between Attention and MLP sublayers.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-multi-stream-attention-residuals/";
          
        },
      },{id: "post-critique-of-of-multi-stream-attention-residuals",
        
          title: "Critique of of Multi-Stream Attention Residuals",
        
        description: "An interesting and efficient architecture with strong results, but its individual contributions could be better isolated.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-multi-stream-attention-residuals-odedorenstein/";
          
        },
      },{id: "post-critique-of-multi-stream-attention-residuals-quot",
        
          title: "Critique of Multi-Stream Attention Residuals -&quot;",
        
        description: "One sentence summary of your take.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-multi-stream-attention-residuals-gilk717/";
          
        },
      },{id: "post-rewriting-the-abstract-of-multi-stream-attention-residuals",
        
          title: "Rewriting the abstract of Multi-Stream Attention Residuals",
        
        description: "A new approach to Transformer residual connections that improves performance while reducing the computational cost of deep learning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-multi-stream-attention-residuals/";
          
        },
      },{id: "post-key-points-of-multi-stream-attention",
        
          title: "Key points of Multi Stream Attention",
        
        description: "They had a point, I&#39;m sure it&#39;s buried in here somewhere.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/Key-points-week2/";
          
        },
      },{id: "post-explaing-hc-and-mhc",
        
          title: "explaing HC and mHC",
        
        description: "Can Transformers Learn Better Residual Connections?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-multi-stream-attention-residuals/";
          
        },
      },{id: "post-making-the-msar-methods-section-easier-to-follow",
        
          title: "Making the MSAR methods section easier to follow",
        
        description: "A table of operations and dimensions helps readers follow the architecture without losing track.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-multi-stream-attention-residuals/";
          
        },
      },{id: "post-critique-of-multi-stream-attention-residuals",
        
          title: "Critique of Multi-Stream Attention Residuals",
        
        description: "Is their technique really attention over residuals?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-multi-stream-attention-residuals-adam-gabet/";
          
        },
      },{id: "post-msar-explainer-video",
        
          title: "MSAR Explainer Video",
        
        description: "Video explainer for Multi-Stream Attention Residuals.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/extras-msar-explainer/";
          
        },
      },{id: "post-what-are-these-evals-anyway",
        
          title: "What are these evals anyway?",
        
        description: "We discuss evals in general, evals in the MSAR paper and the OpenCompass evaluation platforms",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/but-what-are-these-evals-anyway/";
          
        },
      },{id: "post-week-1-in-one-page-three-models-one-matryoshka-suite",
        
          title: "Week 1 in one page: three models, one Matryoshka suite",
        
        description: "What we read, built, redrew, challenged, and shared about Matryoshka LM Suites.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-1-matryoshka-collective-compilation/";
          
        },
      },{id: "post-copyediting-speculative-decoding-throughput-in-matryoshka-language-model-suites",
        
          title: "Copyediting Speculative Decoding Throughput in Matryoshka Language Model Suites",
        
        description: "Why a larger draft model can slow down speculative decoding—and how Matryoshka changes that trade-off.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-matryoshka-lm-suites/";
          
        },
      },{id: "post-rewriting-the-matryoshka-abstract-making-technical-concepts-more-intuitive",
        
          title: "Rewriting the Matryoshka Abstract: Making Technical Concepts More Intuitive",
        
        description: "Explaining nested language models and speculative decoding for readers unfamiliar with these concepts.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/matryoshka-abstract-chenshani-droid/";
          
        },
      },{id: "post-visualizing-core-ideas",
        
          title: "Visualizing Core ideas",
        
        description: "One figure showing how three separate models become one nested model, how the blocks connect, and how the smaller models learn from the largest.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/main-visual-matryoshka-lm-suites/";
          
        },
      },{id: "post-video-explainer-for-matryoshka-lm-suites",
        
          title: "Video explainer for Matryoshka LM Suites",
        
        description: "Video explainer for Matryoshka LM Suites.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/extras-matryoshka-lm-suites/";
          
        },
      },{id: "post-rewriting-the-abstract-of-matryoshka-language-model-suites",
        
          title: "Rewriting the abstract of Matryoshka Language Model Suites",
        
        description: "Making the comparisons clearer, with a trade-off in technical detail.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-matryoshka-lm-suites/";
          
        },
      },{id: "post-what-makes-a-chain-of-thought-easy-to-learn",
        
          title: "What Makes a Chain of Thought Easy to Learn?",
        
        description: "How teacher-generated reasoning can help smaller models learn, and why the structure of a reasoning trace might matter.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/what-makes-a-chain-of-thought-easy-to-learn/";
          
        },
      },{id: "post-the-points-that-matter-about-matryoshka-suites",
        
          title: "The points that matter about Matryoshka suites.",
        
        description: "A quick recap on what you need to remember from this paper instead of re-reading everything.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week1-The-points-that-matter/";
          
        },
      },{id: "post-rewriting-the-abstract",
        
          title: "Rewriting the abstract",
        
        description: "Why should we care about language model suites ?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/rewriting-the-abstract-matryoshka-lm-suites/";
          
        },
      },{id: "post-reimplementing-a-speculative-decoding-throughput-test-shown-in-figure-5a",
        
          title: "Reimplementing a speculative decoding throughput test, shown in Figure 5a",
        
        description: "I implemented a speculative decoding throughput performance test, running the 500M model as a draft model and the full 3B model as the verifier, examining a speedup against a baseline",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-cross-lingual-knowledge-pretraining/";
          
        },
      },{id: "post-a-better-figure-2",
        
          title: "A better Figure 2",
        
        description: "Figure 2 uses two ternary plots to select a model architecture, but the key tradeoff between memory and computation is hidden across separate panels",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-figure-2/";
          
        },
      },{id: "post-three-models-in-one-a-toy-matryoshka-suite-vs-three-separate-models",
        
          title: "Three models in one: a toy Matryoshka suite vs. three separate models",
        
        description: "One nested transformer with three exits, trained once, against three separate models of matched size. The shape of the paper&#39;s result holds at toy scale.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/matryoshka-toy/";
          
        },
      },{id: "post-literature-review-of-matryoshka-language-model-suites",
        
          title: "Literature review of Matryoshka Language Model Suites",
        
        description: "Ideas behind Matryoshka LM Suites and what it adds",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-matryoshka-lm-suites/";
          
        },
      },{id: "post-a-new-way-of-speculative-decoding-and-on-policy-distillation",
        
          title: "A new way of speculative decoding and on policy distillation",
        
        description: "2 papers that expand on ideas used in the matryoshka suits paper.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-matryoshka-lm-suites/";
          
        },
      },{id: "post-follow-ups-of-matryoshka-language-model-suites",
        
          title: "Follow-ups of Matryoshka Language Model Suites",
        
        description: "The nested suite was built for efficiency, but its shared backbone makes it a ready-made interpretability testbed.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/follow-ups-matryoshka-lm-suites/";
          
        },
      },{id: "post-is-nesting-the-cheapest-way-to-build-a-model-suite",
        
          title: "Is nesting the cheapest way to build a model suite?",
        
        description: "Five follow-ups that test the paper&#39;s efficiency claims, all starting from checkpoints the authors have already released.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/follow-ups-matryoshka-lm-suites-eylonkrause/";
          
        },
      },{id: "post-figure-2-in-layers-and-dimentions-annotations-in-the-matryoshka-article",
        
          title: "Figure 2 in layers and dimentions annotations in the Matryoshka article",
        
        description: "changing the paper&#39;s triangles&#39; ticks with layer counts and possible embedding dimensions for easier undderstanding",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/figure-2-in-layers/";
          
        },
      },{id: "post-copyediting-section-1-introduction-of-matryoshka-language-model-suites",
        
          title: "Copyediting Section 1 (Introduction) of Matryoshka Language Model Suites",
        
        description: "Removing repetition.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-introduction-matryoshka-lm-suites/";
          
        },
      },{id: "post-lt-critique-literature-review-follow-ups-gt-of-lt-paper-gt",
        
          title: "&lt;Critique / literature review / follow-ups&gt; of &lt;paper&gt;",
        
        description: "One sentence summary of your take.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/contact-authors-matryoshka-lm-suites/";
          
        },
      },{id: "post-the-authors-39-path-of-matryoshka-language-model-suites",
        
          title: "The Authors&#39; Path of Matryoshka Language Model Suites",
        
        description: "Background about the authors&#39; of Matryoshka LM Suites and their recent research.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/authors-matryoshka-lm-suites/";
          
        },
      },{id: "post-the-minds-behind-matryoshka",
        
          title: "The minds behind Matryoshka",
        
        description: "The paper closely aligns with Nathan Godey’s research on efficient language model design and complements Yoav Artzi’s broader work on advancing language modeling methods.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/authors-The-minds-behind-Matryoshka/";
          
        },
      },{id: "post-literature-review-matryoshka-lm-suites",
        
          title: "Literature Review: Matryoshka LM Suites",
        
        description: "Contextualizing Matryoshka LM Suites within speculative decoding, knowledge distillation, and nested/elastic transformer architectures.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/Literature-Review/";
          
        },
      },{id: "post-visualizing-models",
        
          title: "Visualizing 🪆 Models",
        
        description: "Diagrams of the nested model suite and its junction mechanism.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/visualizing-models/";
          
        },
      },{id: "post-does-sharing-kv-cache-ruin-alignment-and-why-do-we-apply-forward-kl-divergence",
        
          title: "Does sharing KV cache ruin alignment and why do we apply forward KL-Divergence...",
        
        description: "2 papers similar to parts of the paper",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/scouting-recent-non-trending/";
          
        },
      },{id: "post-visualizing-the-core-idea-of-matryoshka-lm-suites",
        
          title: "Visualizing the core idea of Matryoshka LM Suites",
        
        description: "One figure that shows how three separate models become one nested model, and where the savings come from.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-matryoshka-lm-suites/";
          
        },
      },{id: "post-critique-of-matryoshka-language-model-suites",
        
          title: "Critique of Matryoshka Language Model Suites",
        
        description: "Clean idea to boost efficency for training model suites, should use more extensive experiments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-matryoshka-lm-suites-achi-or/";
          
        },
      },{id: "post-how-autoregressive-and-diffusion-lms-imitate-each-other-and-why-it-is-inefficient",
        
          title: "How autoregressive and diffusion LMs imitate each other, and why it is inefficient...",
        
        description: "A claim from week 1, made easier to follow with pictures: each model type can do what the other does, and what it costs to do so.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/autoregressive-vs-diffusion/";
          
        },
      },{id: "post-matryoshka-language-model-suites-in-a-thread",
        
          title: "Matryoshka Language Model Suites in a thread",
        
        description: "Social media posts for Matryoshka Language Model Suites.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/social-matryoshka-lm-suites/";
          
        },
      },{id: "post-editing-the-methods-of-lt-paper-gt",
        
          title: "Editing the methods of &lt;paper&gt;",
        
        description: "sub-models are made of blocks",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-matryoshka-lm-suites/";
          
        },
      },{id: "post-critique-of-matryoshka-paper-ga26",
        
          title: "critique of matryoshka paper (GA26)",
        
        description: "The narative about saving on parameters is diluted by a secondary point about cheap distiliation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-matryoshka-lm-suites-ga26/";
          
        },
      },{id: "post-week-0-in-one-page-tokens-keep-knowledge-apart",
        
          title: "Week 0 in one page: tokens keep knowledge apart",
        
        description: "The paper, what we learned, and everything the class wrote about it, in a five-minute read.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-1-in-one-page/";
          
        },
      },{id: "post-three-things-to-remember-and-where-the-paper-hides-them",
        
          title: "Three things to remember, and where the paper hides them",
        
        description: "The points most readers should leave with, and how the paper could make them harder to miss.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/three-things-to-remember/";
          
        },
      },{id: "post-the-paper-in-four-feeds",
        
          title: "The paper in four feeds",
        
        description: "Posts for X, Bluesky, Mastodon and LinkedIn, and why each one is written differently.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/the-paper-in-four-feeds/";
          
        },
      },{id: "post-the-core-idea-in-one-picture",
        
          title: "The core idea in one picture",
        
        description: "Same sentence, same model, different token IDs, and the knowledge stops flowing. A diagram of the three setups.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/the-core-idea-in-one-picture/";
          
        },
      },{id: "post-rewriting-the-abstract-lead-with-the-surprise",
        
          title: "Rewriting the abstract: lead with the surprise",
        
        description: "The paper&#39;s most striking result is buried in sentence six. Here is a version that starts with it.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/rewriting-the-abstract/";
          
        },
      },{id: "post-reimplementing-cleq-what-does-12-6-actually-mean",
        
          title: "Reimplementing CLeq: what does 12.6% actually mean?",
        
        description: "I simulated the paper&#39;s measurement with a known amount of transfer. The metric is right at 0% and 100%, and generous in between.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplementing-cleq/";
          
        },
      },{id: "post-where-this-paper-comes-from-a-literature-map",
        
          title: "Where this paper comes from: a literature map",
        
        description: "The four lines of work it builds on, and the one it argues with.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-map/";
          
        },
      },{id: "post-five-follow-ups-worth-doing",
        
          title: "Five follow-ups worth doing",
        
        description: "Concrete next experiments, from a weekend project to a thesis chapter, and why each is worth the time.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/follow-ups-worth-doing/";
          
        },
      },{id: "post-fictive-facts-how-to-know-exactly-what-a-model-saw",
        
          title: "Fictive facts: how to know exactly what a model saw",
        
        description: "A five-minute lesson on the trick that makes controlled knowledge experiments in pretraining possible.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/fictive-facts/";
          
        },
      },{id: "post-critique-a-clean-diagnosis-a-partial-cure",
        
          title: "Critique: a clean diagnosis, a partial cure",
        
        description: "Strengths, weaknesses, what would have made it stronger, and a verdict.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique/";
          
        },
      },{id: "post-a-better-figure-2-the-threshold-the-bar-chart-hides",
        
          title: "A better Figure 2: the threshold the bar chart hides",
        
        description: "The paper&#39;s key soft-mapping result is a curve with a cliff. Drawn as bars, the cliff disappears.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/a-better-figure-2/";
          
        },
      },{id: "guides-the-chill-guide",
          title: 'The chill guide',
          description: "",
          section: "Guides",handler: () => {
              window.location.href = "/guides/chill/";
            },},{id: "guides-the-coding-guide",
          title: 'The coding guide',
          description: "",
          section: "Guides",handler: () => {
              window.location.href = "/guides/coding/";
            },},{id: "guides-the-communication-guide",
          title: 'The communication guide',
          description: "",
          section: "Guides",handler: () => {
              window.location.href = "/guides/communication/";
            },},{id: "guides-the-learning-to-learn-guide",
          title: 'The learning-to-learn guide',
          description: "",
          section: "Guides",handler: () => {
              window.location.href = "/guides/learning/";
            },},{id: "guides-the-research-skills-guide",
          title: 'The research skills guide',
          description: "",
          section: "Guides",handler: () => {
              window.location.href = "/guides/research/";
            },},{id: "guides-the-paper-scouting-guide",
          title: 'The paper scouting guide',
          description: "",
          section: "Guides",handler: () => {
              window.location.href = "/guides/scouting/";
            },},{id: "guides-the-visualization-guide",
          title: 'The visualization guide',
          description: "",
          section: "Guides",handler: () => {
              window.location.href = "/guides/visualization/";
            },},{id: "guides-the-writing-guide",
          title: 'The writing guide',
          description: "",
          section: "Guides",handler: () => {
              window.location.href = "/guides/writing/";
            },},{id: "papers-why-pretraining-fails-to-share-cross-lingual-knowledge",
          title: 'Why Pretraining Fails to Share Cross-Lingual Knowledge',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/cross-lingual-knowledge-pretraining/";
            },},{id: "papers-diffusion-language-models-are-super-data-learners",
          title: 'Diffusion Language Models are Super Data Learners',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/diffusion-super-data-learners/";
            },},{id: "papers-llm-jepa-large-language-models-meet-joint-embedding-predictive-architectures",
          title: 'LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/llm-jepa/";
            },},{id: "papers-is-this-machine-playing",
          title: 'Is this machine playing?',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/machine-playing/";
            },},{id: "papers-matryoshka-language-model-suites",
          title: 'Matryoshka Language Model Suites',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/matryoshka-lm-suites/";
            },},{id: "papers-multi-stream-attention-residuals",
          title: 'Multi-Stream Attention Residuals',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/multi-stream-attention-residuals/";
            },},{id: "papers-pretraining-data-scale-reverses-the-muon-adamw-fine-tuning-gap",
          title: 'Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/muon-adamw-finetuning-gap/";
            },},{id: "papers-scaling-up-test-time-compute-with-latent-reasoning-a-recurrent-depth-approach",
          title: 'Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/recurrent-depth-latent-reasoning/";
            },},{id: "papers-when-forgetting-is-not-catastrophic-on-the-mechanics-of-spurious-forgetting",
          title: 'When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/spurious-forgetting/";
            },},{id: "papers-tokenization-a-survey-for-modern-nlp",
          title: 'Tokenization: A Survey for Modern NLP',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/tokenization-survey/";
            },},{id: "people-adam-gabet",
          title: 'Adam Gabet',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/adamgabet/";
            },},{id: "people-adam-gaber",
          title: 'Adam Gaber',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/adamjaber03/";
            },},{id: "people-danielle-sprinzak",
          title: 'Danielle Sprinzak',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/daniellesprinzak/";
            },},{id: "people-eylon-krause",
          title: 'Eylon Krause',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/eylonkrause/";
            },},{id: "people-ido-ravid",
          title: 'Ido Ravid',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/idoravid/";
            },},{id: "people-itamar-pitz",
          title: 'Itamar (Pitz)',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/itamarfruchter/";
            },},{id: "people-matan-bar-tov",
          title: 'Matan Bar Tov',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/matanbartov/";
            },},{id: "people-nathan-adda",
          title: 'Nathan Adda',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/nathanadda/";
            },},{id: "people-netta-shemesh",
          title: 'Netta Shemesh',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/nettashemesh103/";
            },},{id: "people-nicolas",
          title: 'Nicolas',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/nicolasrw/";
            },},{id: "people-yehoshua-rothstein",
          title: 'Yehoshua Rothstein',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/shueyr/";
            },},{id: "people-tal-sokolov",
          title: 'Tal Sokolov',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/talsokolov/";
            },},{id: "people-tomer-atia",
          title: 'Tomer Atia',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/tomeratia/";
            },},{id: "people-achi-or",
          title: 'Achi-Or',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/achi-or/";
            },},{id: "people-leshem-choshen",
          title: 'Leshem Choshen',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/borgr/";
            },},{id: "people-chanoch-baranes",
          title: 'Chanoch Baranes',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/chanoch1234/";
            },},{id: "people-chen-shani",
          title: 'Chen Shani',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/chenshani-droid/";
            },},{id: "people-course-team",
          title: 'Course team',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/course-team/";
            },},{id: "people-deitch",
          title: 'Deitch',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/deamir/";
            },},{id: "people-your-name",
          title: 'Your Name',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/golombi/";
            },},{id: "people-liad-bercovitch",
          title: 'Liad Bercovitch',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/liadber/";
            },},{id: "people-niv-cohen",
          title: 'Niv Cohen',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/nivcohen-ml/";
            },},{id: "people-odedorenstein",
          title: 'Odedorenstein',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/odedorenstein/";
            },},{id: "people-ohad",
          title: 'ohad',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/ohad-agadi/";
            },},{id: "people-roey-magen",
          title: 'Roey Magen',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/roey-magen/";
            },},{id: "people-shahar-avni",
          title: 'Shahar Avni',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/shachar731945/";
            },},{id: "people-shahar-ossy",
          title: 'Shahar Ossy',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/shaharossy/";
            },},{id: "people-shani-maor",
          title: 'Shani Maor',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/shniki/";
            },},{id: "people-yakov-levi-afgin",
          title: 'Yakov Levi Afgin',
          description: "",
          section: "People",handler: () => {
              window.location.href = "/people/yakovafgin/";
            },},{id: "showcase-a-post-with-formatting-and-links",
          title: 'a post with formatting and links',
          description: "march &amp; april, looking forward to summer",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/formatting-and-links/";
            },},{id: "showcase-a-post-with-images",
          title: 'a post with images',
          description: "this is what included images could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/images/";
            },},{id: "showcase-a-post-with-code",
          title: 'a post with code',
          description: "an example of a blog post with some code",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/code/";
            },},{id: "showcase-a-post-with-math",
          title: 'a post with math',
          description: "an example of a blog post with some math",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/math/";
            },},{id: "showcase-a-post-with-disqus-comments",
          title: 'a post with disqus comments',
          description: "an example of a blog post with disqus comments",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/disqus-comments/";
            },},{id: "showcase-a-post-with-twitter",
          title: 'a post with twitter',
          description: "an example of a blog post with twitter",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/twitter/";
            },},{id: "showcase-a-distill-style-blog-post",
          title: 'a distill-style blog post',
          description: "an example of a distill-style blog post and main elements",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/distill/";
            },},{id: "showcase-a-post-with-diagrams",
          title: 'a post with diagrams',
          description: "an example of a blog post with diagrams",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/diagrams/";
            },},{id: "showcase-a-post-with-redirect",
          title: 'a post with redirect',
          description: "you can also redirect to assets like pdf",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/redirect/";
            },},{id: "showcase-a-post-with-giscus-comments",
          title: 'a post with giscus comments',
          description: "an example of a blog post with giscus comments",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/giscus-comments/";
            },},{id: "showcase-a-post-with-table-of-contents",
          title: 'a post with table of contents',
          description: "an example of a blog post with table of contents",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/table-of-contents/";
            },},{id: "showcase-displaying-beautiful-tables-with-bootstrap-tables",
          title: 'displaying beautiful tables with Bootstrap Tables',
          description: "an example of how to use Bootstrap Tables",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/tables/";
            },},{id: "showcase-a-post-with-videos",
          title: 'a post with videos',
          description: "this is what included videos could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/videos/";
            },},{id: "showcase-a-post-with-audios",
          title: 'a post with audios',
          description: "this is what included audios could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/audios/";
            },},{id: "showcase-a-post-with-table-of-contents-on-a-sidebar",
          title: 'a post with table of contents on a sidebar',
          description: "an example of a blog post with table of contents on a sidebar",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/sidebar-table-of-contents/";
            },},{id: "showcase-a-post-with-custom-blockquotes",
          title: 'a post with custom blockquotes',
          description: "an example of a blog post with custom blockquotes",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/custom-blockquotes/";
            },},{id: "showcase-a-post-with-jupyter-notebook",
          title: 'a post with jupyter notebook',
          description: "an example of a blog post with jupyter notebook",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/jupyter-notebook/";
            },},{id: "showcase-a-post-with-bibliography",
          title: 'a post with bibliography',
          description: "an example of a blog post with bibliography",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/post-bibliography/";
            },},{id: "showcase-a-post-with-tikzjax",
          title: 'a post with TikZJax',
          description: "this is what included TikZ code could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/tikzjax/";
            },},{id: "showcase-a-post-with-chart-js",
          title: 'a post with chart.js',
          description: "this is what included chart.js code could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/chartjs/";
            },},{id: "showcase-a-post-with-echarts",
          title: 'a post with echarts',
          description: "this is what included echarts code could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/echarts/";
            },},{id: "showcase-a-post-with-geojson",
          title: 'a post with geojson',
          description: "this is what included geojson code could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/geojson-map/";
            },},{id: "showcase-a-post-with-vega-lite",
          title: 'a post with vega lite',
          description: "this is what included vega lite code could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/vega-lite/";
            },},{id: "showcase-a-post-with-advanced-image-components",
          title: 'a post with advanced image components',
          description: "this is what advanced image components could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/advanced-images/";
            },},{id: "showcase-a-post-with-code-diff",
          title: 'a post with code diff',
          description: "this is how you can display code diffs",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/code-diff/";
            },},{id: "showcase-a-post-with-pseudo-code",
          title: 'a post with pseudo code',
          description: "this is what included pseudo code could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/pseudocode/";
            },},{id: "showcase-a-post-that-can-be-cited",
          title: 'a post that can be cited',
          description: "this is what a post that can be cited looks like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/post-citation/";
            },},{id: "showcase-a-post-with-typograms",
          title: 'a post with typograms',
          description: "this is what included typograms code could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/typograms/";
            },},{id: "showcase-a-post-with-tabs",
          title: 'a post with tabs',
          description: "this is what included tabs in a post could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/tabs/";
            },},{id: "showcase-a-post-with-image-galleries",
          title: 'a post with image galleries',
          description: "this is what included image galleries could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/photo-gallery/";
            },},{id: "showcase-a-post-with-plotly-js",
          title: 'a post with plotly.js',
          description: "this is what included plotly.js code could look like",
          section: "Showcase",handler: () => {
              window.location.href = "/showcase/plotly/";
            },},{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/active-ai-reading", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
