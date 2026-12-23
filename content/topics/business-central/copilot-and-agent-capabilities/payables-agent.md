---
id: topic/business-central/copilot-and-agent-capabilities/payables-agent
type: topic
title: Payables Agent
summary: Payables Agent in Business Central is an autonomous AI agent that processes vendor invoices and credit notes received by email. This section answers questions about what it does, how to set it up, how to manage known senders, and how to supervise its work.
tier: official
language: en
system: purchasing
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-23T01:03:45.974Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: eda280d9ead9712dfd7850a4076947345ddf646fdbbf6e64a0e4b756f4a7eaaf
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/payables-agent-known-senders
    title: Manage known senders for Payables Agent
    date: "2026-11-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/faqs-payables-agent
    title: Payables Agent Frequently Asked Questions
    date: "2026-12-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/payables-agent
    title: Payables Agent Overview in Business Central
    date: "2026-12-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/payables-agent-setup
    title: Set Up Payables Agent in Business Central
    date: "2026-12-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/supervise-agent-tasks
    title: Supervise Agent Activities in Business Central
    date: "2026-11-10"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/payables-agent-known-senders
    - https://learn.microsoft.com/dynamics365/business-central/faqs-payables-agent
    - https://learn.microsoft.com/dynamics365/business-central/payables-agent
    - https://learn.microsoft.com/dynamics365/business-central/payables-agent-setup
    - https://learn.microsoft.com/dynamics365/business-central/supervise-agent-tasks
  objects:
    - object/page/3304
    - object/page/3313
    - object/page/4400
    - object/page/4410
  features: []
  topics:
    - topic/business-central/copilot-and-agent-capabilities
  localizations: []
  videos:
    - video/_JkZCp64jNw
    - video/H5EuObmeF4o
    - video/OvI9jaA1mJY
    - video/uh5S1i7uDlo
    - video/Xc3ISQ7NAaQ
    - video/xJ8gYzvWnTI
    - video/YsmwHqxL1Zc
  posts:
    - post/demiliani-com/12076
    - post/thinkaboutit-be/7496
    - post/yzhums-com/65721
    - post/yzhums-com/68482
    - post/yzhums-com/68484
    - post/yzhums-com/69256
    - post/yzhums-com/72842
    - post/yzhums-com/75245
  guidelines: []
  changes:
    - change/bcapps/13361
    - change/bcapps/14329
    - change/bcapps/14442
    - change/bcapps/9572
learn_toc_path:
  - Copilot and agent capabilities
  - Payables Agent
toc_file: business-central/TOC.md
parent: topic/business-central/copilot-and-agent-capabilities
children: []
coverage:
  learn: 5
  code: 4
  video: 7
  blog: 8
  guideline: 0
bc_forms:
  - 3304
  - 3313
  - 4400
  - 4410
member_hash: 4e14747dfd5a613cf22c53b5f3ab992b613c235ba02063a48a6896c417002439
narrative: generated
---

# Payables Agent

> Payables Agent in Business Central is an autonomous AI agent that processes vendor invoices and credit notes received by email. This section answers questions about what it does, how to set it up, how to manage known senders, and how to supervise its work.

Path: [Copilot and agent capabilities](../copilot-and-agent-capabilities.md) > Payables Agent · tier official · system purchasing · narrative **unreviewed** (model text not yet checked)

## Overview

The Payables Agent monitors a mailbox for vendor invoices and credit notes in PDF form. It extracts the data, recognizes the document type, identifies the vendor (or creates one), matches purchase order lines, and suggests accounts. It then creates draft purchase documents for a supervisor to review before finalization.

Start with the overview page to understand the workflow, and read the FAQ for common questions. The setup page covers activation, trial mode, mailbox monitoring, email review policies, credit consumption and user permissions. After setup, the known senders page explains how to control which vendors' emails are processed automatically, reviewed or rejected.

Day-to-day use is covered by the supervision page. It describes how to review and approve the agent's work through the Tasks pane or directly on document pages. The same page also applies to other agents, such as the Sales Order Agent.

## Key points

- The agent monitors mailboxes for PDF vendor invoices and credit notes, extracts data and recognizes the document type.
- It identifies vendors, can create vendors, matches purchase order lines, uses historical matching from prior invoices, and gives AI-assisted account suggestions.
- It produces draft purchase documents that a supervisor reviews before finalization.
- Setup covers activation, trial mode, mailbox monitoring, email review policies, credit consumption management and user access permissions.
- The known senders list lets you approve trusted vendors automatically, request review for others, or reject unwanted senders.
- Senders can be added manually and given a per-sender policy.
- Supervision happens in the Tasks pane or on document pages, with a data review bar, field suggestions with confidence indicators, agent instruction guidance, permission requests and task timeline filtering.

## Learn pages

