---
layout: page
permalink: /posts/
title: Posts
nav: true
nav_order: 2
description: Critique, rewrite, visualize, and reimplement — explore everything the class has published across papers and roles.
---

<div class="explore-controls">
  <div class="explore-search-row">
    <input
      type="search"
      id="explore-search"
      class="explore-search-input"
      placeholder="Search posts by title, concept, paper, or author..."
      aria-label="Search posts"
    >
  </div>

  <div class="explore-filter-group">
    <span class="filter-label">Paper</span>
    <div class="filter-bar" id="explore-paper-filters" role="group" aria-label="Filter by paper">
      <button type="button" class="filter-chip active" aria-pressed="true" data-paper="all">
        All papers <span class="chip-count">{{ site.posts.size }}</span>
      </button>
      {%- assign _shown_papers = '' -%}
      {%- assign _rev_sched = site.data.schedule | reverse -%}
      {%- for w in _rev_sched -%}
        {%- if w.paper -%}
          {%- assign _p = site.papers | where: 'slug', w.paper | first -%}
          {%- capture _k %}|{{ w.paper }}|{% endcapture -%}
          {%- if _p -%}{%- unless _shown_papers contains _k -%}
            {%- assign _pn = site.posts | where: 'paper', _p.slug | size -%}
            {%- if _pn > 0 -%}
              <button type="button" class="filter-chip" aria-pressed="false" data-paper="{{ _p.slug }}">
                {{ _p.short | default: _p.title }} <span class="chip-count">{{ _pn }}</span>
              </button>
            {%- endif -%}
            {%- assign _shown_papers = _shown_papers | append: _k -%}
          {%- endunless -%}{%- endif -%}
        {%- endif -%}
      {%- endfor -%}
      {%- for _up in site.papers -%}
        {%- capture _k %}|{{ _up.slug }}|{% endcapture -%}
        {%- unless _shown_papers contains _k -%}
          {%- assign _pn = site.posts | where: 'paper', _up.slug | size -%}
          {%- if _pn > 0 -%}
            <button type="button" class="filter-chip" aria-pressed="false" data-paper="{{ _up.slug }}">
              {{ _up.short | default: _up.title }} <span class="chip-count">{{ _pn }}</span>
            </button>
          {%- endif -%}
          {%- assign _shown_papers = _shown_papers | append: _k -%}
        {%- endunless -%}
      {%- endfor -%}
    </div>
  </div>

  <div class="explore-filter-group">
    <span class="filter-label">Role</span>
    <div class="filter-bar" id="explore-role-filters" role="group" aria-label="Filter by role">
      <button type="button" class="filter-chip active" aria-pressed="true" data-role="all">
        All roles <span class="chip-count">{{ site.posts.size }}</span>
      </button>
      {% for r in site.data.roles %}
        {%- assign _rn = site.posts | where: 'role', r.id | size -%}
        {% if _rn > 0 %}
          <button type="button" class="filter-chip" aria-pressed="false" data-role="{{ r.id }}" style="--role-color: {{ r.color }}">
            {{ r.icon }} {{ r.name }} <span class="chip-count">{{ _rn }}</span>
          </button>
        {% endif %}
      {% endfor %}
    </div>
  </div>
</div>

<div class="explore-status">
  <span id="explore-count">Showing all {{ site.posts.size }} posts</span>
  <button type="button" class="reset-filters-btn" id="explore-reset" hidden>Reset filters</button>
</div>

<div class="post-grid" id="explore-grid">
  {% for post in site.posts %}
    {% include course/post_card.liquid post=post show_paper=true %}
  {% endfor %}
</div>

<p id="explore-empty" class="muted" hidden>No posts match these filters yet — try clearing one of the filters above.</p>

<script>
  (function () {
    var grid = document.getElementById("explore-grid");
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".post-card"));
    var searchInput = document.getElementById("explore-search");
    var paperBar = document.getElementById("explore-paper-filters");
    var roleBar = document.getElementById("explore-role-filters");
    var countEl = document.getElementById("explore-count");
    var resetBtn = document.getElementById("explore-reset");
    var emptyEl = document.getElementById("explore-empty");

    var state = { paper: "all", role: "all", q: "" };

    function safeDecode(s) {
      try {
        return decodeURIComponent(s);
      } catch (_) {
        return s;
      }
    }

    function parseHash() {
      var h = (window.location.hash || "").replace(/^#/, "");
      if (!h) return;
      h.split("&").forEach(function (pair) {
        var idx = pair.indexOf("=");
        if (idx > 0) {
          var k = safeDecode(pair.slice(0, idx));
          var v = safeDecode(pair.slice(idx + 1));
          if (k === "role" || k === "paper") state[k] = v;
          if (k === "q") {
            state.q = v;
            searchInput.value = v;
          }
        }
      });
    }

    function updateHash() {
      var parts = [];
      if (state.paper !== "all") parts.push("paper=" + encodeURIComponent(state.paper));
      if (state.role !== "all") parts.push("role=" + encodeURIComponent(state.role));
      if (state.q) parts.push("q=" + encodeURIComponent(state.q));
      var nextHash = parts.length ? "#" + parts.join("&") : window.location.pathname + window.location.search;
      history.replaceState(null, "", nextHash);
    }

    function render() {
      var q = state.q.trim().toLowerCase();
      var terms = q ? q.split(/\s+/) : [];
      var shown = 0;
      cards.forEach(function (c) {
        var okPaper = state.paper === "all" || c.getAttribute("data-paper") === state.paper;
        var okRole = state.role === "all" || c.getAttribute("data-role") === state.role;
        var blob = c.getAttribute("data-search") || "";
        var okQ = !terms.length || terms.every(function (t) { return blob.indexOf(t) !== -1; });
        var match = okPaper && okRole && okQ;
        c.hidden = !match;
        if (match) shown++;
      });

      paperBar.querySelectorAll(".filter-chip").forEach(function (b) {
        var active = b.getAttribute("data-paper") === state.paper;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      roleBar.querySelectorAll(".filter-chip").forEach(function (b) {
        var active = b.getAttribute("data-role") === state.role;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });

      var filtered = state.paper !== "all" || state.role !== "all" || q !== "";
      countEl.textContent = filtered
        ? "Showing " + shown + " of " + cards.length + " posts"
        : "Showing all " + cards.length + " posts";
      resetBtn.hidden = !filtered;
      emptyEl.hidden = shown > 0 || !filtered;
    }

    paperBar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-paper]");
      if (!btn) return;
      state.paper = btn.getAttribute("data-paper");
      updateHash();
      render();
    });

    roleBar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-role]");
      if (!btn) return;
      state.role = btn.getAttribute("data-role");
      updateHash();
      render();
    });

    searchInput.addEventListener("input", function () {
      state.q = searchInput.value;
      updateHash();
      render();
    });

    resetBtn.addEventListener("click", function () {
      state = { paper: "all", role: "all", q: "" };
      searchInput.value = "";
      updateHash();
      render();
    });

    window.addEventListener("hashchange", function () {
      state = { paper: "all", role: "all", q: "" };
      searchInput.value = "";
      parseHash();
      render();
    });

    parseHash();
    render();
  })();
</script>
