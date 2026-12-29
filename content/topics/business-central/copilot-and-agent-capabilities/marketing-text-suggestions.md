---
id: topic/business-central/copilot-and-agent-capabilities/marketing-text-suggestions
type: topic
title: Marketing text suggestions
summary: Marketing text suggestions in Business Central use Copilot to draft product descriptions for items from item attributes, category and writing preferences. The section answers how to create marketing text, which tone, format and emphasis options exist, and how the feature works with Azure OpenAI Service and Shopify.
tier: official
language: en
system: copilot
review:
  state: reviewed
  by: opus
  at: "2026-10-07T02:27:47.235Z"
  flags: []
generated:
  at: "2026-12-29T01:10:26.683Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 3a04071c3eab464f0bc9d16214775e5baac906e6f0c9112bd39c24307e9b4d09
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/item-marketing-text
    title: Add marketing text to items
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/faqs-marketing-text
    title: FAQ for marketing text suggestions
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ai-overview
    title: Marketing text suggestions with Copilot overview
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/item-marketing-text
    - https://learn.microsoft.com/dynamics365/business-central/faqs-marketing-text
    - https://learn.microsoft.com/dynamics365/business-central/ai-overview
  objects:
    - object/page/5839
  features: []
  topics:
    - topic/business-central/copilot-and-agent-capabilities
  localizations: []
  videos:
    - video/ayXdXFyFEjY
    - video/KpQS7c6YGRo
  posts:
    - post/yzhums-com/72069
  guidelines: []
  changes:
    - change/bcapps/15268
learn_toc_path:
  - Copilot and agent capabilities
  - Marketing text suggestions
toc_file: business-central/TOC.md
parent: topic/business-central/copilot-and-agent-capabilities
children: []
coverage:
  learn: 3
  code: 1
  video: 2
  blog: 1
  guideline: 0
bc_forms:
  - 5839
member_hash: 8cfbb070218e9e204ddd67f4fa63101683c44d08065c70623b7e92b0dcb59620
narrative: generated
---

# Marketing text suggestions

> Marketing text suggestions in Business Central use Copilot to draft product descriptions for items from item attributes, category and writing preferences. The section answers how to create marketing text, which tone, format and emphasis options exist, and how the feature works with Azure OpenAI Service and Shopify.

Path: [Copilot and agent capabilities](../copilot-and-agent-capabilities.md) > Marketing text suggestions · tier official · system copilot · narrative reviewed (checked by Opus)

## Overview

Marketing text suggestions is a Copilot capability that generates AI-written product copy for items. It is available on item cards and uses Azure OpenAI Service. The generated text can be published to Shopify stores. The aim stated in the FAQ is faster time-to-market and more consistent marketing material across product lines.

The section has three pages and no subtopics. Start with the overview page to see what the feature does, where the Draft with Copilot action appears, and the version noted (23.1). Then use "Add marketing text to items" for the steps to create text with Copilot or manually, including tone, format, length and emphasis choices. The FAQ page covers how the feature uses item attributes and item categories, and what the preferences mean.

## Key points

- Copilot drafts marketing text for items from item attributes, item category and the writer's preferences.
- The Draft with Copilot action is available on item cards.
- Text can also be written manually from scratch instead of using Copilot.
- Customization options: tone of voice, text format and length, and emphasis (such as quality).
- The feature uses Azure OpenAI Service.
- Marketing text can be published to Shopify stores.
- The overview page references version 23.1.
- The FAQ explains the purpose: faster time-to-market, more creativity and consistent product line material.

## Learn pages

- [Add marketing text to items](https://learn.microsoft.com/dynamics365/business-central/item-marketing-text): Write marketing text for items in Business Central.
- [FAQ for marketing text suggestions](https://learn.microsoft.com/dynamics365/business-central/faqs-marketing-text): This FAQ provides information about the AI technology used in marketing text suggestions in Business Central, along with key considerations and details about how AI is used, how it was tested and evaluated, and any specific limitations.
- [Marketing text suggestions with Copilot overview](https://learn.microsoft.com/dynamics365/business-central/ai-overview): Get an overview of the AI content-generating capabilities in Business Central.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#15268 SOA + SLS + Marketing Text model migration to GPT-6](../../../changes/bcapps/15268.md) (code change): "Sales Order Agent, Sales Lines Suggestions, and Entity Text features migrate"
- [Dynamics 365 Business Central: How to add Marketing Text Factbox to Item List page](../../../posts/yzhums-com/72069.md) (community post): "AI-generated marketing text suggestions are available through Copilot"
- [Drive Sales with AI-Generated Product Descriptions in Business Central (2024 release wave 1)](../../../videos/ayXdXFyFEjY.md) (video): "AI-generated content; image analysis; product attributes; tone of voice"
- [What's New: Marketing Text Suggestions (2023 release wave 2)](../../../videos/KpQS7c6YGRo.md) (video): "Marketing Text Suggestions; Copilot; ai-powered features; product descriptions"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 5839 "Modify Marketing Text"](../../../objects/page/5839.md) · captioned "Edit Marketing Text"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
