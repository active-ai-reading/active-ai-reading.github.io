// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-papers",
        title: "Papers",
        description: "Every paper the course reads, latest week first, with everything the class wrote about it.",
        section: "Navigation",
        handler: () => {
          window.location.href = "/papers/";
        },
      },{id: "nav-posts",
        title: "Posts",
        description: "Critique, rewrite, visualize, and reimplement — explore everything the class has published across papers and roles.",
        section: "Navigation",
        handler: () => {
          window.location.href = "/posts/";
        },
      },{id: "nav-people",
        title: "People",
        description: "Contributors writing for Active AI Reading.",
        section: "Navigation",
        handler: () => {
          window.location.href = "/people/";
        },
      },{
    id: "course-schedule",
    title: "Schedule",
    description: "Weekly paper schedule and sign-up status",
    section: "Course",
    handler: () => { window.location.href = "/schedule/"; },
  },
  {
    id: "course-roles",
    title: "Roles &amp; tasks",
    description: "Weekly roles, tasks, and Write links",
    section: "Course",
    handler: () => { window.location.href = "/roles/"; },
  },
  {
    id: "course-guides",
    title: "Role guides",
    description: "Living student-written guides for each role",
    section: "Course",
    handler: () => { window.location.href = "/guides/"; },
  },
  {
    id: "course-how-to-post",
    title: "How to post",
    description: "Join, claim a task, and publish a post in 10 minutes",
    section: "Course",
    handler: () => { window.location.href = "/guide/"; },
  },{
        id: "post-posts-2027-copyedit-epiplexity-roey-magen",
        
          title: "✍️ When is a rule worth learning? Rewriting Section 3 for an... — Why rewriting data helps",
        
        description: "Writing Why Does Rewriting Pretraining Data Improve Generalization? roey-magen Roey Magen Making the connection between information theory, rewriting, and generalization clearer for an ML audience.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2027/copyedit-epiplexity-roey-magen/";
          
        },
      },{
        id: "post-posts-2026-critique-rewriting-pretraining-data",
        
          title: "🔬 Critique of Why Does Rewriting Pretraining Data Improve Generalization? — Why rewriting data helps",
        
        description: "Research skills Why Does Rewriting Pretraining Data Improve Generalization? Tomeratia Tomer Atia The question is excellent and the controls are better than usual, but the measure that carries the explanation comes out negative, and the matched control removes over half of the gain from fictional rewriting.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-rewriting-pretraining-data/";
          
        },
      },{
        id: "post-posts-2026-trending-diffusion-super-data-learners-tzlg",
        
          title: "🔭 Papers worth knowing this week - from Neurips 2026 — Diffusion LMs as data learners...",
        
        description: "Paper scouting Diffusion Language Models are Super Data Learners gilk717 Gil Karin Two standout NeurIPS 2026 LLM papers examining how looped Transformers maintain stable latent-space reasoning at test time and why on-policy self-distillation can degrade long-horizon thinking models.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-diffusion-super-data-learners-tzlg/";
          
        },
      },{
        id: "post-posts-2026-key-visual-rewriting-pretraining-data-meqx",
        
          title: "📊 Visualizing Core ideas — Why rewriting data helps",
        
        description: "Visualization Why Does Rewriting Pretraining Data Improve Generalization? gilk717 Gil Karin Model that answers 0.7% of two-hop questions correctly write useful practice examples for another model",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-rewriting-pretraining-data-meqx/";
          
        },
      },{
        id: "post-posts-2026-abstract-rewriting-pretraining-data-m0j2",
        
          title: "✍️ Rewriting the abstract of Why rewriting data helps — Why rewriting data helps",
        
        description: "Writing Why Does Rewriting Pretraining Data Improve Generalization? matan2001 How can simple text rewrites help a language model learn skills that the rewriting model itself lacks",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-rewriting-pretraining-data-m0j2/";
          
        },
      },{
        id: "post-posts-2026-teach-diffusion-super-data-learners-isql",
        
          title: "🧠 From Random Masks to Random Orders — Diffusion LMs as data learners...",
        
        description: "Learning to learn Diffusion Language Models are Super Data Learners Reuvenspitz A simple proof of the equivalence between masked diffusion and any-order autoregressive training, and what it tells us about data augmentation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-diffusion-super-data-learners-isql/";
          
        },
      },{
        id: "post-posts-2026-followups-diffusion-super-data-learners-leonicus",
        
          title: "🔬 Stacking the fixes, then routing by topic: two follow-ups on diffusion... — Diffusion LMs as data learners...",
        
        description: "Research skills Diffusion Language Models are Super Data Learners leonicus Measuring how much of the diffusion advantage AR recovers when noise and data augmentation are combined, and testing whether problems should be routed by how much training data their topic had.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-diffusion-super-data-learners-leonicus/";
          
        },
      },{
        id: "post-posts-2026-diffusion-parallel-sampling-reveal-order",
        
          title: "🔭 Diffusion models: parallel sampling and reveal order — Diffusion LMs as data learners...",
        
        description: "Paper scouting Diffusion Language Models are Super Data Learners roey-magen Roey Magen Two papers on what diffusion models can compute in parallel and how to choose which token to reveal next.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/diffusion-parallel-sampling-reveal-order/";
          
        },
      },{
        id: "post-posts-2026-critique-diffusion-super-data-learners-adam-gabet",
        
          title: "🔬 Who would ship a data-efficient diffusion LM? — Diffusion LMs as data learners...",
        
        description: "Research skills Diffusion Language Models are Super Data Learners AdamGabet Adam Gabet The crossover is real, but the paper stops at pretraining. Serving and post-training decide whether anyone uses it.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-diffusion-super-data-learners-adam-gabet/";
          
        },
      },{
        id: "post-posts-2026-compile-diffusion-super-data-learners-l8gy",
        
          title: "📣 Is this machine playing? A week in one page — Is this machine playing?",
        
        description: "Communicate to the world Is this machine playing? EylonKrause Eylon Krause A synthesis of the class's posts on machine play, written memory and knowledge transfer.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/compile-diffusion-super-data-learners-l8gy/";
          
        },
      },{
        id: "post-posts-2026-abstract-diffusion-super-data-learners-yak0v",
        
          title: "✍️ Rewriting the abstract — Diffusion LMs as data learners...",
        
        description: "Writing Diffusion Language Models are Super Data Learners yak0v Making the abstract readable to an unfamiliar reader.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-diffusion-super-data-learners-yak0v/";
          
        },
      },{
        id: "post-posts-2026-abstract-diffusion-super-data-learners-ug7h",
        
          title: "✍️ Rewriting the abstract of Diffusion LMs as data learners — Diffusion LMs as data learners...",
        
        description: "Writing Diffusion Language Models are Super Data Learners NicolasRW Nicolas Repeated training on a fixed dataset allows diffusion models to surpass autoregressive models",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-diffusion-super-data-learners-ug7h/";
          
        },
      },{
        id: "post-posts-2026-when-does-diffusion-beat-autoregression",
        
          title: "✍️ When Does Diffusion Beat Autoregression? — Diffusion LMs as data learners...",
        
        description: "Writing Diffusion Language Models are Super Data Learners yakovafgin Yakov Levi Afgin The original title leaves out autoregressive models, even though the comparison between the two model types is central to the paper.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/when-does-diffusion-beat-autoregression/";
          
        },
      },{
        id: "post-posts-2026-week-9-figures-crossover-highlighted",
        
          title: "📊 Figures 1-4 with the crossover highlighted — Diffusion LMs as data learners...",
        
        description: "Visualization Diffusion Language Models are Super Data Learners shachar731945 Shahar Avni Marking where diffusion overtakes AR in every panel shows the crossover claims hold clearly on HellaSwag, but much less on MMLU.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-9-figures-crossover-highlighted/";
          
        },
      },{
        id: "post-posts-2026-reimplement-diffusion-super-data-learners",
        
          title: "💻 Reimplementing the masking process: how much new signal does each epoch... — Diffusion LMs as data learners...",
        
        description: "Coding Diffusion Language Models are Super Data Learners Tomeratia Tomer Atia I reimplemented the corruption process of masked diffusion and counted, epoch by epoch, how many prediction problems are new for diffusion and for AR. No training needed, and it runs in 20 seconds.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-diffusion-super-data-learners/";
          
        },
      },{
        id: "post-posts-2026-redo-graph-diffusion-super-data-learners-3vrr",
        
          title: "📊 Rethinking figures 1-4 — Diffusion LMs as data learners...",
        
        description: "Visualization Diffusion Language Models are Super Data Learners TalSokolov Tal Sokolov Crossover profiling can improve.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-diffusion-super-data-learners-3vrr/";
          
        },
      },{
        id: "post-posts-2026-key-visual-diffusion-super-data-learners-0hfi",
        
          title: "📊 The core idea — Diffusion LMs as data learners...",
        
        description: "Visualization Diffusion Language Models are Super Data Learners sprinzak Danielle Sprinzak The paper’s main claim is about scarcity: when there is little unique text and it has to be repeated, diffusion language models...",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-diffusion-super-data-learners-0hfi/";
          
        },
      },{
        id: "post-posts-2026-key-points-diffusion-super-data-learners-ddcq",
        
          title: "✍️ The points that matter in Diffusion LMs as data learners — Diffusion LMs as data learners...",
        
        description: "Writing Diffusion Language Models are Super Data Learners your-github-username The key takeaways readers should walk away with, and where the paper buries them.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-points-diffusion-super-data-learners-ddcq/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-diffusion-super-data-learners-nzte",
        
          title: "🔭 Papers worth knowing this week — Diffusion LMs as data learners...",
        
        description: "Paper scouting Diffusion Language Models are Super Data Learners shaharOssy Shahar Ossy Two recent papers exploring how diffusion and autoregressive language models can benefit from each other.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-diffusion-super-data-learners-nzte/";
          
        },
      },{
        id: "post-posts-2026-diffusion-scarce-vs-plentiful-data",
        
          title: "📊 The core idea: diffusion wins when data is scarce, AR when... — Diffusion LMs as data learners...",
        
        description: "Visualization Diffusion Language Models are Super Data Learners liadber Liad Bercovitch The paper's main result in two small charts.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/diffusion-scarce-vs-plentiful-data/";
          
        },
      },{
        id: "post-posts-2026-critique-diffusion-super-data-learners-ilak",
        
          title: "🔬 Critique of Diffusion LMs as data learners — Diffusion LMs as data learners...",
        
        description: "Research skills Diffusion Language Models are Super Data Learners ayelet-seeman Ayelet Seeman Diffusion LMs really do keep improving on repeated data long after a same-recipe autoregressive model stalls, but the paper's claims about when and why rest on single, unannealed training runs read by eye, with noise it never measures.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-diffusion-super-data-learners-ilak/";
          
        },
      },{
        id: "post-posts-2026-reimplement-diffusion-super-data-learners-aam2",
        
          title: "💻 Reimplementing Figure 3 — Diffusion LMs as data learners...",
        
        description: "Coding Diffusion Language Models are Super Data Learners odedorenstein Oded Orenstein Recreated Figure 3 - an exact match, and the \"earlier crossover with larger models\" claim holds on HellaSwag but only partly on MMLU.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-diffusion-super-data-learners-aam2/";
          
        },
      },{
        id: "post-posts-2026-week9-authors-path",
        
          title: "🔬 The authors' path of Diffusion LMs as data learners — Diffusion LMs as data learners...",
        
        description: "Research skills Diffusion Language Models are Super Data Learners NathanAdda Nathan Adda Who are the first and last authors of this week's paper, and what were they working on before?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week9-authors-path/";
          
        },
      },{
        id: "post-posts-2026-the-reversal-curse-chenshani-droid",
        
          title: "🧠 The Reversal Curse: Why Learning Forward Is Not Enough — Diffusion LMs as data learners...",
        
        description: "Learning to learn Diffusion Language Models are Super Data Learners chenshani-droid Chen Shani How the language modeling objective affects knowledge retrieval, and why diffusion language models may help.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/the-reversal-curse-chenshani-droid/";
          
        },
      },{
        id: "post-posts-2026-teach-machine-playing-memory",
        
          title: "🧠 An agent can learn by keeping a notebook — Is this machine playing?",
        
        description: "Learning to learn Is this machine playing? EylonKrause Eylon Krause How written memory can improve an AI agent with fixed model weights, and how to test whether a note actually helps.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-machine-playing-memory/";
          
        },
      },{
        id: "post-posts-2026-reimplement-rewriting-value-recall",
        
          title: "💻 Reimplementing TinyLlama's value-replacement test — Why rewriting data helps",
        
        description: "Coding Why Does Rewriting Pretraining Data Improve Generalization? EylonKrause Eylon Krause I reconstructed the source-value recall experiment in Appendix D.2; its near-perfect reported accuracy did not reproduce with my prompts.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-rewriting-value-recall/";
          
        },
      },{
        id: "post-posts-2026-machine-playing-poster-chenshani-droid",
        
          title: "📣 Can AI Learn Through Play?: poster — Is this machine playing?",
        
        description: "Communicate to the world Is this machine playing? chenshani-droid Chen Shani A poster exploring self-directed exploration and memory-based learning in LLM agents.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/machine-playing-poster-chenshani-droid/";
          
        },
      },{
        id: "post-posts-2026-literature-diffusion-super-data-learners-idoravid",
        
          title: "🔬 Literature review - Diffusion Language Models are Super Data Learners — Diffusion LMs as data learners...",
        
        description: "Research skills Diffusion Language Models are Super Data Learners IdoRavid Ido Ravid Reviewing scaling laws, dataset reuse, and DLMs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-diffusion-super-data-learners-idoravid/";
          
        },
      },{
        id: "post-posts-2026-key-points-diffusion-super-data-learners-6k6j",
        
          title: "✍️ The points that matter in Diffusion LMs as data learners — Diffusion LMs as data learners...",
        
        description: "Writing Diffusion Language Models are Super Data Learners matan2001 The key takeaways readers should walk away with, and where the paper buries them.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-points-diffusion-super-data-learners-6k6j/";
          
        },
      },{
        id: "post-posts-2026-followups-diffusion-super-data-learners-shueyr",
        
          title: "🔬 Two follow-up experiments on diffusion language models — Diffusion LMs as data learners...",
        
        description: "Research skills Diffusion Language Models are Super Data Learners Shueyr Yehoshua Rothstein Testing whether more masks help diffusion models learn and whether prompt examples change when they overtake autoregressive models.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-diffusion-super-data-learners-shueyr/";
          
        },
      },{
        id: "post-posts-2026-what-happens-when-the-island-moves",
        
          title: "💻 What happens when the island moves? — Is this machine playing?",
        
        description: "Coding Is this machine playing? Reuvenspitz A small Mesa Island replication tests what written play experience carries over to a new layout.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/what-happens-when-the-island-moves/";
          
        },
      },{
        id: "post-posts-2026-trending-machine-playing-leonicus",
        
          title: "🔭 Papers worth knowing this week — Is this machine playing?",
        
        description: "Paper scouting Is this machine playing? leonicus Two trending papers on whether agents can improve through autonomous experimentation, and whether they can improve the process of improvement itself.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-machine-playing-leonicus/";
          
        },
      },{
        id: "post-posts-2026-trending-machine-playing-53lv",
        
          title: "🔭 Papers worth knowing this week — Muon vs AdamW after fine-tuning...",
        
        description: "Paper scouting Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap dan223322 Two papers challenge conventional wisdom about optimizer selection across LLM pretraining and fine-tuning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-machine-playing-53lv/";
          
        },
      },{
        id: "post-posts-2026-teach-machine-playing-ivu1",
        
          title: "🧠 When Benchmark Scores Can't Be Trusted — Is this machine playing?",
        
        description: "Learning to learn Is this machine playing? odedorenstein Oded Orenstein Why benchmark contamination can inflate LLM evaluation scores and how we can detect it.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-machine-playing-ivu1/";
          
        },
      },{
        id: "post-posts-2026-reimplement-machine-playing-7dbm",
        
          title: "💻 To Piano: Is This Machine Playing My Game? — Is this machine playing?",
        
        description: "Coding Is this machine playing? shaharOssy Shahar Ossy Exploring play and coding with Eko in a piano game I developed.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-machine-playing-7dbm/";
          
        },
      },{
        id: "post-posts-2026-redo-graph-machine-playing-6muk",
        
          title: "📊 Visualizing how agents develop different behavioral histories — Is this machine playing?",
        
        description: "Visualization Is this machine playing? NicolasRW Nicolas Agents starting from identical initial conditions develop different patterns.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-machine-playing-6muk/";
          
        },
      },{
        id: "post-posts-2026-compile-machine-playing",
        
          title: "📣 Week 8 in one page: Is this machine playing? — Is this machine playing?",
        
        description: "Communicate to the world Is this machine playing? ItamarFruchter Itamar An AI agent left on an island with no task learns things that help it later. This week's posts question whether that counts as play and propose experiments that would test their doubts.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/compile-machine-playing/";
          
        },
      },{
        id: "post-posts-2026-compile-machine-playing-adam",
        
          title: "📣 Week 8 in one page: the agents learned, but did they... — Is this machine playing?",
        
        description: "Communicate to the world Is this machine playing? AdamGabet Adam Gabet The paper, what we wrote, and where our posts disagree, in a five-minute read.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/compile-machine-playing-adam/";
          
        },
      },{
        id: "post-posts-2026-abstract-machine-playing-fhj9",
        
          title: "✍️ Rewriting the abstract of Is this machine playing? — Is this machine playing?",
        
        description: "Writing Is this machine playing? golombi What happens when an AI agent is given a world to explore but no task to complete?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-machine-playing-fhj9/";
          
        },
      },{
        id: "post-posts-2026-trending-machine-playing",
        
          title: "🔭 Papers worth knowing this week — Is this machine playing?",
        
        description: "Paper scouting Is this machine playing? liadber Liad Bercovitch Two trending papers on coding agents that build worlds and decide for themselves.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-machine-playing/";
          
        },
      },{
        id: "post-posts-2026-teach-machine-playing-burghardt-criteria",
        
          title: "🧠 How biologists decide that an animal is playing, and what that... — Is this machine playing?",
        
        description: "Learning to learn Is this machine playing? Tomeratia Tomer Atia Burghardt's five criteria for play, in five minutes, and the one criterion this week's paper never tests.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-machine-playing-burghardt-criteria/";
          
        },
      },{
        id: "post-posts-2026-teach-machine-playing-03d1",
        
          title: "🧠 How curiosity drives exploration — Is this machine playing?",
        
        description: "Learning to learn Is this machine playing? TalSokolov Tal Sokolov And does curiosity have to be instructed?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-machine-playing-03d1/";
          
        },
      },{
        id: "post-posts-2026-social-muon-adamw-finetuning-gap-na",
        
          title: "📣 Muon vs AdamW after fine-tuning in a thread — Muon vs AdamW after fine-tuning...",
        
        description: "Communicate to the world Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap NathanAdda Nathan Adda An X thread on the course account about \"Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap\".",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/social-muon-adamw-finetuning-gap-na/";
          
        },
      },{
        id: "post-posts-2026-machine-play-memory-transfer-roey-magen",
        
          title: "💻 Can knowledge learned in one world help in another? — Is this machine playing?",
        
        description: "Coding Is this machine playing? roey-magen Roey Magen I tested whether physics notes from an agent’s exploration could help a fresh agent solve a throwing task in a new environment.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/machine-play-memory-transfer-roey-magen/";
          
        },
      },{
        id: "post-posts-2026-literature-machine-playing-727s",
        
          title: "🔬 Literature review of Is this machine playing? — Is this machine playing?",
        
        description: "Research skills Is this machine playing? sprinzak Danielle Sprinzak The paper joins classical play theory with LLM-agent research, and what it adds is a test of whether an agent with no task and no reward still plays.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-machine-playing-727s/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-machine-playing-shueyr",
        
          title: "🔭 What should an agent remember after playing? — Is this machine playing?",
        
        description: "Paper scouting Is this machine playing? Shueyr Yehoshua Rothstein Two recent papers on how agents learn from experience and whether their memories guide their decisions.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-machine-playing-shueyr/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-machine-playing-lv72",
        
          title: "🔭 Papers worth knowing this week — Is this machine playing?",
        
        description: "Paper scouting Is this machine playing? yak0v Two recent papers on what makes an agent explore.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-machine-playing-lv72/";
          
        },
      },{
        id: "post-posts-2026-critique-machine-playing-1gtg",
        
          title: "🔬 Critique of Is this machine playing? — Is this machine playing?",
        
        description: "Research skills Is this machine playing? ohad-agadi ohad Yes, but is it really playing?.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-machine-playing-1gtg/";
          
        },
      },{
        id: "post-posts-2026-abstract-machine-playing-mbt",
        
          title: "✍️ Rewriting the abstract of Is this machine playing? — Is this machine playing?",
        
        description: "Writing Is this machine playing? MatanBarTov Matan Bar Tov The paper's most surprising result is not that AI agents appear to play, but that their spontaneous exploration produces reusable knowledge. Here is a version that emphasizes this finding.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-machine-playing-mbt/";
          
        },
      },{
        id: "post-posts-2026-week-8-machine-playing-critique",
        
          title: "🔬 Critique of machine-playing — Is this machine playing?",
        
        description: "Research skills Is this machine playing? shachar731945 Shahar Avni Machine Playing overexagerates its conclusions and hides key details in the model's ability to have actual self-paly",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-8-machine-playing-critique/";
          
        },
      },{
        id: "post-posts-2026-key-visual-machine-playing-efpl",
        
          title: "📊 Can an AI Learn by Playing? — Is this machine playing?",
        
        description: "Visualization Is this machine playing? deamir Amir Deitch Explore Eko’s island, erase one of its notes, and predict whether forgetting will help or hurt.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-machine-playing-efpl/";
          
        },
      },{
        id: "post-posts-2026-coding-machine-playing",
        
          title: "💻 Reimplementing the memory intervention experiment — Is this machine playing?",
        
        description: "Coding Is this machine playing? achi-or Achi-Or reimplemented memory erasing (with some compute relaxations)",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/coding-machine-playing/";
          
        },
      },{
        id: "post-posts-2026-critique-shniki",
        
          title: "🔬 Is this paper too long for no reason? — Is this machine playing?",
        
        description: "Research skills Is this machine playing? shniki Shani Maor A critique about 'Is this machine playing?'.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-shniki/";
          
        },
      },{
        id: "post-posts-2026-authors-machine-playing-2xt8",
        
          title: "🔬 The authors' path of Is this machine playing? — Is this machine playing?",
        
        description: "Research skills Is this machine playing? matan2001 three reaserch path combined into one",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/authors-machine-playing-2xt8/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-muon-adamw-finetuning-gap-ao3i",
        
          title: "🔭 What Else Matters for the Fine-Tuning Gap? — Muon vs AdamW after fine-tuning...",
        
        description: "Paper scouting Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap Reuvenspitz Two recent papers revisit forgetting and plasticity through update geometry and the design of adaptation experiments.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-muon-adamw-finetuning-gap-ao3i/";
          
        },
      },{
        id: "post-posts-2026-social-muon-adamw-finetuning-gap",
        
          title: "📣 Lower pretraining loss, better fine-tuning? — Muon vs AdamW after fine-tuning...",
        
        description: "Communicate to the world Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap roey-magen Roey Magen Four social media versions of a surprising result: more pretraining data can reverse Muon's advantage over AdamW.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/social-muon-adamw-finetuning-gap/";
          
        },
      },{
        id: "post-posts-2026-soap-a-better-coordinate-system",
        
          title: "🧠 SOAP: What if Adam worked in a better coordinate system? — Muon vs AdamW after fine-tuning...",
        
        description: "Learning to learn Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap Shueyr Yehoshua Rothstein A 45-degree rotation explains how SOAP uses gradient correlations to decide how much to move in each direction.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/soap-a-better-coordinate-system/";
          
        },
      },{
        id: "post-posts-2026-reimplement-figure-7a-muon",
        
          title: "💻 Does a Higher MSR Predict Better Resistance to Noise? — Muon vs AdamW after fine-tuning...",
        
        description: "Coding Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap chanoch1234 Chanoch Baranes I reimplemented Figure 7(a) and tested whether MSR predicts how much weight noise a model can tolerate.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-figure-7a-muon/";
          
        },
      },{
        id: "post-posts-2026-reimplement-muon-adamw-dimension-sweep",
        
          title: "💻 Does Embedding Dimension Affect the One-Step MSR Crossover? — Muon vs AdamW after fine-tuning...",
        
        description: "Coding Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap chenshani-droid Chen Shani Investigating how embedding dimension affects the one-step MSR comparison between GD, Muon and AdamW.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-muon-adamw-dimension-sweep/";
          
        },
      },{
        id: "post-posts-2026-muon-adamw-abstract-yakovafgin",
        
          title: "✍️ When AdamW overtakes Muon after fine-tuning — Muon vs AdamW after fine-tuning...",
        
        description: "Writing Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap yakovafgin Yakov Levi Afgin How much pretraining data does it take for AdamW to overtake Muon?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/muon-adamw-abstract-yakovafgin/";
          
        },
      },{
        id: "post-posts-2026-key-visual-muon-adamw-finetuning-gap-itamarfruchter",
        
          title: "📊 Three ways downhill: building intuition for SGD, AdamW and Muon — Muon vs AdamW after fine-tuning...",
        
        description: "Visualization Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap ItamarFruchter Itamar Throw balls on loss landscapes and watch SGD, AdamW and Muon hop down step by step, then train a 2×2 weight matrix to see what real Muon does that a 2-D map can't show.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-muon-adamw-finetuning-gap-itamarfruchter/";
          
        },
      },{
        id: "post-posts-2026-follow-ups-muon-adamw-finetuning-gap-achior",
        
          title: "🔬 follow-ups of Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap — Muon vs AdamW after fine-tuning...",
        
        description: "Research skills Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap achi-or Achi-Or Follow-ups worth doing Where is the fragility located? The paper shows muon creates more forgetting than adamw (for the relevant TPR), we...",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/follow-ups-muon-adamw-finetuning-gap-achior/";
          
        },
      },{
        id: "post-posts-2026-figure-2-redrawn",
        
          title: "📊 A better Figure 2: bigger models hand the win to AdamW... — Muon vs AdamW after fine-tuning...",
        
        description: "Visualization Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap liadber Liad Bercovitch One chart that shows at a glance what the four original panels say together.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/figure-2-redrawn/";
          
        },
      },{
        id: "post-posts-2026-extras-muon-adamw-finetuning-gap-adam-gabet",
        
          title: "📣 Muon vs AdamW Explainer Video — Muon vs AdamW after fine-tuning...",
        
        description: "Communicate to the world Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap AdamGabet Adam Gabet A 6-minute narrated explainer on why AdamW overtakes Muon after fine-tuning as pretraining data grows.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/extras-muon-adamw-finetuning-gap-adam-gabet/";
          
        },
      },{
        id: "post-posts-2026-reducing-forgetting-in-muon-through-momentum-reset",
        
          title: "🧠 Reducing Forgetting in Muon Through Momentum Reset — Muon vs AdamW after fine-tuning...",
        
        description: "Learning to learn Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap NettaShemesh103 Netta Shemesh How Muon's stale momentum contributes to forgetting and why a simple momentum reset can help preserve previously learned knowledge.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/Reducing-Forgetting-in-Muon-Through-Momentum-Reset/";
          
        },
      },{
        id: "post-posts-2026-extras-muon-adamw-finetuning-gap-3ruu",
        
          title: "📣 Muon vs AdamW after fine-tuning: poster — Muon vs AdamW after fine-tuning...",
        
        description: "Communicate to the world Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap NicolasRW Nicolas A poster summarizing the main results.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/extras-muon-adamw-finetuning-gap-3ruu/";
          
        },
      },{
        id: "post-posts-2026-literature-muon-adamw-finetuning-gap-ac59",
        
          title: "🔬 Literature review of Muon vs AdamW after fine-tuning — Muon vs AdamW after fine-tuning...",
        
        description: "Research skills Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap matan2001 4 crucial topics that precede the article",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-muon-adamw-finetuning-gap-ac59/";
          
        },
      },{
        id: "post-posts-2026-redo-graph-muon-adamw-finetuning-gap-idoravid",
        
          title: "📊 A better Figure 4 — Muon vs AdamW after fine-tuning...",
        
        description: "Visualization Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap IdoRavid Ido Ravid Putting GD and Muon on one ratio scale shows where each measure flips, and that they don't flip together.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-muon-adamw-finetuning-gap-idoravid/";
          
        },
      },{
        id: "post-posts-2026-authors-path-muon-adamw-finetuning-gap-yak0v",
        
          title: "🔬 The authors' path: pretraining for post-training — Muon vs AdamW after fine-tuning...",
        
        description: "Research skills Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap yak0v How the Muon-AdamW paper continues a line of work from Aditi Raghunathan's group at CMU on why the best pretrained model is not always the easiest one to fine-tune.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/authors-path-muon-adamw-finetuning-gap-yak0v/";
          
        },
      },{
        id: "post-posts-2026-trending-muon-adamw-finetuning-gap-7dsq",
        
          title: "🔭 When does Muon have the edge? — Muon vs AdamW after fine-tuning...",
        
        description: "Paper scouting Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap deamir Amir Deitch Two recent papers look at why Muon can speed up pretraining and how a Muon variant performs during fine-tuning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-muon-adamw-finetuning-gap-7dsq/";
          
        },
      },{
        id: "post-posts-2026-reimplement-muon-adamw-finetuning-gap-4d-golombi",
        
          title: "💻 Reimplementing Figure 4d: One-step margin-to-spread ratio — Muon vs AdamW after fine-tuning...",
        
        description: "Coding Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap golombi Reproduced the crossover from Muon to gradient descent. All 20 seeds favored Muon at four facts per dimension and gradient descent at five.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-muon-adamw-finetuning-gap-4d-golombi/";
          
        },
      },{
        id: "post-posts-2026-critique-muon-adamw-finetuning-gap-4r7v",
        
          title: "🔬 Critique of Muon vs AdamW after fine-tuning — Muon vs AdamW after fine-tuning...",
        
        description: "Research skills Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap TalSokolov Tal Sokolov Extensive empirical evidence that Muon's pretraining advantage reverses at fine-tuning, but the GD-based theory might not fully explain the gap.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-muon-adamw-finetuning-gap-4r7v/";
          
        },
      },{
        id: "post-posts-2026-reimplement-muon-adamw-finetuning-gap-dw9i",
        
          title: "💻 Reimplementing MSR experiment — Muon vs AdamW after fine-tuning...",
        
        description: "Coding Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap ohad-agadi ohad A simpliefied associative-memory experiment reproduces the results of the paper.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-muon-adamw-finetuning-gap-dw9i/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-muon-adamw-finetuning-gap",
        
          title: "🔭 Optimizer gains that do not survive the next stage: three recent... — Muon vs AdamW after fine-tuning...",
        
        description: "Paper scouting Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap Tomeratia Tomer Atia Three November 2026 papers that, like this week's, find that what an optimizer buys you in pretraining can vanish or flip later.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-muon-adamw-finetuning-gap/";
          
        },
      },{
        id: "post-posts-2026-week-7-muon-all-learning",
        
          title: "🧠 Discarding the low singular values to improve Muon's speed — Muon vs AdamW after fine-tuning...",
        
        description: "Learning to learn Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap shachar731945 Shahar Avni Muon scales even tiny singular values to one. Preserving only the larger ones can reduce computation while preserving performance.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-7-muon-all-learning/";
          
        },
      },{
        id: "post-posts-2026-extras-muon-adamw-finetuning-gap-y6tf",
        
          title: "📣 Muon vs AdamW after fine-tuning: poster — Muon vs AdamW after fine-tuning...",
        
        description: "Communicate to the world Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap gilk717 Gil Karin Communicating the core ideas of Muon vs AdamW after fine-tuning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/extras-muon-adamw-finetuning-gap-y6tf/";
          
        },
      },{
        id: "post-posts-2026-reimplement-muon-adamw-finetuning-gap-30uc",
        
          title: "💻 Reimplementing the margin-to-spread ratio of GD and Muon — Muon vs AdamW after fine-tuning...",
        
        description: "Coding Pretraining Data Scale Reverses the Muon-AdamW Fine-Tuning Gap EylonKrause Eylon Krause I reimplemented the linear associative memory of Section 4: the one-step result (Theorem 4.2) matches the paper closely, the extended-training result does not.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-muon-adamw-finetuning-gap-30uc/";
          
        },
      },{
        id: "post-posts-2026-reimplement-llm-jepa-eos",
        
          title: "💻 LLM-JEPA's doesn't know when to stop — LLM-JEPA",
        
        description: "Coding LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures ItamarFruchter Itamar I reran the official code to read its hidden JEPA positions with a logit lens. The regex gain comes mostly from the baseline not stopping, because the official code never trains the end-of-turn token. Training it lets plain fine-tuning catch up.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-llm-jepa-eos/";
          
        },
      },{
        id: "post-posts-2026-teach-llm-jepa-representation-collapse",
        
          title: "🧠 Representation Collapse: When a Perfect Loss Means a Useless Model — LLM-JEPA",
        
        description: "Learning to learn LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures MatanBarTov Matan Bar Tov Understanding why learning in embedding space can lead to trivial solutions and how modern self-supervised learning methods prevent them.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-llm-jepa-Representation_Collapse/";
          
        },
      },{
        id: "post-posts-2026-teach-llm-jepa-1pxl",
        
          title: "🧠 Representation Collapse: When a Perfect Loss Means Nothing Was Learned — LLM-JEPA",
        
        description: "Learning to learn LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures golombi Why predicting embeddings can lead to trivial solutions and how different learning methods deal with this problem.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-llm-jepa-1pxl/";
          
        },
      },{
        id: "post-posts-2026-scouting-week6-na",
        
          title: "🔭 Interesting papers that came out 3 days ago! — LLM-JEPA",
        
        description: "Paper scouting LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures NathanAdda Nathan Adda AI agents beat the experts at research, AI ghost-reviewers get caught, and LLMs learn to tidy up their own memory.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/scouting-week6-NA/";
          
        },
      },{
        id: "post-posts-2026-llm-jepa-three-minute-video",
        
          title: "🧠 How a three-minute video helped me understand LLM-JEPA — LLM-JEPA",
        
        description: "Learning to learn LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures chanoch1234 Chanoch Baranes A visual example that helped me understand what LLM-JEPA predicts during training.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/llm-jepa-three-minute-video/";
          
        },
      },{
        id: "post-posts-2026-llm-jepa-custom-attention-mask",
        
          title: "💻 Reimplementing the LLM-JEPA Custom Attention Mask — LLM-JEPA",
        
        description: "Coding LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures NettaShemesh103 Netta Shemesh Reimplementing the block-causal attention mask and verifying that it prevents information leakage between text and code representations.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/llm-jepa-custom-attention-mask/";
          
        },
      },{
        id: "post-posts-2026-literature-llm-jepa",
        
          title: "🔬 Literature review of the idea, not just the next token — LLM-JEPA",
        
        description: "Research skills LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures liadber Liad Bercovitch A literature review of LLM-JEPA.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-llm-jepa/";
          
        },
      },{
        id: "post-posts-2026-key-points-llm-jepa-adam-gabet",
        
          title: "✍️ The points that matter in LLM-JEPA — LLM-JEPA",
        
        description: "Writing LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures AdamGabet Adam Gabet LLM-JEPA gets more accuracy for the same compute and a better organized latent space, but mostly on paired text-code data.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-points-llm-jepa-adam-gabet/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-llm-jepa-43bm-adam",
        
          title: "🔭 Papers worth knowing this week — LLM-JEPA",
        
        description: "Paper scouting LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures AdamJaber03 Adam Gaber More JEPAs in Language and looped transformer distiliation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-llm-jepa-43bm-adam/";
          
        },
      },{
        id: "post-posts-2026-followups-llm-jepa-qkhy",
        
          title: "🔬 Follow-ups of LLM-JEPA — LLM-JEPA",
        
        description: "Research skills LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures shaharOssy Shahar Ossy Two experiments to explore whether LLM-JEPA helps models develop better understanding rather than simply improving accuracy.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-llm-jepa-qkhy/";
          
        },
      },{
        id: "post-posts-2026-critique-llm-jepa-chenshani",
        
          title: "🔬 Critique of LLM-JEPA: Better Representations or Better Regularization? — LLM-JEPA",
        
        description: "Research skills LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures chenshani-droid Chen Shani Examining whether improved performance reflects better semantic representations or an additional regularization effect.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-llm-jepa-chenshani/";
          
        },
      },{
        id: "post-posts-2026-critique-llm-jepa-8leq",
        
          title: "🔬 Critique of When Forgetting is Not Catastrophic: On the Mechanics of... — Spurious forgetting",
        
        description: "Research skills When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting dan22333 A sharp, well-controlled mechanistic result I would accept, but it stops at factual recall and never connects its irreversible \"drift\" term to the plasticity-loss literature where it belongs.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-llm-jepa-8leq/";
          
        },
      },{
        id: "post-posts-2026-copyedit-llm-jepa-9ucd",
        
          title: "✍️ Rewriting the abstract of LLM-JEPA — LLM-JEPA",
        
        description: "Writing LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures dan22333 The abstract spends five sentences clearing its throat before telling you what it did — here's a version that leads with the finding, the mechanism, and a number.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-llm-jepa-9ucd/";
          
        },
      },{
        id: "post-posts-2026-abstract-llm-jepa-roey-magen",
        
          title: "✍️ Making the LLM-JEPA abstract clearer — LLM-JEPA",
        
        description: "Writing LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures roey-magen Roey Magen Introduce JEPA, make its application to language concrete, and clarify what the experiments show.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-llm-jepa-roey-magen/";
          
        },
      },{
        id: "post-posts-2026-week-6-copyedit-section-3-1",
        
          title: "✍️ Copyediting LLM-JEPA's 3.1 section — LLM-JEPA",
        
        description: "Writing LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures shachar731945 Shahar Avni Simpler explanation of the LLM-JEPA main points",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-6-copyedit-section-3-1/";
          
        },
      },{
        id: "post-posts-2026-compile-spurious-forgetting",
        
          title: "📣 Week 5 in one page: Spurious Forgetting — Spurious forgetting",
        
        description: "Communicate to the world When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting sprinzak Danielle Sprinzak Our focus points from a paper on when forgetting during finetuning is not catastrophic.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/compile-spurious-forgetting/";
          
        },
      },{
        id: "post-posts-2026-compile-llm-jepa-k9fk",
        
          title: "📣 Week 6 in one page: LLM-JEPA — LLM-JEPA",
        
        description: "Communicate to the world LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures Reuvenspitz How LLM-JEPA works, what it might be learning, and a reproduction in which the regex gain disappears once the baseline learns to stop.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/compile-llm-jepa-k9fk/";
          
        },
      },{
        id: "post-posts-2026-abstract-llm-jepa-7vhf",
        
          title: "✍️ Rewriting the abstract of LLM-JEPA — LLM-JEPA",
        
        description: "Writing LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures sprinzak Danielle Sprinzak What I changed and why The original abstract was good overall and conveyed the main message clearly. I added a brief explanation...",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-llm-jepa-7vhf/";
          
        },
      },{
        id: "post-posts-2026-reimplement-llm-jepa-figure-3",
        
          title: "💻 Does learning to write a regex also align its embedding? — LLM-JEPA",
        
        description: "Coding LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures Shueyr Yehoshua Rothstein A CPU reimplementation of Figure 3’s training-loss comparison on NL-RX-SYNTH.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-llm-jepa-figure-3/";
          
        },
      },{
        id: "post-posts-2026-trending-llm-jepa-zu30",
        
          title: "🔭 Papers worth knowing this week — LLM-JEPA",
        
        description: "Paper scouting LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures matan2001 two papers ont the use of hidden representation on the training.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-llm-jepa-zu30/";
          
        },
      },{
        id: "post-posts-2026-social-spurious-forgetting-ma4n",
        
          title: "📣 Spurious Forgetting in a thread — Spurious forgetting",
        
        description: "Communicate to the world When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting shaharOssy Shahar Ossy An eight-post X thread presenting the paper's findings, student experiments, visualizations, and research questions.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/social-spurious-forgetting-ma4n/";
          
        },
      },{
        id: "post-posts-2026-llm-jepa-poster",
        
          title: "📣 Can predicting an answer’s representation help a language model generate better... — LLM-JEPA",
        
        description: "Communicate to the world LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures yakovafgin Yakov Levi Afgin This poster explains how LLM-JEPA trains a language model to predict both the next token and a vector representing the answer.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/llm-jepa-poster/";
          
        },
      },{
        id: "post-posts-2026-abstract-llm-jepa",
        
          title: "✍️ New abstract for LLM-JEPA — LLM-JEPA",
        
        description: "Writing LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures IdoRavid Ido Ravid reframing the novel contributions of the paper",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-llm-jepa/";
          
        },
      },{
        id: "post-posts-2026-critique-llm-jepa-7iiv",
        
          title: "🔬 Critique of LLM-JEPA: LARGE LANGUAGE MODELS MEET JOINT EMBEDDING PREDICTIVE ARCHITECTURES... — LLM-JEPA",
        
        description: "Research skills LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures deamir Amir Deitch Necessity of JEPA-loss via Fig 3 is flawed; effect of different k values unclear",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-llm-jepa-7iiv/";
          
        },
      },{
        id: "post-posts-2026-trending-llm-jepa-w6td",
        
          title: "🔭 Papers worth knowing this week — LLM-JEPA",
        
        description: "Paper scouting LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures shniki Shani Maor Two recent and trending papers about JEPA.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-llm-jepa-w6td/";
          
        },
      },{
        id: "post-posts-2026-reimplement-spurious-forgetting-biography-wording",
        
          title: "💻 Does the wording of new facts change spurious forgetting? Rerunning Figure... — Spurious forgetting",
        
        description: "Coding When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting leonicus Starting from the paper's Figure 1 Transformer, I fine-tuned on the same new facts in two wordings, shared templates and short dossier entries. The wording changed the forgetting curve, but in opposite directions depending on where the answers come from.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-spurious-forgetting-biography-wording/";
          
        },
      },{
        id: "post-posts-2026-communication-x-post",
        
          title: "📣 When Forgetting Is Not Catastrophic X post — Spurious forgetting",
        
        description: "Communicate to the world When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting NettaShemesh103 Netta Shemesh X posts for \"When Forgetting Is Not Catastrophic\"",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/communication-X-post/";
          
        },
      },{
        id: "post-posts-2026-a-better-figure-3-spurious-forgetting",
        
          title: "📊 The core idea: a shortcut that helps, until it hurts — Spurious forgetting",
        
        description: "Visualization When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting Reuvenspitz Why old facts vanish and come back without retraining, in one picture: a shortcut that helps the new facts, until it hurts them.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/a-better-figure-3-spurious-forgetting/";
          
        },
      },{
        id: "post-posts-2026-scouting-not-trendding-spurious-forgetting",
        
          title: "🔭 Suppressed, not erased, and automatic soundness check — Spurious forgetting",
        
        description: "Paper scouting When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting achi-or Achi-Or A probe finds edited facts still readable inside the model, plus one trending paper I kept anyway: an AI reviewer trained to judge soundness.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/scouting-not-trendding-spurious-forgetting/";
          
        },
      },{
        id: "post-posts-2026-redo-graph-spurious-forgetting-s2ol-adamg",
        
          title: "📊 A better Figure 1 — Spurious forgetting",
        
        description: "Visualization When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting AdamJaber03 Adam Gaber removing redundancy.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-spurious-forgetting-s2ol-adamg/";
          
        },
      },{
        id: "post-posts-2026-key-visual-spurious-forgetting-otlt",
        
          title: "📊 A better Figure 1 — Spurious forgetting",
        
        description: "Visualization When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting odedorenstein Oded Orenstein The new figure is easier to read and understand because it follows the conventional left-to-right reading direction.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-spurious-forgetting-otlt/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-spurious-forgetting-glmf",
        
          title: "🔭 Papers worth knowing this week — Spurious forgetting",
        
        description: "Paper scouting When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting ohad-agadi ohad A single-line optimizer adjustment may serve as the primary defense against catastrophic forgetting.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-spurious-forgetting-glmf/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-spurious-forgetting-4vdo",
        
          title: "🔭 Trending papers on forgetting in finetuning — Spurious forgetting",
        
        description: "Paper scouting When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting EylonKrause Eylon Krause Five recent papers, not cited by this week's paper and ranked by Hugging Face upvotes per day, on when knowledge lost in finetuning is really gone.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-spurious-forgetting-4vdo/";
          
        },
      },{
        id: "post-posts-2026-extras-jepa-llm",
        
          title: "📣 JEPA-LLM Explainer Video — LLM-JEPA",
        
        description: "Communicate to the world LLM-JEPA: Large Language Models Meet Joint Embedding Predictive Architectures achi-or Achi-Or Video explainer for JEPA-LLM.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/extras-jepa-llm/";
          
        },
      },{
        id: "post-posts-2026-critique-spurious-forgetting-chanoch1234",
        
          title: "🔬 Why did OLMo recover old facts in only one experiment? — Spurious forgetting",
        
        description: "Research skills When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting chanoch1234 Chanoch Baranes A critique of what the two OLMo training runs tell us about recovery and how to test the explanation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-spurious-forgetting-chanoch1234/";
          
        },
      },{
        id: "post-posts-2026-better-figure-3-spurious-forgetting-yak0v",
        
          title: "📊 A better Figure 3 — Spurious forgetting",
        
        description: "Visualization When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting yak0v A schematic of the three phases of finetuning, with and without normalization, showing where the old and the new facts land and which ones are answered.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/better-figure-3-spurious-forgetting-yak0v/";
          
        },
      },{
        id: "post-posts-2026-trending-spurious-forgetting",
        
          title: "🔭 Papers worth knowing this week — Spurious forgetting",
        
        description: "Paper scouting When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting MatanBarTov Matan Bar Tov Two recent papers exploring how language models can acquire new knowledge while preserving previously learned capabilities.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-spurious-forgetting/";
          
        },
      },{
        id: "post-posts-2026-trending-spurious-forgetting-wge3",
        
          title: "🔭 Papers worth knowing this week — Spurious forgetting",
        
        description: "Paper scouting When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting dan22333 A run of trending papers keeps finding the same thing — a lot of what we call \"training\" turns out to be one shift in activations or weights, plus a clean attention-architecture conversion that lands next to our MSAR read.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-spurious-forgetting-wge3/";
          
        },
      },{
        id: "post-posts-2026-social-spurious-forgetting-l0t7",
        
          title: "📣 Multi-Stream Attention Residuals in a thread — Multi-stream attention residuals",
        
        description: "Communicate to the world Multi-Stream Attention Residuals dan22333 Social media posts for MSAR (Multi-Stream Attention Residuals), the paper that reframes the residual stream as multi-head attention over depth.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/social-spurious-forgetting-l0t7/";
          
        },
      },{
        id: "post-posts-2026-followups-spurious-forgetting-chenshani-droid",
        
          title: "🔬 3 Follow-Ups: Understanding and Preventing Spurious Forgetting — Spurious forgetting",
        
        description: "Research skills When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting chenshani-droid Chen Shani Exploring how semantic structure, learned abilities, and training dynamics influence spurious forgetting.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-spurious-forgetting-chenshani-droid/";
          
        },
      },{
        id: "post-posts-2026-extras-spurious-forgetting-75lv",
        
          title: "📣 Applying AIDA for Communication — Spurious forgetting",
        
        description: "Communicate to the world When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting shniki Shani Maor What's AIDA and how can we use it to improve course communication. Including a Canva template.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/extras-spurious-forgetting-75lv/";
          
        },
      },{
        id: "post-posts-2026-copyedit-spurious-forgetting-8vno",
        
          title: "✍️ Rewriting Section 2 - Forgetting that undoes itself — Spurious forgetting",
        
        description: "Writing When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting TalSokolov Tal Sokolov What I changed and why Mainly the ordering: setting first, then each finetuning set with its outcome, then the evidence and leading...",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-spurious-forgetting-8vno/";
          
        },
      },{
        id: "post-posts-2026-teach-spurious-forgetting-q0l2",
        
          title: "🧠 Transformer Feed-Forward Layers Store Memories — Spurious forgetting",
        
        description: "Learning to learn When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting NicolasRW Nicolas How feed-forward layers store and retrieve learned associations.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-spurious-forgetting-q0l2/";
          
        },
      },{
        id: "post-posts-2026-spurious-forgetting-authors-path-yakovafgin",
        
          title: "🔬 The authors’ path — Spurious forgetting",
        
        description: "Research skills When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting yakovafgin Yakov Levi Afgin How Vedant Palit’s work on interpretability and Bernhard Schölkopf’s research on causality connect to spurious forgetting.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/spurious-forgetting-authors-path-yakovafgin/";
          
        },
      },{
        id: "post-posts-2026-spurious-forgetting-authors-path-shueyr",
        
          title: "🔬 The authors’ path: Spurious forgetting — Spurious forgetting",
        
        description: "Research skills When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting Shueyr Yehoshua Rothstein How the authors’ research on mechanistic interpretability, representation learning, and learning dynamics connects to spurious forgetting.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/spurious-forgetting-authors-path-Shueyr/";
          
        },
      },{
        id: "post-posts-2026-social-spurious-forgetting-k0dv",
        
          title: "📣 Tokenization survey in a thread — Tokenization survey",
        
        description: "Communicate to the world Tokenization: A Survey for Modern NLP golombi Social media posts for tokenization survey.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/social-spurious-forgetting-k0dv/";
          
        },
      },{
        id: "post-posts-2026-redo-graph-spurious-forgetting-9xtc",
        
          title: "📊 A better Figure 5 — Spurious forgetting",
        
        description: "Visualization When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting golombi Removing one direction restores forgotten facts: a direct comparison of old-fact recall before and after the intervention.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-spurious-forgetting-9xtc/";
          
        },
      },{
        id: "post-posts-2026-coding-nathan",
        
          title: "💻 Reproducing Spurious Forgetting: Shared Keys Hide Old Facts — Spurious forgetting",
        
        description: "Coding When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting NathanAdda Nathan Adda A ten-seed reproduction of Figure 2",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/coding-nathan/";
          
        },
      },{
        id: "post-posts-2026-better-figure-5-spurious-forgetting",
        
          title: "📊 A better Figure 5 — Spurious forgetting",
        
        description: "Visualization When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting AdamGabet Adam Gabet One panel per run, so you can see what removing the top direction does to old facts and what it costs on new facts.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/better-figure-5-spurious-forgetting/";
          
        },
      },{
        id: "post-posts-2026-abstract-spurious-forgetting-b1wa",
        
          title: "✍️ Rewriting the abstract of \"When Forgetting is not Catastrophic\" — Spurious forgetting",
        
        description: "Writing When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting gilk717 Gil Karin Forgetting during finetuning is two processes, and only one is permanent. The rewritten abstract says so in its first sentence.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-spurious-forgetting-b1wa/";
          
        },
      },{
        id: "post-posts-2026-critique-spurious-forgetting",
        
          title: "🔬 Critique of Spurious Forgetting paper — Spurious forgetting",
        
        description: "Research skills When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting IdoRavid Ido Ravid The Spurious Forgetting paper offers a cool and intuitive explanation of this odd phenomena, but assumes rather strong assumptions that might not be reproducible or hold for real-sized LLMs.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-spurious-forgetting/";
          
        },
      },{
        id: "post-posts-2026-literature-spurious-forgetting",
        
          title: "🔬 Literature review: where spurious forgetting comes from — Spurious forgetting",
        
        description: "Research skills When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting Tomeratia Tomer Atia The paper sits where four lines of work meet: catastrophic forgetting, forgetting that is actually recoverable, factual recall as associative memory, and what training choices change how much is forgotten.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-spurious-forgetting/";
          
        },
      },{
        id: "post-posts-2026-compile-tokenization-survey-sqat",
        
          title: "📣 Week 4 in one page: all about Tokenization — Tokenization survey",
        
        description: "Communicate to the world Tokenization: A Survey for Modern NLP TalSokolov Tal Sokolov Our focus points from an extensive survey on tokenization",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/compile-tokenization-survey-sqat/";
          
        },
      },{
        id: "post-posts-2026-week-4-learning-bpe-but-easier",
        
          title: "🧠 How BPE works but in a more intuitive way! — Tokenization survey",
        
        description: "Learning to learn Tokenization: A Survey for Modern NLP NathanAdda Nathan Adda How BPE decides what a token is.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-4-Learning-BPE-but-easier/";
          
        },
      },{
        id: "post-posts-2026-trending-tokenization-survey",
        
          title: "🔭 Papers worth knowing this week — Tokenization survey",
        
        description: "Paper scouting Tokenization: A Survey for Modern NLP odedorenstein Oded Orenstein Traditional tokenizers rely on fixed vocabularies, which can limit their ability to adapt to new domains and languages. These two papers explore alternative approaches to make tokenization more flexible and efficient.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-tokenization-survey/";
          
        },
      },{
        id: "post-posts-2026-tldr-tokenization-survey",
        
          title: "✍️ TL;DR — Tokenization survey",
        
        description: "Writing Tokenization: A Survey for Modern NLP liadber Liad Bercovitch Three points to walk away with from the tokenization survey, and why they should come earlier in the paper.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/tldr-tokenization-survey/";
          
        },
      },{
        id: "post-posts-2026-seahorses-and-strawberries-yak0v",
        
          title: "🧠 Seahorses and strawberries: where tokenization leaks through — Tokenization survey",
        
        description: "Learning to learn Tokenization: A Survey for Modern NLP yak0v Two well-known failures, counting the letters in strawberry and producing a seahorse emoji, show the two places where the tokenizer affects what the model can read and what it can write.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/seahorses-and-strawberries-yak0v/";
          
        },
      },{
        id: "post-posts-2026-followups-tokenization-survey-c5xj",
        
          title: "🔬 Why Do Language Models Read and Write in the Same Tokens?... — Tokenization survey",
        
        description: "Research skills Tokenization: A Survey for Modern NLP Reuvenspitz Input and output tokenization serve different purposes. Should we really use the same tokenizer for both?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-tokenization-survey-c5xj/";
          
        },
      },{
        id: "post-posts-2026-redo-graph-tokenization-survey-chanoch1234",
        
          title: "📊 A clearer Figure 6.1: corpus share and token counts relative to... — Tokenization survey",
        
        description: "Visualization Tokenization: A Survey for Modern NLP chanoch1234 Chanoch Baranes Languages ordered by BLOOM corpus share, with English as a reference.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-tokenization-survey-chanoch1234/";
          
        },
      },{
        id: "post-posts-2026-teach-tokenization-survey",
        
          title: "🧠 When Two Identical-Looking Words Are Not the Same — Tokenization survey",
        
        description: "Learning to learn Tokenization: A Survey for Modern NLP shaharOssy Shahar Ossy How visually identical Unicode characters can change tokenization and create security vulnerabilities.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-tokenization-survey/";
          
        },
      },{
        id: "post-posts-2026-reimplement-tokenization-survey",
        
          title: "💻 PickyBPE - Vocabulary Trimming Reimplemented — Tokenization survey",
        
        description: "Coding Tokenization: A Survey for Modern NLP shniki Shani Maor Reimplementing BPE and the PickyBPE variant. How does vocabulary trimming affects the final vocabulary?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-tokenization-survey/";
          
        },
      },{
        id: "post-posts-2026-key-visual-tokenization-survey",
        
          title: "📊 One text, many token sequences — Tokenization survey",
        
        description: "Visualization Tokenization: A Survey for Modern NLP EylonKrause Eylon Krause The survey's core point in one figure: a language model scores token sequences, not text, so the tokenizer is part of the model rather than a preprocessing step.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-tokenization-survey/";
          
        },
      },{
        id: "post-posts-2026-key-visual-byte-representation",
        
          title: "📊 Byte-Level Modeling and Latent Tokenization - Chapter 9 — Tokenization survey",
        
        description: "Visualization Tokenization: A Survey for Modern NLP NettaShemesh103 Netta Shemesh A side-by-side view of how byte-level approaches differ in the way they group input into latent representations",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-byte-representation/";
          
        },
      },{
        id: "post-posts-2026-followups-tokenization-survey",
        
          title: "🔬 follow-up of tokenization-survey — Tokenization survey",
        
        description: "Research skills Tokenization: A Survey for Modern NLP AdamJaber03 Adam Gaber Splintered SuperBPE",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-tokenization-survey/";
          
        },
      },{
        id: "post-posts-2026-copyedit-tokenization-survey",
        
          title: "✍️ copyedit 4.1 — Tokenization survey",
        
        description: "Writing Tokenization: A Survey for Modern NLP ohad-agadi ohad What I changed and why I chose to rewrite the beginning of section 4.1, due to it being overly formal and complex....",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-tokenization-survey/";
          
        },
      },{
        id: "post-posts-2026-beyond-fixed-tokenization",
        
          title: "🔭 Beyond Fixed Tokenization: New Strategies — Tokenization survey",
        
        description: "Paper scouting Tokenization: A Survey for Modern NLP chenshani-droid Chen Shani Two papers extending the survey's discussion: one addressing the noted limitations of byte-level generation, and the other further exploring the claim of why fewer tokens don't necessarily mean greater efficiency.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/beyond-fixed-tokenization/";
          
        },
      },{
        id: "post-posts-2026-abstract-tokenization-survey",
        
          title: "✍️ Rewriting the abstract of Tokenization - A Survey for Modern NLP... — Tokenization survey",
        
        description: "Writing Tokenization: A Survey for Modern NLP achi-or Achi-Or A more concise and contribution centered rewrite of the abstract.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-tokenization-survey/";
          
        },
      },{
        id: "post-posts-2026-redo-graph-tokenization-survey",
        
          title: "📊 Making the parameter cost of tokenization visible — Tokenization survey",
        
        description: "Visualization Tokenization: A Survey for Modern NLP Shueyr Yehoshua Rothstein Replacing Table 2.1 with a ranked bar chart makes differences easier to see and model families easier to compare.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-tokenization-survey/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-tokenization-survey",
        
          title: "🔭 How language models put words back together — Tokenization survey",
        
        description: "Paper scouting Tokenization: A Survey for Modern NLP NicolasRW Nicolas Understanding how language models reconstruct words from subword tokens.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-tokenization-survey/";
          
        },
      },{
        id: "post-posts-2026-reimplement-tokenization-survey-3",
        
          title: "💻 Reimplementing BPE-Dropout - ! — Tokenization survey",
        
        description: "Coding Tokenization: A Survey for Modern NLP gilk717 Gil Karin Reimplemented BPE-Dropout, with few examples.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-tokenization-survey_3/";
          
        },
      },{
        id: "post-posts-2026-copyedit-tokenization-survey-2",
        
          title: "✍️ Rewriting Section 3.2 — Unigram Language Modeling Tokenization — Tokenization survey",
        
        description: "Writing Tokenization: A Survey for Modern NLP matan2001 a detailed explanation of the unigram tokenization",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-tokenization-survey_2/";
          
        },
      },{
        id: "post-posts-2026-two-questions-for-the-tokenization-survey",
        
          title: "🔭 2 papers challenging the tokenization survey — Tokenization survey",
        
        description: "Paper scouting Tokenization: A Survey for Modern NLP IdoRavid Ido Ravid Recent papers question how we evaluate tokenizers and how we help underrepresented languages.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/two-questions-for-the-tokenization-survey/";
          
        },
      },{
        id: "post-posts-2026-tokenization-research-share",
        
          title: "📊 Making the small share of tokenization research visible — Tokenization survey",
        
        description: "Visualization Tokenization: A Survey for Modern NLP yakovafgin Yakov Levi Afgin Redesigning Figure 2.1 to show how few abstracts mention tokenization.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/tokenization-research-share/";
          
        },
      },{
        id: "post-posts-2026-week4-recurrent-pretraining-demonstration-website",
        
          title: "📣 recurrent-depth-latent-reasoning — Recurrent-depth latent reasoning",
        
        description: "Communicate to the world Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach shachar731945 Shahar Avni Website that demonstrates the recurrent-pretraining architecture.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week4-recurrent-pretraining-demonstration-website/";
          
        },
      },{
        id: "post-posts-2026-reimplement-bpe-tokenization-survey",
        
          title: "💻 Reimplementing BPE from the survey: do the three code listings agree,... — Tokenization survey",
        
        description: "Coding Tokenization: A Survey for Modern NLP Tomeratia Tomer Atia Running Codes 3.1 to 3.3 of the tokenization survey on two novels, cross-checking them with an independent implementation, and testing the survey's claims about equivalence, wasted computation and morphemes.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-bpe-tokenization-survey/";
          
        },
      },{
        id: "post-posts-2026-reimplement-tokenization-survey-2",
        
          title: "💻 Reimplementing Greedy vs. Shortest-Path Tokenization — Tokenization survey",
        
        description: "Coding Tokenization: A Survey for Modern NLP MatanBarTov Matan Bar Tov Reproducing the survey's MaxMatch vs. PathPiece example and measuring when greedy segmentation is suboptimal on 2,046 synthetic strings.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-tokenization-survey_2/";
          
        },
      },{
        id: "post-posts-2026-critique-recurrent-depth",
        
          title: "🔬 Critique: Parameter-efficient, but is it compute-efficient? — Recurrent-depth latent reasoning",
        
        description: "Research skills Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach Reuvenspitz A solid proof of concept at scale, but the comparisons do not control for compute, and the latent-space figures show structure rather than reasoning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-recurrent-depth/";
          
        },
      },{
        id: "post-posts-2026-recurrent-depth-exit-and-trajectories-yak0v",
        
          title: "💻 Reproducing the exit rule and the latent trajectories on Huginn-0125 — Recurrent-depth latent reasoning",
        
        description: "Coding Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach yak0v Per-token exit trips, what the answer would be if the loop stopped early, and the latent trajectories of every token, measured on the released model.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/recurrent-depth-exit-and-trajectories-yak0v/";
          
        },
      },{
        id: "post-posts-2026-week3-learning-information-bottleneck",
        
          title: "🧠 Learning about Information Bottleneck — Recurrent-depth latent reasoning",
        
        description: "Learning to learn Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach leonicus How can we measure the usefulness of latent representations?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/Week3-learning-Information-Bottleneck/";
          
        },
      },{
        id: "post-posts-2026-week3-the-points-that-matter",
        
          title: "✍️ Key points regarding Latenct reasoning — Recurrent-depth latent reasoning",
        
        description: "Writing Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach NettaShemesh103 Netta Shemesh Does latent reasoning bring LLM processing mechanisms closer to human thinking processes?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week3-The-points-that-matter/";
          
        },
      },{
        id: "post-posts-2026-week-3-visualization-converted-table4-to-graph",
        
          title: "📊 A better graph instead of Table 4 — Recurrent-depth latent reasoning",
        
        description: "Visualization Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach NathanAdda Nathan Adda Turning Table 4 into a diverging bar chart makes the effect of recurrent depth easier to compare across benchmarks.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-3-visualization-converted-table4-to-graph/";
          
        },
      },{
        id: "post-posts-2026-trending-recurrent-depth-latent-reasoning-chanoch1234",
        
          title: "🔭 Recent work on recurrent-depth language models — Recurrent-depth latent reasoning",
        
        description: "Paper scouting Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach chanoch1234 Chanoch Baranes Two recent papers explore how recurrent latent reasoning can become more adaptive and more stable.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-recurrent-depth-latent-reasoning-chanoch1234/";
          
        },
      },{
        id: "post-posts-2026-social-recurrent-depth-latent-reasoning",
        
          title: "📣 recurrent-depth-latent-reasoning in a thread — Recurrent-depth latent reasoning",
        
        description: "Communicate to the world Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach odedorenstein Oded Orenstein Social media posts for recurrent-depth-latent-reasoning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/social-recurrent-depth-latent-reasoning/";
          
        },
      },{
        id: "post-posts-2026-redo-graph-recurrent-depth-latent-reasoning-sprinzak",
        
          title: "📊 A better Figure — Recurrent-depth latent reasoning",
        
        description: "Visualization Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach sprinzak Danielle Sprinzak The original Figure 5 of Geiping et al.’s Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach compares three training...",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-recurrent-depth-latent-reasoning-sprinzak/";
          
        },
      },{
        id: "post-posts-2026-key-visual-recurrent-depth-latent-reasoning",
        
          title: "📊 Thinking Without More Tokens: Visualizing Recurrent Depth — Recurrent-depth latent reasoning",
        
        description: "Visualization Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach shaharOssy Shahar Ossy An interactive comparison of three approaches to improving language model reasoning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-recurrent-depth-latent-reasoning/";
          
        },
      },{
        id: "post-posts-2026-key-visual-recurrent-depth-latent-reasoning-ts",
        
          title: "📊 Visualizing a core idea — Recurrent-depth latent reasoning",
        
        description: "Visualization Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach TalSokolov Tal Sokolov Do the recurrent iterations stand for reasoning?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-recurrent-depth-latent-reasoning-ts/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-recurrent-depth-latent-reasoning-gil",
        
          title: "🔭 Papers worth knowing this week — Recurrent-depth latent reasoning",
        
        description: "Paper scouting Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach gilk717 Gil Karin Relevant latent reasoning papers",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-recurrent-depth-latent-reasoning_gil/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-recurrent-depth-latent-reasoning",
        
          title: "🔭 Can we read Huginn's latent thoughts? It depends on the lens... — Recurrent-depth latent reasoning",
        
        description: "Paper scouting Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach ItamarFruchter Itamar Two papers that try to decode the recurrent states of this week's model, and why they seem to disagree.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-recurrent-depth-latent-reasoning/";
          
        },
      },{
        id: "post-posts-2026-copyedit-recurrent-depth-latent-reasoning",
        
          title: "✍️ Copyediting the Introduction of Recurrent Depth — Recurrent-depth latent reasoning",
        
        description: "Writing Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach Shueyr Yehoshua Rothstein What is actually new about recurrent reasoning? Making the paper's contribution clear from the start.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-recurrent-depth-latent-reasoning/";
          
        },
      },{
        id: "post-posts-2026-copyedit-recurrent-depth-latent-reasoning-shniki",
        
          title: "✍️ A Scalable Recurrent Architecture - Rewritten for Easier Understanding — Recurrent-depth latent reasoning",
        
        description: "Writing Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach shniki Shani Maor Rewriting the section 3.1 explaining the macro of the latent recurrent-depth model.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-recurrent-depth-latent-reasoning-shniki/";
          
        },
      },{
        id: "post-posts-2026-copyedit-recurrent-depth-latent-reasoning-eylonkrause",
        
          title: "✍️ Copyediting Section 7 of Recurrent Depth — Recurrent-depth latent reasoning",
        
        description: "Writing Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach EylonKrause Eylon Krause Section 7 interleaves observation and speculation about the model's latent trajectories; this edit separates the two.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-recurrent-depth-latent-reasoning-eylonkrause/";
          
        },
      },{
        id: "post-posts-2026-before-you-read-msar",
        
          title: "📣 Before you read MSAR: the three ideas it builds on — Multi-stream attention residuals",
        
        description: "Communicate to the world Multi-Stream Attention Residuals liadber Liad Bercovitch A short guide to the background the paper assumes: residual connections, Hyper-Connections and Attention Residuals, and the problem that leads to MSAR.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/before-you-read-msar/";
          
        },
      },{
        id: "post-posts-2026-authors-path-recurrent-depth-latent-reasoning",
        
          title: "🔬 literature review of recurrent depth latent reasoning — Recurrent-depth latent reasoning",
        
        description: "Research skills Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach MatanBarTov Matan Bar Tov How Jonas Geiping and Tom Goldstein's earlier work on efficient language models and recurrent computation converged in a new approach to test-time scaling.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/authors-path-recurrent-depth-latent-reasoning/";
          
        },
      },{
        id: "post-posts-2026-trending-recurrent-depth-latent-reasoning",
        
          title: "🔭 Papers worth knowing this week — Recurrent-depth latent reasoning",
        
        description: "Paper scouting Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach golombi Recent work extends recurrent latent reasoning to large-scale language models, multimodal generation, and hybrid reasoning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-recurrent-depth-latent-reasoning/";
          
        },
      },{
        id: "post-posts-2026-teach-recurrent-depth-latent-reasoning-adamjaber03",
        
          title: "🧠 LearningHarness: Optimize your learning with AI — Recurrent-depth latent reasoning",
        
        description: "Learning to learn Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach AdamJaber03 Adam Gaber My experience using an AI learning tool to read this paper.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-recurrent-depth-latent-reasoning-AdamJaber03/";
          
        },
      },{
        id: "post-posts-2026-redo-graph-recurrent-depth-latent-reasoning",
        
          title: "📊 Connecting trajectories and predictions — Recurrent-depth latent reasoning",
        
        description: "Visualization Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach NicolasRW Nicolas Showing all component pairs and linking recurrent steps to prediction probabilities.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-recurrent-depth-latent-reasoning/";
          
        },
      },{
        id: "post-posts-2026-reproducing-figure-3-recurrence-depth",
        
          title: "💻 Reproducing Figure 3: How often is each recurrence depth sampled? — Recurrent-depth latent reasoning",
        
        description: "Coding Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach yakovafgin Yakov Levi Afgin Reproducing the distribution of training depths from Section 3.3.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reproducing-figure-3-recurrence-depth/";
          
        },
      },{
        id: "post-posts-2026-literature-recurrent-depth-latent-reasoning",
        
          title: "🔬 Literature Review: Recurrent Depth and Latent Reasoning — Recurrent-depth latent reasoning",
        
        description: "Research skills Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach roey-magen Roey Magen How recurrent networks, looped Transformers, and implicit reasoning lead to test-time scaling in latent space.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-recurrent-depth-latent-reasoning/";
          
        },
      },{
        id: "post-posts-2026-abstract-recurrent-depth-latent-reasoning",
        
          title: "✍️ Rewriting the abstract of Scaling up Test-Time Compute with Latent Reasoning... — Recurrent-depth latent reasoning",
        
        description: "Writing Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach Tomeratia Tomer Atia The abstract promises dramatic gains but never shows one. Here is a version that says what the model does, what it costs, and where the gains actually appear.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-recurrent-depth-latent-reasoning/";
          
        },
      },{
        id: "post-posts-2026-retracing-hidden-trajectories",
        
          title: "💻 Retracing hidden state trajectories — Recurrent-depth latent reasoning",
        
        description: "Coding Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach IdoRavid Ido Ravid reimplementing the experiment in the original paper, that looked at the trajectories of hidden states across recurrent steps.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/retracing-hidden-trajectories/";
          
        },
      },{
        id: "post-posts-2026-followups-recurrent-depth-latent-reasoning",
        
          title: "🔬 Can we make machine think more like humans — Recurrent-depth latent reasoning",
        
        description: "Research skills Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach matan2001 Adaptive Reasoning: Teaching Language Models When to Think and When to Write",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-recurrent-depth-latent-reasoning/";
          
        },
      },{
        id: "post-posts-2026-week-3-reimplement-and-calculate-metrics-and-graph",
        
          title: "💻 Reimplementing Figure 1 with additional metrics — Recurrent-depth latent reasoning",
        
        description: "Coding Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach shachar731945 Shahar Avni Reimplemented Figure 1 and added new metrics to evaluate the model on",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-3-reimplement-and-calculate-metrics-and-graph/";
          
        },
      },{
        id: "post-posts-2026-main-visual-recurrent-depth",
        
          title: "📊 Visualizing Core ideas — Recurrent-depth latent reasoning",
        
        description: "Visualization Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach achi-or Achi-Or Visualizing how recurrent depth scales test-time compute in latent space without generating extra output tokens.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/main-visual-recurrent-depth/";
          
        },
      },{
        id: "post-posts-2026-linkedin-msar",
        
          title: "📣 MSAR paper on LinkedIn — Multi-stream attention residuals",
        
        description: "Communicate to the world Multi-Stream Attention Residuals leonicus LinkedIn post for Multi-Stream Attention Residuals",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/linkedin-msar/";
          
        },
      },{
        id: "post-posts-2026-key-points-multi-stream-attention-residuals",
        
          title: "✍️ Multi-Head Depth Attention Is Not Just Multiple Queries — Multi-stream attention residuals",
        
        description: "Writing Multi-Stream Attention Residuals Reuvenspitz What MSAR really adds to AttnRes, and how the paper could make it clearer.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-points-multi-stream-attention-residuals/";
          
        },
      },{
        id: "post-posts-2026-critique-multi-stream-attention-residuals",
        
          title: "🔬 Critique of Multi-Stream Attention Residuals (MSAR) — Multi-stream attention residuals",
        
        description: "Research skills Multi-Stream Attention Residuals dan22333 A clever, low-cost multi-head generalization of depth-wise residual retrieval with strong, consistent pre-training gains — but the win is shown only in FLOPs and pre-training loss, not wall-clock or post-training.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-multi-stream-attention-residuals/";
          
        },
      },{
        id: "post-posts-2026-compile-multi-stream-attention-residuals",
        
          title: "📣 Week 2 in one page: Multi-Stream Attention — Multi-stream attention residuals",
        
        description: "Communicate to the world Multi-Stream Attention Residuals AdamJaber03 Adam Gaber What we read, built, redrew, challenged, and shared about Multi-Stream Attention Residuals.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/compile-multi-stream-attention-residuals/";
          
        },
      },{
        id: "post-posts-2026-week2-research-follow-ups-worth-doing",
        
          title: "🔬 Research: Follow-ups worth doing of Multi-Stream Attention Residuals — Multi-stream attention residuals",
        
        description: "Research skills Multi-Stream Attention Residuals NettaShemesh103 Netta Shemesh Follow-ups worth doing - continue to explore the MSAR architecture",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week2-Research-Follow-ups-worth-doing/";
          
        },
      },{
        id: "post-posts-2026-week-2-multi-stream-attention-the-authors-path",
        
          title: "🔬 Multi-Stream Attention Residuals, The Author's Path. — Multi-stream attention residuals",
        
        description: "Research skills Multi-Stream Attention Residuals NathanAdda Nathan Adda What you need to know about the authors's background.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-2-multi-stream-attention-the-authors-path/";
          
        },
      },{
        id: "post-posts-2026-week-2-msar-literature-review",
        
          title: "🔬 literature review of Multi-Stream Attention Residuals — Multi-stream attention residuals",
        
        description: "Research skills Multi-Stream Attention Residuals shachar731945 Shahar Avni Important previous articles for this paper, building the knowledge of it",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-2-MSAR-literature-review/";
          
        },
      },{
        id: "post-posts-2026-trending-multi-stream-attention-residuals",
        
          title: "🔭 Papers worth knowing this week — Multi-stream attention residuals",
        
        description: "Paper scouting Multi-Stream Attention Residuals sprinzak Danielle Sprinzak Multi-Token Prediction Done Right :Soft-MTP removes a noisy gradient component from multi-token-prediction training with a one-line change, improving perplexity and speculative decoding...",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-multi-stream-attention-residuals/";
          
        },
      },{
        id: "post-posts-2026-trending-mechanist-thinking-inertia-yakovafgin",
        
          title: "🔭 Trending papers: Mechanist and Thinking Inertia — Multi-stream attention residuals",
        
        description: "Paper scouting Multi-Stream Attention Residuals yakovafgin Yakov Levi Afgin Two papers on automated mechanistic interpretability and control of visible reasoning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/trending-mechanist-thinking-inertia-yakovafgin/";
          
        },
      },{
        id: "post-posts-2026-rewrite-abstract-multi-stream-attention-residuals",
        
          title: "✍️ Rewriting the abstract of Multi-Stream Attention Residuals — Multi-stream attention residuals",
        
        description: "Writing Multi-Stream Attention Residuals MatanBarTov Matan Bar Tov MSAR's most compelling result, reaching the same training loss with substantially less compute, is buried at the end of the abstract. Here is a version that puts it first.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/rewrite_abstract-multi-stream-attention-residuals/";
          
        },
      },{
        id: "post-posts-2026-redo-graph-multi-stream-attention-residuals",
        
          title: "📊 A better Figure 1 as a better First Impression — Multi-stream attention residuals",
        
        description: "Visualization Multi-Stream Attention Residuals shniki Shani Maor Making the first visual explain the paper's point better.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-multi-stream-attention-residuals/";
          
        },
      },{
        id: "post-posts-2026-msar-tokens-and-depth",
        
          title: "📊 MSAR: across tokens, then across depth — Multi-stream attention residuals",
        
        description: "Visualization Multi-Stream Attention Residuals roey-magen Roey Magen Explore how causal convolutions and per-stream depth attention combine historical Transformer representations.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/msar-tokens-and-depth/";
          
        },
      },{
        id: "post-posts-2026-msar-scaling-redesign-chenshani-droid",
        
          title: "📊 A Better Figure 1(c): How Residual Architectures Change With Model Scale... — Multi-stream attention residuals",
        
        description: "Visualization Multi-Stream Attention Residuals chenshani-droid Chen Shani A multiple slope chart reveals how benchmark scores change from 18B to 28B across four residual architectures.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/msar-scaling-redesign-chenshani-droid/";
          
        },
      },{
        id: "post-posts-2026-key-visual-multi-stream-attention-residuals",
        
          title: "📊 A token pov through MSAR — Multi-stream attention residuals",
        
        description: "Visualization Multi-Stream Attention Residuals ohad-agadi ohad Visualising the MSAR architecure from a token focuse prespective, emphasizing the convulution across the sequence dimension.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-multi-stream-attention-residuals/";
          
        },
      },{
        id: "post-posts-2026-illustrated-speculative-decoder",
        
          title: "🧠 The Illustrated Speculative Decoder — Matryoshka LM suites",
        
        description: "Learning to learn Matryoshka Language Model Suites liadber Liad Bercovitch Speculative decoding in four pictures.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/illustrated-speculative-decoder/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-multi-stream-attention-residuals",
        
          title: "🔭 Dynamic Modification at Inference Time — Multi-stream attention residuals",
        
        description: "Paper scouting Multi-Stream Attention Residuals TalSokolov Tal Sokolov Recent techniques for context aware model adaptation",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-multi-stream-attention-residuals/";
          
        },
      },{
        id: "post-posts-2026-followups-multi-stream-attention-residuals",
        
          title: "🔬 Follow-ups on Multi-Stream Attention Residuals — Multi-stream attention residuals",
        
        description: "Research skills Multi-Stream Attention Residuals shaharOssy Shahar Ossy Cutting memory bandwidth overhead via asymmetric residual stream allocation between Attention and MLP sublayers.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/followups-multi-stream-attention-residuals/";
          
        },
      },{
        id: "post-posts-2026-critique-multi-stream-attention-residuals-odedorenstein",
        
          title: "🔬 Critique of of Multi-Stream Attention Residuals — Multi-stream attention residuals",
        
        description: "Research skills Multi-Stream Attention Residuals odedorenstein Oded Orenstein An interesting and efficient architecture with strong results, but its individual contributions could be better isolated.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-multi-stream-attention-residuals-odedorenstein/";
          
        },
      },{
        id: "post-posts-2026-critique-multi-stream-attention-residuals-gilk717",
        
          title: "🔬 Critique of Multi-Stream Attention Residuals -\" — Multi-stream attention residuals",
        
        description: "Research skills Multi-Stream Attention Residuals gilk717 Gil Karin Summary of the claims The paper upgrades single-stream depth attention (AttnRes) into multi-head depth attention. It creates multiple streams from earlier layers...",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-multi-stream-attention-residuals-gilk717/";
          
        },
      },{
        id: "post-posts-2026-abstract-multi-stream-attention-residuals",
        
          title: "✍️ Rewriting the abstract of Multi-Stream Attention Residuals — Multi-stream attention residuals",
        
        description: "Writing Multi-Stream Attention Residuals golombi A new approach to Transformer residual connections that improves performance while reducing the computational cost of deep learning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-multi-stream-attention-residuals/";
          
        },
      },{
        id: "post-posts-2026-key-points-week2",
        
          title: "✍️ Key points of Multi Stream Attention — Multi-stream attention residuals",
        
        description: "Writing Multi-Stream Attention Residuals ItamarFruchter Itamar They had a point, I'm sure it's buried in here somewhere.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/Key-points-week2/";
          
        },
      },{
        id: "post-posts-2026-teach-multi-stream-attention-residuals",
        
          title: "🧠 explaing HC and mHC — Multi-stream attention residuals",
        
        description: "Learning to learn Multi-Stream Attention Residuals matan2001 Can Transformers Learn Better Residual Connections?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/teach-multi-stream-attention-residuals/";
          
        },
      },{
        id: "post-posts-2026-copyedit-multi-stream-attention-residuals",
        
          title: "✍️ Making the MSAR methods section easier to follow — Multi-stream attention residuals",
        
        description: "Writing Multi-Stream Attention Residuals NicolasRW Nicolas A table of operations and dimensions helps readers follow the architecture without losing track.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-multi-stream-attention-residuals/";
          
        },
      },{
        id: "post-posts-2026-critique-multi-stream-attention-residuals-adam-gabet",
        
          title: "🔬 Critique of Multi-Stream Attention Residuals — Multi-stream attention residuals",
        
        description: "Research skills Multi-Stream Attention Residuals AdamGabet Adam Gabet Is their technique really attention over residuals?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-multi-stream-attention-residuals-adam-gabet/";
          
        },
      },{
        id: "post-posts-2026-extras-msar-explainer",
        
          title: "📣 MSAR Explainer Video — Multi-stream attention residuals",
        
        description: "Communicate to the world Multi-Stream Attention Residuals Tomeratia Tomer Atia Video explainer for Multi-Stream Attention Residuals.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/extras-msar-explainer/";
          
        },
      },{
        id: "post-posts-2026-but-what-are-these-evals-anyway",
        
          title: "🧠 What are these evals anyway? — Multi-stream attention residuals",
        
        description: "Learning to learn Multi-Stream Attention Residuals IdoRavid Ido Ravid We discuss evals in general, evals in the MSAR paper and the OpenCompass evaluation platforms",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/but-what-are-these-evals-anyway/";
          
        },
      },{
        id: "post-posts-2026-week-1-matryoshka-collective-compilation",
        
          title: "📣 Week 1 in one page: three models, one Matryoshka suite — Matryoshka LM suites",
        
        description: "Communicate to the world Matryoshka Language Model Suites nivcohen-ml Niv Cohen What we read, built, redrew, challenged, and shared about Matryoshka LM Suites.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-1-matryoshka-collective-compilation/";
          
        },
      },{
        id: "post-posts-2026-copyedit-matryoshka-lm-suites-dan22333",
        
          title: "✍️ Copyediting Speculative Decoding Throughput in Matryoshka Language Model Suites — Matryoshka LM suites",
        
        description: "Writing Matryoshka Language Model Suites dan22333 Why a larger draft model can slow down speculative decoding—and how Matryoshka changes that trade-off.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-matryoshka-lm-suites-dan22333/";
          
        },
      },{
        id: "post-posts-2026-matryoshka-abstract-chenshani-droid",
        
          title: "✍️ Rewriting the Matryoshka Abstract: Making Technical Concepts More Intuitive — Matryoshka LM suites",
        
        description: "Writing Matryoshka Language Model Suites chenshani-droid Chen Shani Explaining nested language models and speculative decoding for readers unfamiliar with these concepts.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/matryoshka-abstract-chenshani-droid/";
          
        },
      },{
        id: "post-posts-2026-main-visual-matryoshka-lm-suites",
        
          title: "📊 Visualizing Core ideas — Matryoshka LM suites",
        
        description: "Visualization Matryoshka Language Model Suites gilk717 Gil Karin One figure showing how three separate models become one nested model, how the blocks connect, and how the smaller models learn from the largest.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/main-visual-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-extras-matryoshka-lm-suites",
        
          title: "📣 Video explainer for Matryoshka LM Suites — Matryoshka LM suites",
        
        description: "Communicate to the world Matryoshka Language Model Suites yak0v Video explainer for Matryoshka LM Suites.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/extras-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-abstract-matryoshka-lm-suites",
        
          title: "✍️ Rewriting the abstract of Matryoshka Language Model Suites — Matryoshka LM suites",
        
        description: "Writing Matryoshka Language Model Suites chanoch1234 Chanoch Baranes Making the comparisons clearer, with a trade-off in technical detail.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/abstract-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-what-makes-a-chain-of-thought-easy-to-learn",
        
          title: "🧠 What Makes a Chain of Thought Easy to Learn? — Matryoshka LM suites",
        
        description: "Learning to learn Matryoshka Language Model Suites roey-magen Roey Magen How teacher-generated reasoning can help smaller models learn, and why the structure of a reasoning trace might matter.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/what-makes-a-chain-of-thought-easy-to-learn/";
          
        },
      },{
        id: "post-posts-2026-week1-the-points-that-matter",
        
          title: "✍️ The points that matter about Matryoshka suites. — Matryoshka LM suites",
        
        description: "Writing Matryoshka Language Model Suites NathanAdda Nathan Adda A quick recap on what you need to remember from this paper instead of re-reading everything.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week1-The-points-that-matter/";
          
        },
      },{
        id: "post-posts-2026-rewriting-the-abstract-matryoshka-lm-suites",
        
          title: "✍️ Rewriting the abstract — Matryoshka LM suites",
        
        description: "Writing Matryoshka Language Model Suites odedorenstein Oded Orenstein Why should we care about language model suites ?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/rewriting-the-abstract-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-reimplement-cross-lingual-knowledge-pretraining",
        
          title: "💻 Reimplementing a speculative decoding throughput test, shown in Figure 5a — Matryoshka LM suites",
        
        description: "Coding Matryoshka Language Model Suites TalSokolov Tal Sokolov I implemented a speculative decoding throughput performance test, running the 500M model as a draft model and the full 3B model as the verifier, examining a speedup against a baseline",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplement-cross-lingual-knowledge-pretraining/";
          
        },
      },{
        id: "post-posts-2026-redo-graph-figure-2",
        
          title: "📊 A better Figure 2 — Matryoshka LM suites",
        
        description: "Visualization Matryoshka Language Model Suites MatanBarTov Matan Bar Tov Figure 2 uses two ternary plots to select a model architecture, but the key tradeoff between memory and computation is hidden across separate panels",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/redo-graph-figure-2/";
          
        },
      },{
        id: "post-posts-2026-matryoshka-toy",
        
          title: "💻 Three models in one: a toy Matryoshka suite vs. three separate... — Matryoshka LM suites",
        
        description: "Coding Matryoshka Language Model Suites liadber Liad Bercovitch One nested transformer with three exits, trained once, against three separate models of matched size. The shape of the paper's result holds at toy scale.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/matryoshka-toy/";
          
        },
      },{
        id: "post-posts-2026-literature-matryoshka-lm-suites",
        
          title: "🔬 Literature review of Matryoshka Language Model Suites — Matryoshka LM suites",
        
        description: "Research skills Matryoshka Language Model Suites NicolasRW Nicolas Ideas behind Matryoshka LM Suites and what it adds",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-hidden-gems-matryoshka-lm-suites",
        
          title: "🔭 A new way of speculative decoding and on policy distillation — Matryoshka LM suites",
        
        description: "Paper scouting Matryoshka Language Model Suites matan2001 2 papers that expand on ideas used in the matryoshka suits paper.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/hidden-gems-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-follow-ups-matryoshka-lm-suites",
        
          title: "🔬 Follow-ups of Matryoshka Language Model Suites — Matryoshka LM suites",
        
        description: "Research skills Matryoshka Language Model Suites ItamarFruchter Itamar The nested suite was built for efficiency, but its shared backbone makes it a ready-made interpretability testbed.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/follow-ups-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-follow-ups-matryoshka-lm-suites-eylonkrause",
        
          title: "🔬 Is nesting the cheapest way to build a model suite? — Matryoshka LM suites",
        
        description: "Research skills Matryoshka Language Model Suites EylonKrause Eylon Krause Five follow-ups that test the paper's efficiency claims, all starting from checkpoints the authors have already released.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/follow-ups-matryoshka-lm-suites-eylonkrause/";
          
        },
      },{
        id: "post-posts-2026-figure-2-in-layers",
        
          title: "📊 Figure 2 in layers and dimentions annotations in the Matryoshka article... — Matryoshka LM suites",
        
        description: "Visualization Matryoshka Language Model Suites shachar731945 Shahar Avni changing the paper's triangles' ticks with layer counts and possible embedding dimensions for easier undderstanding",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/figure-2-in-layers/";
          
        },
      },{
        id: "post-posts-2026-copyedit-introduction-matryoshka-lm-suites",
        
          title: "✍️ Copyediting Section 1 (Introduction) of Matryoshka Language Model Suites — Matryoshka LM suites",
        
        description: "Writing Matryoshka Language Model Suites shaharOssy Shahar Ossy Removing repetition.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-introduction-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-contact-authors-matryoshka-lm-suites",
        
          title: "🔬 Contact the authors of Matryoshka LM suites — Matryoshka LM suites",
        
        description: "Research skills Matryoshka Language Model Suites sprinzak Danielle Sprinzak Follow-ups worth doing The question. In Section 3.2.3, the Matryoshka pair fits a batch of 102 sequences in 80GB, versus 64 for...",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/contact-authors-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-authors-matryoshka-lm-suites",
        
          title: "🔬 The Authors' Path of Matryoshka Language Model Suites — Matryoshka LM suites",
        
        description: "Research skills Matryoshka Language Model Suites shniki Shani Maor Background about the authors' of Matryoshka LM Suites and their recent research.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/authors-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-authors-the-minds-behind-matryoshka",
        
          title: "🔬 The minds behind Matryoshka — Matryoshka LM suites",
        
        description: "Research skills Matryoshka Language Model Suites golombi The paper closely aligns with Nathan Godey’s research on efficient language model design and complements Yoav Artzi’s broader work on advancing language modeling methods.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/authors-The-minds-behind-Matryoshka/";
          
        },
      },{
        id: "post-posts-2026-literature-review",
        
          title: "🔬 Literature Review: Matryoshka LM Suites — Matryoshka LM suites",
        
        description: "Research skills Matryoshka Language Model Suites leonicus Contextualizing Matryoshka LM Suites within speculative decoding, knowledge distillation, and nested/elastic transformer architectures.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/Literature-Review/";
          
        },
      },{
        id: "post-posts-2026-visualizing-models",
        
          title: "📊 Visualizing 🪆 Models — Matryoshka LM suites",
        
        description: "Visualization Matryoshka Language Model Suites IdoRavid Ido Ravid Diagrams of the nested model suite and its junction mechanism.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/visualizing-models/";
          
        },
      },{
        id: "post-posts-2026-scouting-recent-non-trending",
        
          title: "🔭 Does sharing KV cache ruin alignment and why do we apply... — Matryoshka LM suites",
        
        description: "Paper scouting Matryoshka Language Model Suites AdamGabet Adam Gabet 2 papers similar to parts of the paper",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/scouting-recent-non-trending/";
          
        },
      },{
        id: "post-posts-2026-key-visual-matryoshka-lm-suites",
        
          title: "📊 Visualizing the core idea of Matryoshka LM Suites — Matryoshka LM suites",
        
        description: "Visualization Matryoshka Language Model Suites Tomeratia Tomer Atia One figure that shows how three separate models become one nested model, and where the savings come from.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/key-visual-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-critique-matryoshka-lm-suites-achi-or",
        
          title: "🔬 Critique of Matryoshka Language Model Suites — Matryoshka LM suites",
        
        description: "Research skills Matryoshka Language Model Suites achi-or Achi-Or Clean idea to boost efficency for training model suites, should use more extensive experiments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-matryoshka-lm-suites-achi-or/";
          
        },
      },{
        id: "post-posts-2026-autoregressive-vs-diffusion",
        
          title: "🧠 How autoregressive and diffusion LMs imitate each other, and why it... — Cross-lingual knowledge in pretraining",
        
        description: "Learning to learn Why Pretraining Fails to Share Cross-Lingual Knowledge liadber Liad Bercovitch A claim from week 1, made easier to follow with pictures: each model type can do what the other does, and what it costs to do so.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/autoregressive-vs-diffusion/";
          
        },
      },{
        id: "post-posts-2026-social-matryoshka-lm-suites",
        
          title: "📣 Matryoshka Language Model Suites in a thread — Matryoshka LM suites",
        
        description: "Communicate to the world Matryoshka Language Model Suites Shueyr Yehoshua Rothstein Social media posts for Matryoshka Language Model Suites.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/social-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-copyedit-matryoshka-lm-suites",
        
          title: "✍️ Editing the methods of Matryoshka LM suites — Matryoshka LM suites",
        
        description: "Writing Matryoshka Language Model Suites AdamJaber03 Adam Gaber sub-models are made of blocks",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/copyedit-matryoshka-lm-suites/";
          
        },
      },{
        id: "post-posts-2026-critique-matryoshka-lm-suites-ga26",
        
          title: "🔬 critique of matryoshka paper (GA26) — Matryoshka LM suites",
        
        description: "Research skills Matryoshka Language Model Suites ohad-agadi ohad The narative about saving on parameters is diluted by a secondary point about cheap distiliation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique-matryoshka-lm-suites-ga26/";
          
        },
      },{
        id: "post-posts-2026-week-1-in-one-page",
        
          title: "📣 Week 0 in one page: tokens keep knowledge apart — Cross-lingual knowledge in pretraining",
        
        description: "Communicate to the world Why Pretraining Fails to Share Cross-Lingual Knowledge course-team Course team The paper, what we learned, and everything the class wrote about it, in a five-minute read.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/week-1-in-one-page/";
          
        },
      },{
        id: "post-posts-2026-three-things-to-remember",
        
          title: "✍️ Three things to remember, and where the paper hides them — Cross-lingual knowledge in pretraining",
        
        description: "Writing Why Pretraining Fails to Share Cross-Lingual Knowledge course-team Course team The points most readers should leave with, and how the paper could make them harder to miss.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/three-things-to-remember/";
          
        },
      },{
        id: "post-posts-2026-the-paper-in-four-feeds",
        
          title: "📣 The paper in four feeds — Cross-lingual knowledge in pretraining",
        
        description: "Communicate to the world Why Pretraining Fails to Share Cross-Lingual Knowledge course-team Course team Posts for X, Bluesky, Mastodon and LinkedIn, and why each one is written differently.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/the-paper-in-four-feeds/";
          
        },
      },{
        id: "post-posts-2026-the-core-idea-in-one-picture",
        
          title: "📊 The core idea in one picture — Cross-lingual knowledge in pretraining",
        
        description: "Visualization Why Pretraining Fails to Share Cross-Lingual Knowledge course-team Course team Same sentence, same model, different token IDs, and the knowledge stops flowing. A diagram of the three setups.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/the-core-idea-in-one-picture/";
          
        },
      },{
        id: "post-posts-2026-rewriting-the-abstract",
        
          title: "✍️ Rewriting the abstract: lead with the surprise — Cross-lingual knowledge in pretraining",
        
        description: "Writing Why Pretraining Fails to Share Cross-Lingual Knowledge course-team Course team The paper's most striking result is buried in sentence six. Here is a version that starts with it.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/rewriting-the-abstract/";
          
        },
      },{
        id: "post-posts-2026-reimplementing-cleq",
        
          title: "💻 Reimplementing CLeq: what does 12.6% actually mean? — Cross-lingual knowledge in pretraining",
        
        description: "Coding Why Pretraining Fails to Share Cross-Lingual Knowledge course-team Course team I simulated the paper's measurement with a known amount of transfer. The metric is right at 0% and 100%, and generous in between.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/reimplementing-cleq/";
          
        },
      },{
        id: "post-posts-2026-literature-map",
        
          title: "🔬 Where this paper comes from: a literature map — Cross-lingual knowledge in pretraining",
        
        description: "Research skills Why Pretraining Fails to Share Cross-Lingual Knowledge course-team Course team The four lines of work it builds on, and the one it argues with.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/literature-map/";
          
        },
      },{
        id: "post-posts-2026-follow-ups-worth-doing",
        
          title: "🔬 Five follow-ups worth doing — Cross-lingual knowledge in pretraining",
        
        description: "Research skills Why Pretraining Fails to Share Cross-Lingual Knowledge course-team Course team Concrete next experiments, from a weekend project to a thesis chapter, and why each is worth the time.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/follow-ups-worth-doing/";
          
        },
      },{
        id: "post-posts-2026-fictive-facts",
        
          title: "🧠 Fictive facts: how to know exactly what a model saw — Cross-lingual knowledge in pretraining",
        
        description: "Learning to learn Why Pretraining Fails to Share Cross-Lingual Knowledge course-team Course team A five-minute lesson on the trick that makes controlled knowledge experiments in pretraining possible.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/fictive-facts/";
          
        },
      },{
        id: "post-posts-2026-critique",
        
          title: "🔬 Critique: a clean diagnosis, a partial cure — Cross-lingual knowledge in pretraining",
        
        description: "Research skills Why Pretraining Fails to Share Cross-Lingual Knowledge course-team Course team Strengths, weaknesses, what would have made it stronger, and a verdict.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/critique/";
          
        },
      },{
        id: "post-posts-2026-a-better-figure-2",
        
          title: "📊 A better Figure 2: the threshold the bar chart hides — Cross-lingual knowledge in pretraining",
        
        description: "Visualization Why Pretraining Fails to Share Cross-Lingual Knowledge course-team Course team The paper's key soft-mapping result is a curve with a cliff. Drawn as bars, the cliff disappears.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/posts/2026/a-better-figure-2/";
          
        },
      },{id: "guides-guides-chill",
          title: "chill.md",
          description: "chill",
          section: "Guides",handler: () => {
              window.location.href = "/guides/chill/";
            },},{id: "guides-guides-coding",
          title: "coding.md",
          description: "coding",
          section: "Guides",handler: () => {
              window.location.href = "/guides/coding/";
            },},{id: "guides-guides-communication",
          title: "communication.md",
          description: "communication",
          section: "Guides",handler: () => {
              window.location.href = "/guides/communication/";
            },},{id: "guides-guides-learning",
          title: "learning.md",
          description: "learning",
          section: "Guides",handler: () => {
              window.location.href = "/guides/learning/";
            },},{id: "guides-guides-research",
          title: "research.md",
          description: "research",
          section: "Guides",handler: () => {
              window.location.href = "/guides/research/";
            },},{id: "guides-guides-scouting",
          title: "scouting.md",
          description: "scouting",
          section: "Guides",handler: () => {
              window.location.href = "/guides/scouting/";
            },},{id: "guides-guides-visualization",
          title: "visualization.md",
          description: "visualization",
          section: "Guides",handler: () => {
              window.location.href = "/guides/visualization/";
            },},{id: "guides-guides-writing",
          title: "writing.md",
          description: "writing",
          section: "Guides",handler: () => {
              window.location.href = "/guides/writing/";
            },},{id: "papers-papers-cross-lingual-knowledge-pretraining",
          title: "cross-lingual-knowledge-pretraining.md",
          description: "Bilingual LLMs learn the same fact twice, once per language, and the cause is largely tokenization: two copies of English with disjoint token IDs already fail to share knowledge. Mapping...",
          section: "Papers",handler: () => {
              window.location.href = "/papers/cross-lingual-knowledge-pretraining/";
            },},{id: "papers-papers-diffusion-super-data-learners",
          title: "diffusion-super-data-learners.md",
          description: "( after week 9. Edit this file: one or two sentences someone can read in 10 seconds.) Jinjie Ni, Qian Liu, Longxu Dou, Chao Du, Zili Wang, Hang Yan, Tianyu...",
          section: "Papers",handler: () => {
              window.location.href = "/papers/diffusion-super-data-learners/";
            },},{id: "papers-papers-llm-jepa",
          title: "llm-jepa.md",
          description: "( after week 6. Edit this file: one or two sentences someone can read in 10 seconds.) Hai Huang, Yann LeCun, Randall Balestriero llm-jepa",
          section: "Papers",handler: () => {
              window.location.href = "/papers/llm-jepa/";
            },},{id: "papers-papers-machine-playing",
          title: "machine-playing.md",
          description: "( after week 8. Edit this file: one or two sentences someone can read in 10 seconds.) Nathan Cloos, Antonio Norelli, Daniel Durbin, Jacob Andreas, Daniela Rus, Phillip Isola machine-playing...",
          section: "Papers",handler: () => {
              window.location.href = "/papers/machine-playing/";
            },},{id: "papers-papers-matryoshka-lm-suites",
          title: "matryoshka-lm-suites.md",
          description: "Releasing models in a suite with various scales has become standard. This paper suggests a nested architecture instead of separate training for each scale, providing gains in compute and memory....",
          section: "Papers",handler: () => {
              window.location.href = "/papers/matryoshka-lm-suites/";
            },},{id: "papers-papers-multi-stream-attention-residuals",
          title: "multi-stream-attention-residuals.md",
          description: "Instead of a plain residual connection, each layer attends over the outputs of earlier layers, with several heads that each look at the past through a different context window. At...",
          section: "Papers",handler: () => {
              window.location.href = "/papers/multi-stream-attention-residuals/";
            },},{id: "papers-papers-muon-adamw-finetuning-gap",
          title: "muon-adamw-finetuning-gap.md",
          description: "( after week 7. Edit this file: one or two sentences someone can read in 10 seconds.) Catherine Li, Jingchu Gai, Andrej Risteski, Jacob Mitchell Springer, Aditi Raghunathan muon-adamw-finetuning-gap",
          section: "Papers",handler: () => {
              window.location.href = "/papers/muon-adamw-finetuning-gap/";
            },},{id: "papers-papers-recurrent-depth-latent-reasoning",
          title: "recurrent-depth-latent-reasoning.md",
          description: "This paper suggests an efficient approach towards test-time compute scaling. While Chain-of-Thought has proven effective, it is wasteful in memory and compute by design, the authors suggest a latent reasoning...",
          section: "Papers",handler: () => {
              window.location.href = "/papers/recurrent-depth-latent-reasoning/";
            },},{id: "papers-papers-rewriting-pretraining-data",
          title: "rewriting-pretraining-data.md",
          description: "( after week 10. Edit this file: one or two sentences someone can read in 10 seconds.) Jiyun Park, Jinwoo Kim, Kyungbin Min, Hoyeon Chang, Sohee Yang, Kyunghyun Cho, Seunghoon...",
          section: "Papers",handler: () => {
              window.location.href = "/papers/rewriting-pretraining-data/";
            },},{id: "papers-papers-spurious-forgetting",
          title: "spurious-forgetting.md",
          description: "( after week 5. Edit this file: one or two sentences someone can read in 10 seconds.) Vedant Palit, Florent Draye, Nicolas Zucchet, Zhijing Jin, Bernhard Schölkopf spurious-forgetting",
          section: "Papers",handler: () => {
              window.location.href = "/papers/spurious-forgetting/";
            },},{id: "papers-papers-tokenization-survey",
          title: "tokenization-survey.md",
          description: "Tokenization is the fundamental step where text is split into the building blocks an LLM digests. It has implications for efficiency, multilingual balance, and security; this survey is both a...",
          section: "Papers",handler: () => {
              window.location.href = "/papers/tokenization-survey/";
            },},{id: "people-people-adamgabet",
          title: "Adam Gabet",
          description: "AdamGabet Weizmann Institute of Science Biological Foundation Models",
          section: "People",handler: () => {
              window.location.href = "/people/adamgabet/";
            },},{id: "people-people-adamjaber03",
          title: "Adam Gaber",
          description: "AdamJaber03 Weizmann Institute of Science multilingual LLMs",
          section: "People",handler: () => {
              window.location.href = "/people/adamjaber03/";
            },},{id: "people-people-eylonkrause",
          title: "Eylon Krause",
          description: "EylonKrause",
          section: "People",handler: () => {
              window.location.href = "/people/eylonkrause/";
            },},{id: "people-people-idoravid",
          title: "Ido Ravid",
          description: "IdoRavid",
          section: "People",handler: () => {
              window.location.href = "/people/idoravid/";
            },},{id: "people-people-itamarfruchter",
          title: "Itamar",
          description: "ItamarFruchter Weizmann Institute of Science",
          section: "People",handler: () => {
              window.location.href = "/people/itamarfruchter/";
            },},{id: "people-people-matanbartov",
          title: "Matan Bar Tov",
          description: "MatanBarTov Weizmann Institute of Science One sentence about what you work on or care about.",
          section: "People",handler: () => {
              window.location.href = "/people/matanbartov/";
            },},{id: "people-people-nathanadda",
          title: "Nathan Adda",
          description: "NathanAdda Weizmann Institute of Science I am interested in AI research, specifically in NLP and interpretability.",
          section: "People",handler: () => {
              window.location.href = "/people/nathanadda/";
            },},{id: "people-people-nettashemesh103",
          title: "Netta Shemesh",
          description: "NettaShemesh103 Weizmann Institute of Science I am interested in AI and its integration into problems in the physical world",
          section: "People",handler: () => {
              window.location.href = "/people/nettashemesh103/";
            },},{id: "people-people-nicolasrw",
          title: "Nicolas",
          description: "NicolasRW Weizmann Institute of Science",
          section: "People",handler: () => {
              window.location.href = "/people/nicolasrw/";
            },},{id: "people-people-reuvenspitz",
          title: "Reuvenspitz",
          description: "Reuvenspitz",
          section: "People",handler: () => {
              window.location.href = "/people/reuvenspitz/";
            },},{id: "people-people-shueyr",
          title: "Yehoshua Rothstein",
          description: "Shueyr Weizmann Institute of Science",
          section: "People",handler: () => {
              window.location.href = "/people/shueyr/";
            },},{id: "people-people-talsokolov",
          title: "Tal Sokolov",
          description: "TalSokolov Weizmann Institute of Science",
          section: "People",handler: () => {
              window.location.href = "/people/talsokolov/";
            },},{id: "people-people-tomeratia",
          title: "Tomer Atia",
          description: "Tomeratia Weizmann Institute of Science I'm interested in NLP and computer vision.",
          section: "People",handler: () => {
              window.location.href = "/people/tomeratia/";
            },},{id: "people-people-achi-or",
          title: "Achi-Or",
          description: "achi-or Weizmann Institute of Science",
          section: "People",handler: () => {
              window.location.href = "/people/achi-or/";
            },},{id: "people-people-ayelet-seeman",
          title: "Ayelet Seeman",
          description: "ayelet-seeman Weizmann Institute of Science Working on evals, want to learn everything.",
          section: "People",handler: () => {
              window.location.href = "/people/ayelet-seeman/";
            },},{id: "people-people-borgr",
          title: "Leshem Choshen",
          description: "borgr Weizmann Institute of Science · MIT-IBM Watson AI Lab Openly researching the future of humane AI.",
          section: "People",handler: () => {
              window.location.href = "/people/borgr/";
            },},{id: "people-people-chanoch1234",
          title: "Chanoch Baranes",
          description: "chanoch1234 Weizmann Institute of Science Interested in machine learning and computational biology.",
          section: "People",handler: () => {
              window.location.href = "/people/chanoch1234/";
            },},{id: "people-people-chenshani-droid",
          title: "Chen Shani",
          description: "chenshani-droid Weizmann Institute of Science MSc student in Computer Science, interested in machine learning and AI research",
          section: "People",handler: () => {
              window.location.href = "/people/chenshani-droid/";
            },},{id: "people-people-course-team",
          title: "Course team",
          description: "course-team Active AI Reading Author of the example posts. Copy them, then do better.",
          section: "People",handler: () => {
              window.location.href = "/people/course-team/";
            },},{id: "people-people-deamir",
          title: "Amir Deitch",
          description: "deamir Weizmann Institute of Science",
          section: "People",handler: () => {
              window.location.href = "/people/deamir/";
            },},{id: "people-people-gilk717",
          title: "Gil Karin",
          description: "gilk717",
          section: "People",handler: () => {
              window.location.href = "/people/gilk717/";
            },},{id: "people-people-golombi",
          title: "golombi",
          description: "golombi Weizmann Institute of Science One sentence about what you work on or care about.",
          section: "People",handler: () => {
              window.location.href = "/people/golombi/";
            },},{id: "people-people-liadber",
          title: "Liad Bercovitch",
          description: "liadber Weizmann Institute of Science Software engineer.",
          section: "People",handler: () => {
              window.location.href = "/people/liadber/";
            },},{id: "people-people-nivcohen-ml",
          title: "Niv Cohen",
          description: "nivcohen-ml Weizmann Institute of Science generative modeling of single-cell perturbation responses",
          section: "People",handler: () => {
              window.location.href = "/people/nivcohen-ml/";
            },},{id: "people-people-odedorenstein",
          title: "Oded Orenstein",
          description: "odedorenstein Weizmann Institute of Science LLM Benchmark Contamination",
          section: "People",handler: () => {
              window.location.href = "/people/odedorenstein/";
            },},{id: "people-people-ohad-agadi",
          title: "ohad",
          description: "ohad-agadi Weizmann Institute of Science sup",
          section: "People",handler: () => {
              window.location.href = "/people/ohad-agadi/";
            },},{id: "people-people-roey-magen",
          title: "Roey Magen",
          description: "roey-magen Weizmann Institute of Science",
          section: "People",handler: () => {
              window.location.href = "/people/roey-magen/";
            },},{id: "people-people-shachar731945",
          title: "Shahar Avni",
          description: "shachar731945 Weizmann Institute of Science",
          section: "People",handler: () => {
              window.location.href = "/people/shachar731945/";
            },},{id: "people-people-shaharossy",
          title: "Shahar Ossy",
          description: "shaharOssy",
          section: "People",handler: () => {
              window.location.href = "/people/shaharossy/";
            },},{id: "people-people-shniki",
          title: "Shani Maor",
          description: "shniki Weizmann Institute of Science",
          section: "People",handler: () => {
              window.location.href = "/people/shniki/";
            },},{id: "people-people-sprinzak",
          title: "Danielle Sprinzak",
          description: "sprinzak Weizmann Institute of Science",
          section: "People",handler: () => {
              window.location.href = "/people/sprinzak/";
            },},{id: "people-people-yakovafgin",
          title: "Yakov Levi Afgin",
          description: "yakovafgin",
          section: "People",handler: () => {
              window.location.href = "/people/yakovafgin/";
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
