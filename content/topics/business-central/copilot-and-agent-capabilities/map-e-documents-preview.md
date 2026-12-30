---
id: topic/business-central/copilot-and-agent-capabilities/map-e-documents-preview
type: topic
title: Map E-Documents (preview)
summary: Map E-Documents (preview) covers the deprecated Copilot feature E-documents Matching Assistance, which matches incoming e-invoice lines to purchase order lines. It answers what the feature did, how matching works, and that the Payables Agent replaces it.
tier: official
language: en
system: copilot
review:
  state: reviewed
  by: opus
  at: "2026-10-07T05:22:20.721Z"
  flags: []
generated:
  at: "2026-12-30T09:04:08.828Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 9d23815b94a6987559e72db33bf42c11bf3df6ffb5e843c562d3de9ae19e713a
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/faqs-map-edocuments
    title: FAQ for mapping e-documents with purchase orders
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/map-edocuments-with-copilot
    title: Map e-documents to purchase order lines with Copilot
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/faqs-map-edocuments
    - https://learn.microsoft.com/dynamics365/business-central/map-edocuments-with-copilot
  objects: []
  features: []
  topics:
    - topic/business-central/copilot-and-agent-capabilities
  localizations: []
  videos:
    - video/CoQH7Z-leVE
    - video/D56EVy3JgHA
    - video/S5Xw-b8YF-c
    - video/z1H6nQCEIeY
  posts: []
  guidelines: []
  changes:
    - change/bcapps/12575
learn_toc_path:
  - Copilot and agent capabilities
  - Map E-Documents (preview)
toc_file: business-central/TOC.md
parent: topic/business-central/copilot-and-agent-capabilities
children: []
coverage:
  learn: 2
  code: 0
  video: 4
  blog: 0
  guideline: 0
bc_forms: []
member_hash: a2c0173841accde9f24a48310dde1fe9baf16fd7761a9151b557dfb48baba957
narrative: generated
---

# Map E-Documents (preview)

> Map E-Documents (preview) covers the deprecated Copilot feature E-documents Matching Assistance, which matches incoming e-invoice lines to purchase order lines. It answers what the feature did, how matching works, and that the Payables Agent replaces it.

Path: [Copilot and agent capabilities](../copilot-and-agent-capabilities.md) > Map E-Documents (preview) · tier official · system copilot · narrative reviewed (checked by Opus)

## Overview

This section describes E-documents Matching Assistance, a preview Copilot feature that links lines of incoming electronic invoices to purchase order lines. Copilot analyzes descriptions, units of measure, quantities, and amounts to propose matches. The section is marked deprecated in favor of the Payables Agent.

There are two pages. One is the how-to page on mapping e-documents to purchase order lines with Copilot, covering line mapping, automatic matching, price analysis, and quantity checking. The other is an FAQ about mapping e-documents with purchase orders. It explains how the AI-powered matching works and also mentions manual purchase order line matching.

Start with the how-to page to understand the workflow, then read the FAQ for the matching criteria. Both pages say the feature is deprecated, so look at the Payables Agent for new work on vendor invoice matching and purchase order updates.

## Key points

- E-documents Matching Assistance uses Copilot to match incoming e-invoice lines with purchase order lines.
- Matching looks at descriptions, units of measure, quantities, and amounts.
- The feature is in preview and is deprecated.
- The Payables Agent replaces it for automating vendor invoice matching and purchase order updates.
- Related capabilities named in the pages: Map E-Document Lines with Copilot and Match Purchase Order with Copilot.
- The how-to page covers automatic matching, price analysis, and quantity checking.
- The FAQ also mentions manual purchase order line matching alongside the AI-powered matching.

## Learn pages

- [FAQ for mapping e-documents with purchase orders](https://learn.microsoft.com/dynamics365/business-central/faqs-map-edocuments): This FAQ provides information about the AI technology used in Business Central, key considerations and details about how AI is used, how it was tested and evaluated, and any specific limitations.
- [Map e-documents to purchase order lines with Copilot](https://learn.microsoft.com/dynamics365/business-central/map-edocuments-with-copilot): Learn about how to use Copilot to map e-documents to purchase order lines.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#12575 [Backport 29.x] E-Documents supported type direction configuration](../../../changes/bcapps/12575.md) (code change): "E-Documents app backport adds direction configuration for service-supported document types"
- [E-invoice Matching with Copilot in Dynamics 365 Business Central (2024)](../../../videos/CoQH7Z-leVE.md) (video): "E-invoice Matching with Copilot; e-invoicing; invoice matching; copilot"
- [What's New: Enhanced Purchase Order Matching with Copilot (2025 release wave 1)](../../../videos/D56EVy3JgHA.md) (video): "purchase order matching; copilot; automatic matching; Copilot Matching with LLM"
- [What's New: APIs in E-Documents (2025 release wave 2)](../../../videos/S5Xw-b8YF-c.md) (video): "E-Documents APIs; E-Document Business Events; Create E-Document from External Sources"
- [Introducing: E-Invoice Matching with Copilot (2024 release wave 1)](../../../videos/z1H6nQCEIeY.md) (video): "E-Invoice Matching with Copilot automatic 80% text similarity matching price validation control"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
