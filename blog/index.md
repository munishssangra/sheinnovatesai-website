---
title: "AI search guides and articles, in plain English"
description: "Plain guides on ChatGPT, Google AI and ChatGPT Ads: how AI chooses brands, what ads cost, why you’re missing from answers and how to fix it, by topic."
h1: "All guides and articles"
crumb: Guides
card: All guides and articles
blurb: "Every guide, sorted by the question you have."
eyebrow: Guides
tint: "#E9E7FF"
lede: "Pick the question you have. Each guide starts with the answer."
next_title: Prefer to talk it through?
next_links: [/contact/, /ai-seo-pricing/, /ai-visibility-tool/]
redirect_from: [/blog/blog-post-template/]
---
{% for g in site.data.map %}{% if g.guide %}
## {{ g.name }}

{{ g.text }}

{% include links.html urls=g.urls %}
{% endif %}{% endfor %}
