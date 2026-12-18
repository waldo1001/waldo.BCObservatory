---
id: post/jeremyvyska-com/https-jeremyvyska-com-2025-07-25-creating-and-maintaining-a-shared-knowledge-source--129cd5d565
type: post
title: Creating and Maintaining a Shared Knowledge Source
summary: "Walkthrough of building one shared knowledge source for GitHub Copilot, Copilot Notebooks, Copilot Studio and Azure AI Foundry: a GitHub Knowledge repo (including Business Central topics) synced to Azure Blob Storage by a GitHub Action, with Azure AI Search indexing planned next. The author drove the setup from Copilot in VS Code Agent mode with GitHub and Azure MCP tools, but several Azure MCP tools were list or read only, so some steps fell back to the az CLI."
tier: community
language: en
tags:
  - knowledge management
  - ai grounding
  - azure infrastructure
  - github copilot
  - mcp tools
  - automation
  - semantic search
system: copilot
review:
  state: reviewed
  by: opus
  at: "2026-12-18T01:04:58.479Z"
  flags: []
generated:
  at: "2026-12-18T00:12:27.894Z"
  pipeline: 0.2.0
  prompts:
    extract-post: 1
  input_hash: 8257af9408bb55d99ea3c8feb3e11e9ce7caac474e2d73e8a6aaff459cb5dff0
evidence:
  - kind: blog
    url: https://jeremyvyska.com/2025/07/25/creating-and-maintaining-a-shared-knowledge-source/
    title: Creating and Maintaining a Shared Knowledge Source
    date: "2025-07-25"
    commit: null
    t: null
    quote: null
  - kind: blog
    url: https://jeremyvyska.com/2025/07/25/creating-and-maintaining-a-shared-knowledge-source/
    title: Creating and Maintaining a Shared Knowledge Source
    date: "2025-07-25"
    commit: null
    t: null
    quote: Having MCPs installed is like having had your Junior Dev take a class in a topic before they come work for you.
links:
  learn: []
  objects: []
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
post_id: https://jeremyvyska.com/2025/07/25/creating-and-maintaining-a-shared-knowledge-source/
source_id: jeremyvyska-com
source_name: Jeremy Vyska
url: https://jeremyvyska.com/2025/07/25/creating-and-maintaining-a-shared-knowledge-source/
published_at: "2025-07-25T10:00:00.000Z"
author: Jeremy Vyska
full_text: false
words: 3401
quotes:
  - text: Having MCPs installed is like having had your Junior Dev take a class in a topic before they come work for you.
    why_it_matters: Explains the practical value of MCPs for enhancing Copilot capabilities and automation potential
code_objects_mentioned: []
systems:
  - copilot
  - integration
  - platform
versions_mentioned: []
cautions:
  - kind: gotcha
    quote: the Azure Storage MCP tools only support listing storage.
    objects: []
    events: []
    versions: []
  - kind: warning
    quote: the current Azure Storage MCP tools don't support creating new storage accounts – they only allow listing existing accounts
    objects: []
    events: []
    versions: []
  - kind: gotcha
    quote: My "Subscription" didn't have "Resource Providers" configured. I'll have to dive into THAT mess another day
    objects: []
    events: []
    versions: []
preview:
  embeddable: true
  frame_url: null
  image: https://jeremyvyska.com/img/blog/2025-07-Tron-MCP.jpg
  image_alt: null
  image_w: null
  image_h: null
  site_name: null
  favicon: https://jeremyvyska.com/img/tab-icon.svg
  probed_at: "2026-12-18T01:00:46.677Z"
---

# Creating and Maintaining a Shared Knowledge Source

[Read the post](https://jeremyvyska.com/2025/07/25/creating-and-maintaining-a-shared-knowledge-source/) · Jeremy Vyska (Jeremy Vyska, MVP) · 2025-07-25 · 3401 words · tier community · reviewed (checked by Opus)

> Walkthrough of building one shared knowledge source for GitHub Copilot, Copilot Notebooks, Copilot Studio and Azure AI Foundry: a GitHub Knowledge repo (including Business Central topics) synced to Azure Blob Storage by a GitHub Action, with Azure AI Search indexing planned next. The author drove the setup from Copilot in VS Code Agent mode with GitHub and Azure MCP tools, but several Azure MCP tools were list or read only, so some steps fell back to the az CLI.

## Key points

- A GitHub repo with md, json, yaml and ipynb files plus frontmatter metadata serves as the single source of truth for all four tools.
- A GitHub Action, authenticated with a service principal secret, syncs changed files to Azure Blob Storage on push to main and does a full sync on a manual run.
- In July 2025 the Azure Storage MCP could only list accounts and the Search MCP was mostly read only; the storage account was created via the az CLI after registering the Microsoft.Storage resource provider.
- A custom instructions file makes Copilot do a pre-flight check of which parts of a request the available MCP tools support.
- Copilot Notebooks ground only on attached files and need regular re-ingestion; Azure AI Search setup and its connection to Copilot Studio and Foundry are still pending.

## Quotes

- "Having MCPs installed is like having had your Junior Dev take a class in a topic before they come work for you." (Explains the practical value of MCPs for enhancing Copilot capabilities and automation potential)

## Heads up

- gotcha: "the Azure Storage MCP tools only support listing storage."
- warning: "the current Azure Storage MCP tools don't support creating new storage accounts – they only allow listing existing accounts"
- gotcha: "My "Subscription" didn't have "Resource Providers" configured. I'll have to dive into THAT mess another day"

## Context

- Features: GitHub Copilot context, Copilot Notebooks grounding, Copilot Studio knowledge connection, Azure AI Foundry ingestion, Azure Blob Storage content repository, Azure AI Search indexing, GitHub Actions workflows, MCP Azure tools

Source: Jeremy Vyska, community blog. Summary, key points and quotes are derived (CONTENT-NOTICE.md); read the original for the full text.