- [Manage known senders for Payables Agent](https://learn.microsoft.com/dynamics365/business-central/payables-agent-known-senders): Manage per-sender email review policies for the Payables Agent to automatically approve or reject emails from trusted or unwanted vendors.
- [Payables Agent Frequently Asked Questions](https://learn.microsoft.com/dynamics365/business-central/faqs-payables-agent): Learn how Payables Agent creates purchase invoices and credit memos in Business Central, including review controls, limitations, and responsible use.
- [Payables Agent Overview in Business Central](https://learn.microsoft.com/dynamics365/business-central/payables-agent): Payables Agent automates vendor invoice and credit note processing in Business Central. Review purchase drafts and prepare invoices and credit memos for posting.
- [Set Up Payables Agent in Business Central](https://learn.microsoft.com/dynamics365/business-central/payables-agent-setup): Set up Payables Agent to process vendor invoices and credit notes in Business Central. Activate the agent, configure email monitoring, and manage user access.
  - In the observatory: [Page 26 "Vendor Card"](../../../objects/page/26.md), [Page 460 "Purchases & Payables Setup"](../../../objects/page/460.md)
- [Supervise Agent Activities in Business Central](https://learn.microsoft.com/dynamics365/business-central/supervise-agent-tasks): Review agent-generated documents, approve AI suggestions, give instructions to agents, and manage tasks in Business Central.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#13361 Foundation for Payables Agent V2.0](../../../changes/bcapps/13361.md) (code change): "Lays the foundation for Payables Agent v2.0, a rewrite in which the agent"
- [#14329 Optimizing check for PA eligibility](../../../changes/bcapps/14329.md) (code change): "The Payables Agent eligibility check now uses a more efficient query strategy"
- [#14442 Offer the Payables Agent again in a company recreated with the same name](../../../changes/bcapps/14442.md) (code change): "The Payables Agent is now offered again in the plus menu when a company is recreated"
- [#9572 Obsolete E-Document Purchase Order Matching Copilot](../../../changes/bcapps/9572.md) (code change): "Obsolete E-Document Purchase Order Matching Copilot. The five E-Document Purchase Order Matching Copilot objects are marked obsolete"
- [Dynamics 365 Business Central: introducing the Payables Agent.](../../../posts/demiliani-com/12076.md) (community post): "Payables Agent automates AP workflows by retrieving vendor invoices from email"
- [Quick Tip: Business Central Update 27.3 – What’s New](../../../posts/thinkaboutit-be/7496.md) (community post): "Payables Agent now matches purchase invoices to orders intelligently"
- [Business Central 2025 wave 1 (BC26.3): Automate payables processes with the Payables Agent](../../../posts/yzhums-com/65721.md) (community post): "The Payables Agent in Business Central 2025 wave 1 automates"
- [Dynamics 365 Business Central: How to hide the Sales Order Agent and Payables Agent icons in the upper right corner](../../../posts/yzhums-com/68482.md) (community post): "Payables Agent processes vendor invoices end-to-end to reduce accounting bottlenecks"
- [Dynamics 365 Business Central: Regarding the cost of the Copilot/Agent features (Manage consumption-based billing for agent capabilities)](../../../posts/yzhums-com/68484.md) (community post): "Payables Agent are billed by consumption in Copilot Credits"
- [Dynamics 365 Business Central: Black Friday 1K AI Power-Up campaign (Free copilot credits)](../../../posts/yzhums-com/69256.md) (community post): "Payables Agent invoice processing costs 50 credits per invoice"
- [Business Central 2026 release wave 1 (BC28.1): Create new Purchase Invoice from PDF (Out-of-the-Box)](../../../posts/yzhums-com/72842.md) (community post): "Purchase invoices can now be created manually from PDF files via a new 'New from PDF' button"
- [Business Central 2026 release wave 1 (BC28.4): Speed up processing with Known Senders in Payables Agent](../../../posts/yzhums-com/75245.md) (community post): "Known Senders in the Payables Agent, allowing administrators to define trusted email senders"
- [Business Central Launch Event 2025 Release Wave 1 - Recording of Live Opening](../../../videos/_JkZCp64jNw.md) (video): "Payables Agent; E-Document Connector; Purchase Document Draft"
- [Everything Coming to Business Central 2025 Wave 2 (You Need to Know This)](../../../videos/H5EuObmeF4o.md) (video): "Payables agent contextual invoice drafts; Payables agent confidence level prioritization"
- [What's New: Payables Agent (2026 release wave 1)](../../../videos/OvI9jaA1mJY.md) (video): "One-to-one invoice and purchase order line matching; Payables Agent free trial and credit-based pricing"
- [Transform Vendor Invoice Processing With the Payables Agent in Dynamics 365 Business Central (2025)](../../../videos/uh5S1i7uDlo.md) (video): "payables agent; vendor invoice processing; ai automation"
- [What's New: Payables Agent Update (2025 release wave 2)](../../../videos/Xc3ISQ7NAaQ.md) (video): "AI-powered invoice processing; Email-based invoice ingestion; Draft invoice review"
- [What's New: Business Central User Experience and Productivity (2026 release wave 1)](../../../videos/xJ8gYzvWnTI.md) (video): "Payables agent; agent tasks management; feedback experience"
- [Introducing: Payables Agent (2025 release wave 1)](../../../videos/YsmwHqxL1Zc.md) (video): "Payables Agent; E-document connector for Microsoft 365; Intelligent accounting"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 3304 "Payables Agent Setup"](../../../objects/page/3304.md) · captioned "Configure Payables Agent" · on [Table 3303 "Payables Agent Setup"](../../../objects/table/3303.md)
- [Page 3313 "PA Known Senders"](../../../objects/page/3313.md) · captioned "Payables Agent Known Senders" · on [Table 3308 "PA Known Sender"](../../../objects/table/3308.md)
- [Page 4400 "SOA Setup"](../../../objects/page/4400.md) · captioned "Configure Sales Order Agent" · on [Table 4325 "SOA Setup"](../../../objects/table/4325.md)
- [Page 4410 "SOA Multi Items Availability"](../../../objects/page/4410.md) · captioned "Item Availability" · on [Table 27 "Item"](../../../objects/table/27.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
