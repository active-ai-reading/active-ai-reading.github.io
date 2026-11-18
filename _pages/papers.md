---
layout: page
title: Papers
permalink: /papers/
nav: true
nav_order: 1
description: Every paper the course reads, latest week first, with everything the class wrote about it.
---

{% include course/paper_grid.liquid %}

<details class="course-drawer">
  <summary>In the course? How to add a paper</summary>
  <div class="course-drawer-body">
    Run <code>python3 bin/add_paper.py &lt;arXiv id&gt; --week &lt;n&gt;</code> to write <code>_papers/&lt;short-id&gt;.md</code> from arXiv and put it on the schedule, or copy <code>templates/paper.md</code> by hand. See the <a href="{{ '/guide/' | relative_url }}">guide</a>.
  </div>
</details>
