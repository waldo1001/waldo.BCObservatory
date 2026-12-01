---
id: post/wingate365-com/https-blog-wingate365-com-2026-11-is-there-anything-github-actions-cant-do-rebuilding-the-bc-blogs-f--962ff4a46a
type: post
title: Is There Anything GitHub Actions Can't Do? Rebuilding the BC Blogs Feed
summary: The BC WhatsApp Community feed used to run on Feed Informer and Make. It was rebuilt as one GitHub Actions workflow in a public repo that runs every 10 minutes, fetches about 130 Business Central sources and handles duplicates. It publishes three RSS feeds and a stats site on GitHub Pages, and posts new items to three WhatsApp groups through the 360Messenger API, now within about 10 minutes instead of up to three hours.
tier: community
language: en
tags:
  - github actions
  - feed aggregation
  - rss
  - automation
  - deduplication
  - community
  - open source
review:
  state: reviewed
  by: opus
  at: "2026-12-01T01:07:01.907Z"
  flags: []
generated:
  at: "2026-12-01T00:17:57.990Z"
  pipeline: 0.2.0
  prompts:
    extract-post: 1
  input_hash: dc4e99de93b267b5ef9c0ee00183d2fcb9372f848345146ba141dd6529eba856
evidence:
  - kind: blog
    url: https://blog.wingate365.com/2026/11/is-there-anything-github-actions-cant-do-rebuilding-the-bc-blogs-feed.html
    title: Is There Anything GitHub Actions Can't Do? Rebuilding the BC Blogs Feed
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: blog
    url: https://blog.wingate365.com/2026/11/is-there-anything-github-actions-cant-do-rebuilding-the-bc-blogs-feed.html
    title: Is There Anything GitHub Actions Can't Do? Rebuilding the BC Blogs Feed
    date: "2026-11-30"
    commit: null
    t: null
    quote: is there anything you can't do with GitHub Actions?
  - kind: blog
    url: https://blog.wingate365.com/2026/11/is-there-anything-github-actions-cant-do-rebuilding-the-bc-blogs-feed.html
    title: Is There Anything GitHub Actions Can't Do? Rebuilding the BC Blogs Feed
    date: "2026-11-30"
    commit: null
    t: null
    quote: New posts now reach WhatsApp within about 10 minutes, instead of up to three hours.
  - kind: blog
    url: https://blog.wingate365.com/2026/11/is-there-anything-github-actions-cant-do-rebuilding-the-bc-blogs-feed.html
    title: Is There Anything GitHub Actions Can't Do? Rebuilding the BC Blogs Feed
    date: "2026-11-30"
    commit: null
    t: null
    quote: Everything about it is visible to anyone who wants to look.
links:
  learn: []
  objects: []
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
post_id: https://blog.wingate365.com/2026/11/is-there-anything-github-actions-cant-do-rebuilding-the-bc-blogs-feed.html
source_id: wingate365-com
source_name: Wingate365
url: https://blog.wingate365.com/2026/11/is-there-anything-github-actions-cant-do-rebuilding-the-bc-blogs-feed.html
published_at: "2026-11-30T09:00:00.000Z"
author: Andy Wingate
full_text: false
words: 1584
quotes:
  - text: is there anything you can't do with GitHub Actions?
    why_it_matters: Captures the post's main theme that GitHub Actions proved flexible enough to replace multiple specialized services
  - text: New posts now reach WhatsApp within about 10 minutes, instead of up to three hours.
    why_it_matters: Shows the concrete performance improvement achieved by consolidating the pipeline
  - text: Everything about it is visible to anyone who wants to look.
    why_it_matters: Highlights the transparency and open-source nature of the solution built entirely in a public repo
code_objects_mentioned: []
systems: []
versions_mentioned: []
preview:
  embeddable: true
  frame_url: null
  image: null
  image_alt: null
  image_w: null
  image_h: null
  site_name: Wingate365
  favicon: https://blog.wingate365.com/favicon.svg
  probed_at: "2026-12-01T01:04:20.644Z"
---

# Is There Anything GitHub Actions Can't Do? Rebuilding the BC Blogs Feed

[Read the post](https://blog.wingate365.com/2026/11/is-there-anything-github-actions-cant-do-rebuilding-the-bc-blogs-feed.html) · Wingate365 (Andy Wingate) · 2026-11-30 · 1584 words · tier community · reviewed (checked by Opus)

> The BC WhatsApp Community feed used to run on Feed Informer and Make. It was rebuilt as one GitHub Actions workflow in a public repo that runs every 10 minutes, fetches about 130 Business Central sources and handles duplicates. It publishes three RSS feeds and a stats site on GitHub Pages, and posts new items to three WhatsApp groups through the 360Messenger API, now within about 10 minutes instead of up to three hours.

## Key points

- GitHub Actions replaced Feed Informer and Make to handle scheduling, feed fetching, deduplication, posting and storage in a single workflow
- Stable post IDs, date handling and a sent log ensure posts appear exactly once and nothing silently drops
- The D365 BC Feeds site shows feed health statistics, source details and status to help discover new BC content
- Blog suggestions flow through GitHub issues where a bot validates feeds and prevents duplicates before merging new sources
- A monthly JSON Lines history log preserves all posts ever seen for duplicate detection and powering stats pages

## Quotes

- "is there anything you can't do with GitHub Actions?" (Captures the post's main theme that GitHub Actions proved flexible enough to replace multiple specialized services)
- "New posts now reach WhatsApp within about 10 minutes, instead of up to three hours." (Shows the concrete performance improvement achieved by consolidating the pipeline)
- "Everything about it is visible to anyone who wants to look." (Highlights the transparency and open-source nature of the solution built entirely in a public repo)

## Context

- Features: RSS feed aggregation, WhatsApp posting automation, Feed health monitoring, Duplicate detection, Automated feed suggestion validation, Title translation, Post history logging

Source: Wingate365, community blog. Summary, key points and quotes are derived (CONTENT-NOTICE.md); read the original for the full text.
