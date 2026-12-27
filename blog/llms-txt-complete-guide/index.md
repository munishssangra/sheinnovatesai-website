---
layout: post
section: blog
title: "llms.txt: what it is and whether you need it"
description: "llms.txt describes your website to AI tools, but Ahrefs found 97% of these files got no visits in a month. See when it’s worth making one and an example."
h1: "What is llms.txt, and do you need one?"
crumb: Do you need an llms.txt file?
card: Do you need an llms.txt file?
blurb: "What the file does, and why most of them are never read."
eyebrow: Check the claim
parent: [Guides, /blog/]
tint: "#FFE58A"
published_on: "2026-04-12"
updated: "2026-12-27"
box: mentikat
tldr: "llms.txt is a short text file that tells AI tools what’s on your website. You probably don’t need one. Google says you can ignore it, and Ahrefs found that 97% of the files it checked got no visits at all in May 2026. It does no harm, but do other things first."
faq:
  - q: Will llms.txt help me appear in ChatGPT?
    a: "There’s no evidence for it. OpenAI’s documentation for its crawlers talks about robots.txt, not llms.txt."
  - q: Is llms.txt the same as robots.txt?
    a: "No. robots.txt tells crawlers which pages they may open, and the main crawlers follow it. llms.txt only describes your content."
  - q: Does this website have one?
    a: "Yes. It took a few minutes to make, and it’s useful for AI coding tools and agents that look for it. We don’t expect it to change our visibility."
next_links: [["/blog/geo-problem-firewall-cloudflare-ai-crawlers/", "robots.txt and your firewall do decide what AI can read."], ["/blog/schema-markup-for-ai-citations/", "Another popular claim, checked: does schema help?"], ["/what-is-llm-optimization/", "Six things that work, and four you can skip."]]
next_title: "Better uses of your time"
---

> **Correction.** An earlier version of this guide said every website needs this file. The data since then says otherwise, so we changed our advice.

## What does an llms.txt file do?

A plain text file at yourwebsite.com/llms.txt. It lists your main pages with one line about each. The idea was to give AI tools a clean map of your website.

## Do AI tools read llms.txt?

Ahrefs checked [137,000 websites](https://ahrefs.com/blog/llmstxt-study/) in 2026:

| Finding | Number |
|---|---|
| Websites that have the file | 28% |
| Files with no visits in May 2026 | 97% |
| Share of visits from AI bots, where there were any | About 1 in 5 |

Most of the few visits came from SEO tools and other bots, not from the AI tools your buyers use. Google also [says you can ignore it](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## When is an llms.txt file worth having?

- You publish technical documents that developers use with AI coding tools
- Your platform makes it for you, with no work
- You’ve already done everything on our [checklist](/ai-seo-checklist/)
{:.ticks}

## An llms.txt example to copy

```
# Your company name

> One line on what you do and who it is for.

## Main pages
- [Pricing](https://example.com/pricing/): plans and what they include
- [Help centre](https://example.com/help/): setup and common questions
```

Update it when your main pages change. An old file with dead links is worse than none.

## Better ways to spend the hour

1. **Check that AI crawlers can open your pages** [Here’s how](/blog/geo-problem-firewall-cloudflare-ai-crawlers/).
2. **Rewrite the first line of your main page** Say what you do and for whom.
3. **Answer one question your customers ask every week**
{:.steps}
