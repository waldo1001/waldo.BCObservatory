---
id: post/jeremyvyska-com/https-jeremyvyska-com-2026-02-10-building-at-scale-long-running-ai-agents-for-real-development--5216a7f1e1
type: post
title: "Building at Scale: Long-Running AI Agents for Real Development"
summary: Describes how the author used Claude Code in long-running agentic mode to build a 38-app Business Central ecosystem (19 production apps plus 19 test app shells, over 700 AL files) with a Building, Reviewing, Improving workflow. It covers choosing models by task type, JSON progress tracking, PowerShell dependency scripts, pattern-based review across nine categories, and model gravity. The first building pass took about two hours.
tier: community
language: en
tags:
  - ai agents
  - al development
  - code generation
  - quality assurance
  - orchestration
  - agentic workflows
  - long-running tasks
system: development
review:
  state: reviewed
  by: opus
  at: "2026-12-17T01:04:27.736Z"
  flags: []
generated:
  at: "2026-12-17T00:11:31.754Z"
  pipeline: 0.2.0
  prompts:
    extract-post: 1
  input_hash: 0a23878410390158f96da8b4bd585382a0e2f4fb69682437b4049d2897273d8f
evidence:
  - kind: blog
    url: https://jeremyvyska.com/2026/02/10/building-at-scale-long-running-ai-agents-for-real-development/
    title: "Building at Scale: Long-Running AI Agents for Real Development"
    date: "2026-02-10"
    commit: null
    t: null
    quote: null
  - kind: blog
    url: https://jeremyvyska.com/2026/02/10/building-at-scale-long-running-ai-agents-for-real-development/
    title: "Building at Scale: Long-Running AI Agents for Real Development"
    date: "2026-02-10"
    commit: null
    t: null
    quote: Use richer thinking models (Opus) for planning and instruction creation, use faster models (Sonnet, Haiku) for mechanical implementation.
links:
  learn: []
  objects: []
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
post_id: https://jeremyvyska.com/2026/02/10/building-at-scale-long-running-ai-agents-for-real-development/
source_id: jeremyvyska-com
source_name: Jeremy Vyska
url: https://jeremyvyska.com/2026/02/10/building-at-scale-long-running-ai-agents-for-real-development/
published_at: "2026-02-10T05:36:12.000Z"
author: Jeremy Vyska
full_text: false
words: 2017
quotes:
  - text: Use richer thinking models (Opus) for planning and instruction creation, use faster models (Sonnet, Haiku) for mechanical implementation.
    why_it_matters: Demonstrates cost-effective and time-efficient AI orchestration by matching model capability to task complexity.
code_objects_mentioned: []
systems:
  - development
  - copilot
versions_mentioned: []
preview:
  embeddable: true
  frame_url: null
  image: https://jeremyvyska.com/img/blog/2026-02-glenn-carstens-peters-RLw-UC03Gwc-unsplash.jpg
  image_alt: null
  image_w: null
  image_h: null
  site_name: null
  favicon: https://jeremyvyska.com/img/tab-icon.svg
  probed_at: "2026-12-17T01:00:29.272Z"
---

# Building at Scale: Long-Running AI Agents for Real Development

[Read the post](https://jeremyvyska.com/2026/02/10/building-at-scale-long-running-ai-agents-for-real-development/) · Jeremy Vyska (Jeremy Vyska, MVP) · 2026-02-10 · 2017 words · tier community · reviewed (checked by Opus)

> Describes how the author used Claude Code in long-running agentic mode to build a 38-app Business Central ecosystem (19 production apps plus 19 test app shells, over 700 AL files) with a Building, Reviewing, Improving workflow. It covers choosing models by task type, JSON progress tracking, PowerShell dependency scripts, pattern-based review across nine categories, and model gravity. The first building pass took about two hours.

## Key points

- Strategic model selection uses richer thinking models (Opus 4.5/4.6) for planning and instruction creation, faster models (Sonnet/Haiku) for mechanical implementation, enabling cost-effective parallel execution
- Three-phase workflow: Building generates implementation from detailed specifications, Reviewing detects patterns across 9 quality dimensions (naming, data model, logic, performance, security, error handling, extensibility, UX, sustainability), Improving applies fixes systematically
- Machine-readable progress tracking with JSON and dependency-aware task identification via PowerShell prevents model drift and wasted effort on blocked tasks
- Pattern-based detection using grep searches scales better than line-by-line review and enables parallelizable, token-efficient quality assessment across 700+ files
- Model gravity effect means even explicit instructions can be overridden by underlying model behaviors, requiring validation layers and multiple correction passes

## Quotes

- "Use richer thinking models (Opus) for planning and instruction creation, use faster models (Sonnet, Haiku) for mechanical implementation." (Demonstrates cost-effective and time-efficient AI orchestration by matching model capability to task complexity.)

## Context

- Features: Long-running agentic orchestration, Strategic model selection for tasks, Machine-readable progress tracking, Dependency-aware task management, Pattern-based quality review, Parallel task execution, Category-based improvements, Instruction-driven development

Source: Jeremy Vyska, community blog. Summary, key points and quotes are derived (CONTENT-NOTICE.md); read the original for the full text.
