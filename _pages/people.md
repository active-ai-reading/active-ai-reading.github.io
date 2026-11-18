---
layout: page
title: People
permalink: /people/
nav: true
nav_order: 3
description: Contributors writing for Active AI Reading.
---

{%- assign people = site.people | sort: 'name' -%}
{%- assign known_slugs = '' | split: '' -%}
{%- for p in people -%}
  {%- assign known_slugs = known_slugs | push: p.slug -%}
{%- endfor -%}

{%- comment -%} Collect unregistered GitHub handles who have already published posts. {%- endcomment -%}
{%- assign extra_handles = '' | split: '' -%}
{%- for post in site.posts -%}
  {%- for h in post.by -%}
    {%- unless h == 'your-github-username' or known_slugs contains h or extra_handles contains h -%}
      {%- assign extra_handles = extra_handles | push: h -%}
    {%- endunless -%}
  {%- endfor -%}
{%- endfor -%}
{%- assign extra_handles = extra_handles | sort -%}

<div class="people-grid">
  {% for p in people %}
    {%- assign n = site.posts | where_exp: 'post', 'post.by contains p.slug' | size -%}
    {% if n > 0 or p.role_in_course == 'instructor' or p.role_in_course == 'TA' %}
      <a class="person-card" href="{{ p.url | relative_url }}">
        <img src="{% if p.photo %}{{ p.photo | relative_url }}{% else %}https://github.com/{{ p.slug }}.png?size=144{% endif %}" alt="{{ p.name | default: p.slug | escape }}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <span class="person-avatar-fallback" style="display:none">{{ p.name | default: p.slug | slice: 0, 1 | upcase }}</span>
        <span class="person-card-name">{{ p.name | default: p.slug | escape }}</span>
        <span class="person-card-sub">{% if p.role_in_course %}{{ p.role_in_course }}{% if n > 0 %} · {% endif %}{% endif %}{% if n > 0 %}{{ n }} post{% if n != 1 %}s{% endif %}{% endif %}</span>
      </a>
    {% endif %}
  {% endfor %}
  {% for h in extra_handles %}
    {%- assign n = site.posts | where_exp: 'post', 'post.by contains h' | size -%}
    <a class="person-card" href="https://github.com/{{ h }}">
      <img src="https://github.com/{{ h }}.png?size=144" alt="{{ h | escape }}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
      <span class="person-avatar-fallback" style="display:none">{{ h | slice: 0, 1 | upcase }}</span>
      <span class="person-card-name">{{ h | escape }}</span>
      <span class="person-card-sub">{{ n }} post{% if n != 1 %}s{% endif %}</span>
    </a>
  {% endfor %}
</div>

{%- assign pending_people = '' | split: '' -%}
{%- for p in people -%}
  {%- assign n = site.posts | where_exp: 'post', 'post.by contains p.slug' | size -%}
  {%- if n == 0 and p.role_in_course != 'instructor' and p.role_in_course != 'TA' -%}
    {%- assign pending_people = pending_people | push: p -%}
  {%- endif -%}
{%- endfor -%}

<details class="course-drawer">
  <summary>In the course? Add your profile{% if pending_people.size > 0 %} · {{ pending_people.size }} more enrolled participants{% endif %}</summary>
  <div class="course-drawer-body">
    <p>Not here yet? <a class="profile-link" href="https://github.com/{{ site.github_repo }}/blob/main/templates/person.md">Add yourself →</a> (rename the file to your GitHub username so your posts link to you).</p>
    {% if pending_people.size > 0 %}
      <p class="muted" style="margin-bottom:0.35rem">Enrolled participants (first post coming soon):</p>
      <div class="pending-people-list">
        {% for p in pending_people %}
          <a href="{{ p.url | relative_url }}">{{ p.name | default: p.slug | escape }}</a>{% unless forloop.last %} · {% endunless %}
        {% endfor %}
      </div>
    {% endif %}
  </div>
</details>
