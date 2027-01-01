---
layout: post
section: blog
title: "Is Cloudflare blocking AI crawlers? How to check"
description: "If AI crawlers can’t open your website, ChatGPT and others can’t recommend it from there. Check Cloudflare in five minutes and see which bots to allow."
h1: "Is Cloudflare blocking AI crawlers from your website?"
crumb: Is your firewall hiding you from AI?
card: Is your firewall hiding you from AI?
blurb: Check in five minutes if Cloudflare blocks AI crawlers.
eyebrow: Fix it
parent: [Guides, /blog/]
tint: "#FFD0A8"
published_on: "2026-09-06"
updated: "2026-12-27"
box: audit
tldr: "Cloudflare may be blocking AI crawlers from your website. It has blocked them by default on new websites since July 2025, so your website can look fine to you and be closed to AI. Check this before you rewrite a single page."
faq:
  - q: Does Cloudflare block AI crawlers by default?
    a: "For websites added since July 2025, Cloudflare asks or blocks by default, depending on the setup. From 15 September 2026, new websites also block training and agent bots by default on pages with ads. Older websites keep the settings they had."
  - q: My robots.txt allows AI. Am I safe?
    a: "Not yet. robots.txt is a polite request. A firewall is a locked door. You need to check both."
  - q: Should I allow every AI crawler?
    a: "It’s your choice. To appear in AI answers, allow the search crawlers. Training crawlers are a separate decision."
  - q: What is a 403 error?
    a: "It means the server refused to open the page. It doesn’t tell you which part refused: your hosting, your firewall or your website itself."
next_links: [["/ai-seo-checklist/", "The other nine access checks, and 40 more."], ["/blog/why-your-brand-is-invisible-to-ai/", "Still not named? Six more reasons to rule out."], ["/what-is-aeo/", "Make sure crawlers find a clear answer when they arrive."]]
next_title: "Door open? Next"
---

## Why does Cloudflare block AI crawlers?

Many websites sit behind a service like Cloudflare, which keeps bad bots out. AI crawlers are bots too, so they can be stopped at the same door.

In [July 2025](https://www.cloudflare.com/press/press-releases/2025/cloudflare-just-changed-how-ai-crawlers-scrape-the-internet-at-large/) Cloudflare started blocking AI crawlers by default on new websites. In [September 2026](https://blog.cloudflare.com/content-independence-day-ai-options/) it split them into three groups, search, agent and training, with separate settings for each.

## How to check if AI crawlers are blocked

1. **Open robots.txt** Go to yourwebsite.com/robots.txt. Look for “Disallow: /” under a name like GPTBot or OAI-SearchBot.
2. **Look in Cloudflare** Open Security, then Bots. See what is set for AI crawlers.
3. **Ask an AI tool** Ask ChatGPT to open one of your product pages and tell you the price. If it can’t, find out why.
4. **Test more than the homepage** One page can be open while another shows a “Are you human?” check.
5. **Ask your developer for the logs** They show which crawlers came and what they were told.
{:.steps}

## Which crawlers matter for AI answers?

| Crawler | From | If you block it |
|---|---|---|
| OAI-SearchBot | OpenAI | You don’t appear in ChatGPT search answers |
| OAI-AdsBot | OpenAI | OpenAI can’t check the page behind your ChatGPT Ad |
| PerplexityBot | Perplexity | Perplexity may not use your pages |
| Googlebot | Google | You disappear from Google Search and its AI answers |
| Bingbot | Microsoft | You disappear from Bing and Copilot |
| GPTBot, ClaudeBot | OpenAI, Anthropic | Your pages aren’t used for training. Search isn’t affected |

See [OpenAI’s own list of its crawlers](https://developers.openai.com/api/docs/bots).

**Take care with one Cloudflare setting.** If you block training bots, crawlers that do both search and training can be blocked too. Cloudflare’s announcement names Googlebot, Applebot and Bingbot. Read the setting twice before you save it.

## Which AI crawlers should you allow?

- **You sell something:** allow search crawlers. Allowing training is usually fine too.
- **You sell your content, like a newspaper or a course:** allow search, and think carefully about training.
- **You have private pages:** protect them with a login, not with robots.txt.
{:.ticks}

## After you change it

OpenAI says a robots.txt change can take about 24 hours to reach its search crawler. Test the same pages again after two days, then ask your buyers’ questions a few weeks later.
