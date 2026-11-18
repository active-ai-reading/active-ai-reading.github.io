// One-click "Write" links.
// A link like <a class="write-link" data-role="research" data-task="critique" data-paper="...">
// opens GitHub's editor with a new post already named, dated and filled from templates/<role>.md.
// <a class="profile-link"> does the same for a profile in _people/.
// Without data-paper, the paper of the upcoming meeting (from _data/schedule.yml) is used.
(function () {
  const cfg = window.AAR_WRITE;
  if (!cfg) return;

  const TASK_DEFAULTS = {
    copyedit: (p) => ({ title: `${p}: copyediting <section>`, desc: "What changed in this section and the writing rule behind it." }),
    "key-points": (p) => ({ title: `The points that matter in ${p}`, desc: "The key takeaways readers should walk away with, and where the paper buries them." }),
    compile: (p) => ({ title: `${p} in one page`, desc: `A synthesis of what the class found in ${p}.` }),
    extras: (p) => ({ title: `${p}: <video / poster / explainer>`, desc: `Communicating the core ideas of ${p}.` }),
  };

  function classDate(week) {
    const [y, m, d] = (cfg.dates[week] || "9999-12-31").split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function currentPaper() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let pick = null;
    for (const w of cfg.schedule) {
      if (!w.paper) continue;
      pick = w.paper;
      if (classDate(w.week) >= today) return w.paper;
    }
    return pick || "paper-id";
  }

  function today() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  async function template(name) {
    const r = await fetch(`https://raw.githubusercontent.com/${cfg.repo}/main/templates/${name}.md`);
    if (!r.ok) throw new Error("template not found");
    return r.text();
  }

  function editorUrl(path, text) {
    return `https://github.com/${cfg.repo}/new/main?filename=${encodeURIComponent(path)}&value=${encodeURIComponent(text)}`;
  }

  async function openPost(a) {
    const role = a.dataset.role;
    const task = a.dataset.task;
    const paper = a.dataset.paper || currentPaper();
    const paperLabel = (cfg.papers && cfg.papers[paper]) || paper;
    const taskLabel = ((cfg.tasks && cfg.tasks[task]) || task).replace(" (cancelled)", "");

    let text = await template(role);
    text = text
      .split("\n")
      .filter((l) => !/^# Copy to /.test(l))
      .join("\n")
      .replace(/^paper:.*$/m, `paper: ${paper}`)
      .replace(/^task:.*$/m, `task: ${task}`);

    if (TASK_DEFAULTS[task]) {
      const custom = TASK_DEFAULTS[task](paperLabel);
      text = text
        .replace(/^title:.*$/m, `title: ${custom.title}`)
        .replace(/^description:.*$/m, `description: ${custom.desc}`);
    } else {
      text = text
        .replace(/<Critique \/ literature review \/ follow-ups>/g, taskLabel)
        .replace(/<paper>|<Paper>/g, paperLabel);
    }

    text = text.replace(/^title:\s*(.+)$/m, (_, raw) => {
      const unquoted = raw.trim().replace(/^["']|["']$/g, "").replace(/"/g, '\\"');
      return `title: "${unquoted}"`;
    });

    const suffix = Date.now().toString(36).slice(-4);
    location.href = editorUrl(`_posts/${today()}-${task}-${paper}-${suffix}.md`, text);
  }

  async function openProfile() {
    const text = (await template("person"))
      .split("\n")
      .filter((l) => !/^# (Copy this file|The filename must)/.test(l))
      .join("\n");
    location.href = editorUrl("_people/your-github-username.md", text);
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a.write-link, a.profile-link");
    if (!a) return;
    e.preventDefault();
    (a.classList.contains("profile-link") ? openProfile() : openPost(a)).catch(() => {
      location.href = a.href;
    });
  });
})();

// A <select class="write-select"> of "role/task" values drives the Write link next to it.
document.addEventListener("change", (e) => {
  const s = e.target.closest("select.write-select");
  if (!s) return;
  const a = s.parentElement.querySelector("a.write-link");
  const [role, task] = s.value.split("/");
  a.dataset.role = role;
  a.dataset.task = task;
});
