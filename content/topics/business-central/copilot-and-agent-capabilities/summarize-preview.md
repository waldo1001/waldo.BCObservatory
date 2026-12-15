---
id: topic/business-central/copilot-and-agent-capabilities/summarize-preview
type: topic
title: Summarize (preview)
summary: "Copilot's summarize capability (preview) in Business Central: how it summarizes records such as customers, items and sales orders in the FactBox pane, and how the responsible AI FAQ describes it. It also includes a troubleshooting guide for Expense Agent issues."
tier: official
language: en
system: copilot
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-15T01:01:40.444Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 89b011f86835bbce3fb83ed5d773382a46edfa4b9ffc3e2111412c380804db73
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/faqs-summarize
    title: Responsible AI FAQ for summarize (preview)
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/summarize-with-copilot
    title: Summarize a record with Copilot
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-troubleshoot
    title: Troubleshoot Expense Agent Issues
    date: "2026-12-03"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/faqs-summarize
    - https://learn.microsoft.com/dynamics365/business-central/summarize-with-copilot
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-troubleshoot
  objects: []
  features: []
  topics:
    - topic/business-central/copilot-and-agent-capabilities
  localizations: []
  videos:
    - video/fgWFOMPJd6U
    - video/HjsOuhThGKk
    - video/q0TxpWfm9rc
  posts:
    - post/yzhums-com/67310
    - post/yzhums-com/71758
  guidelines: []
learn_toc_path:
  - Copilot and agent capabilities
  - Summarize (preview)
toc_file: business-central/TOC.md
parent: topic/business-central/copilot-and-agent-capabilities
children: []
coverage:
  learn: 3
  code: 0
  video: 3
  blog: 2
  guideline: 0
bc_forms: []
member_hash: 71c4bcef57d0ff9d96d575df3ae2829a8ba335040fd85c07951ccd6b0cd79108
narrative: generated
---

# Summarize (preview)

> Copilot's summarize capability (preview) in Business Central: how it summarizes records such as customers, items and sales orders in the FactBox pane, and how the responsible AI FAQ describes it. It also includes a troubleshooting guide for Expense Agent issues.

Path: [Copilot and agent capabilities](../copilot-and-agent-capabilities.md) > Summarize (preview) · tier official · system copilot · narrative **unreviewed** (model text not yet checked)

## Overview

Summarize lets Copilot turn a record into short bullet-point insights shown in a summary part of the FactBox pane. It draws on fields, FactBoxes and related pages, and only on data the user has permission to access. Records named in the pages include customers, items and sales orders.

The pages split into three. "Summarize a record with Copilot" is the practical starting point and covers using the summary. The Responsible AI FAQ explains how the feature behaves, including permissions, feedback and content filtering. A third page, "Troubleshoot Expense Agent Issues", is filed in this section but is about Expense Agent, not summarize.

Start with the how-to page to see the controls, then read the FAQ if you need to know how summaries are generated and what safeguards apply. Go to the troubleshooting page only for Expense Agent problems.

## Key points

- Copilot summarizes records like customers, items and sales orders into bullet-point insights in the FactBox pane.
- Summaries use data from fields, FactBoxes and related pages that the user has permission to access.
- Controls named on the how-to page: expand the summary, Show more, regenerate and copy.
- The FAQ describes the feature as preview and says it highlights key insights and urgent information.
- The FAQ covers hyperlinked references, user feedback on summaries and harmful content filtering.
- The Expense Agent troubleshooting page covers sign-in problems, receipt upload failures, policy violations, travel requests, per diem calculation and expense report posting.

## Learn pages

- [Responsible AI FAQ for summarize (preview)](https://learn.microsoft.com/dynamics365/business-central/faqs-summarize): Learn about the AI technology of summarize in Business Central, considerations, details about how AI is used, tested, evaluated, and limitations.
- [Summarize a record with Copilot](https://learn.microsoft.com/dynamics365/business-central/summarize-with-copilot): Learn how to use the Summarize feature with Copilot in Business Central to get an overview of your data and identify what needs your attention.
- [Troubleshoot Expense Agent Issues](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-troubleshoot): Find solutions for common issues in Expense Agent, including sign-in problems, receipt upload failures, and policy violations.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Business Central 2025 wave 2 (BC27): Hide Copilot summaries (Summary System Part Support)](../../../posts/yzhums-com/67310.md) (community post): "Summary system part that allows developers to hide or configure Copilot summary FactBoxes"
- [Business Central 2026 release wave 1 (BC28): Get item insights with advanced KPIs and Summary (new Item Statistics page)](../../../posts/yzhums-com/71758.md) (community post): "Enabling Summarize with Copilot automatically activates Copilot-powered item summaries"
- [Business Central Under the Hood 11: New Data-Driven Copilot Experiences – Summarize with Copilot](../../../videos/fgWFOMPJd6U.md) (video): "Summarize with Copilot; Multi-Prompt Pipeline for Summarization"
- [What's New: Summarize with Copilot (2025 release wave 1)](../../../videos/HjsOuhThGKk.md) (video): "Summarize with Copilot; Summary fact box; Interactive summary drill-down"
- [What's New: Enhancements to Copilot Summaries (2025 release wave 2)](../../../videos/q0TxpWfm9rc.md) (video): "Enhancements to Copilot Summaries copilot summaries; ai insights; multi-language support"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
