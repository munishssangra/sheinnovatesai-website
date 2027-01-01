---
title: "Site map | She Innovates AI Private Limited"
description: "Every page on the She Innovates AI Private Limited website, sorted by topic: services, guides, industries, product and company."
h1: "Site map"
crumb: Site map
tint: "#F3F4FC"
noindex: true
updated: "2026-12-26"
---
{% for g in site.data.map %}
## {{ g.name }}

<ul class="ticks">{% for l in g.urls %}{% for p in site.pages %}{% assign pu = p.url | replace: 'index.html', '' %}{% if pu == l %}<li><a href="{{ l }}">{{ p.card | default: p.h1 }}</a></li>{% break %}{% endif %}{% endfor %}{% endfor %}</ul>
{% endfor %}
