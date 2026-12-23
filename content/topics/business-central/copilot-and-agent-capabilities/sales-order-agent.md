---
id: topic/business-central/copilot-and-agent-capabilities/sales-order-agent
type: topic
title: Sales Order Agent
summary: Sales Order Agent is an AI agent in Business Central that turns customer emails into sales quotes and orders. This section answers questions about what the agent does, how to set it up, how to run and review its work, and common questions about its behavior.
tier: official
language: en
system: sales
review:
  state: reviewed
  by: opus
  at: "2026-10-24T00:56:29.120Z"
  flags: []
generated:
  at: "2026-12-23T01:03:45.974Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: f58bee08279fe3e75631dd796b1b6f88b28c2d4d123adc88c6375f48563c70ad
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/faqs-sales-order-taker-agent
    title: FAQ for Sales Order Agent
    date: "2026-10-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/sales-order-agent-process
    title: Process sales quotes and orders with Sales Order Agent
    date: "2026-11-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/sales-order-agent
    title: Sales Order Agent overview
    date: "2026-11-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/sales-order-agent-setup
    title: Set up Sales Order Agent
    date: "2026-11-16"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/faqs-sales-order-taker-agent
    - https://learn.microsoft.com/dynamics365/business-central/sales-order-agent-process
    - https://learn.microsoft.com/dynamics365/business-central/sales-order-agent
    - https://learn.microsoft.com/dynamics365/business-central/sales-order-agent-setup
  objects:
    - object/page/4400
    - object/page/4410
  features: []
  topics:
    - topic/business-central/copilot-and-agent-capabilities
  localizations: []
  videos:
    - video/_JkZCp64jNw
    - video/1ht5nxubZ9c
    - video/2ujWYYecA2c
    - video/4nFViDASGhg
    - video/7QJeTXzZaEk
    - video/I7i25zBfyEQ
    - video/j6gadQyB4gM
    - video/kwGEoxN46hk
    - video/Qmd6_5vYKDg
    - video/UIL8ej7mSKQ
    - video/Vq9Nk6_uxmQ
    - video/XhO4oFmoh1M
  posts:
    - post/demiliani-com/11739
    - post/wingate365-com/https-blog-wingate365-com-2025-05-lets-setup-sales-order-agent-in-html--40ff1930aa
    - post/wingate365-com/https-blog-wingate365-com-2025-12-ask-ai-about-dynamics-licensing-html--28d5fb7f97
    - post/yzhums-com/68482
    - post/yzhums-com/68484
    - post/yzhums-com/69256
  guidelines: []
  changes:
    - change/bcapps/10005
    - change/bcapps/10631
    - change/bcapps/13256
    - change/bcapps/13431
learn_toc_path:
  - Copilot and agent capabilities
  - Sales Order Agent
toc_file: business-central/TOC.md
parent: topic/business-central/copilot-and-agent-capabilities
children: []
coverage:
  learn: 4
  code: 2
  video: 12
  blog: 6
  guideline: 0
bc_forms:
  - 4400
  - 4410
member_hash: 354c50c5de326213df353f995d94321405bc0bc35a97d695b331ce76bdc35896
narrative: generated
---

# Sales Order Agent

> Sales Order Agent is an AI agent in Business Central that turns customer emails into sales quotes and orders. This section answers questions about what the agent does, how to set it up, how to run and review its work, and common questions about its behavior.

Path: [Copilot and agent capabilities](../copilot-and-agent-capabilities.md) > Sales Order Agent · tier official · system sales · narrative reviewed (checked by Opus)

## Overview

Sales Order Agent monitors email for customer requests, identifies the customer and contact, finds items and variants, checks inventory and availability, and creates sales quotes or orders. It can hold multi-turn email conversations when it needs more information, and it can calculate delivery dates using capable-to-promise.

The section has four pages. The overview explains the capabilities. The setup page covers enabling the agent, configuring email monitoring, setting processing rules, managing user access, and handling permissions. The processing page describes how the agent handles customer email inquiries: it verifies customers, checks item availability, creates sales quotes, and prepares email responses. Users still need to step in for reviews and confirmations. That page also covers the task timeline and Review mode. The FAQ covers the email dispatcher, customer identification, notifications, and approval workflows.

Start with the overview to understand the scope, then follow the setup page to enable the agent. Use the processing page for daily work and the FAQ for specific behavior questions.

## Key points

- The agent analyzes customer emails, locates the customer and contact, and checks item availability.
- It creates sales quotes and can convert them to sales orders, with a customer confirmation workflow.
- It supports item search with variant matching and capable-to-promise delivery date calculation.
- It can hold multi-turn email conversations when information is missing.
- Setup covers enabling the agent, email monitoring, processing rules, user access, and permissions.
- Users must still step in for reviews and confirmations. The processing page also covers the task timeline and Review mode.
- The FAQ covers the email dispatcher, customer identification by email, user notifications, and approval workflows.

## Learn pages

- [FAQ for Sales Order Agent](https://learn.microsoft.com/dynamics365/business-central/faqs-sales-order-taker-agent): This FAQ provides information about the AI technology used by Sales Order Agent in Business Central. It provides key considerations and details about how AI is used, how it was tested and evaluated, and any specific limitations.
- [Process sales quotes and orders with Sales Order Agent](https://learn.microsoft.com/dynamics365/business-central/sales-order-agent-process): Learn how to use the Sales Order Agent to process sales quotes and orders from customer email requests.
- [Sales Order Agent overview](https://learn.microsoft.com/dynamics365/business-central/sales-order-agent): Learn about the sales order Copilot agent in Business Central.
- [Set up Sales Order Agent](https://learn.microsoft.com/dynamics365/business-central/sales-order-agent-setup): Set up Sales Order Agent in Business Central to process sales orders from customer emails. Learn how to activate and configure the agent.
  - In the observatory: [Page 2500 "Extension Management"](../../../objects/page/2500.md), [Page 4317 "Agent User Settings"](../../../objects/page/4317.md), [Page 5097 "Create Task"](../../../objects/page/5097.md), [Page 5099 "Tasks"](../../../objects/page/5099.md), [Page 9883 "Permissions Overview"](../../../objects/page/9883.md)

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10005 Improve error messages when there are no quantities to reverse in shipped/received lines in Sales/Purchase/Transfer](../../../changes/bcapps/10005.md) (code change): "Error messages when reversing shipped or received lines now distinguish"
- [#10631 Integration/main to releases 29.x 31a860b5](../../../changes/bcapps/10631.md) (code change): "Sales Order Agent, Shopify, Sustainability, Withholding Tax and Excel Reports apps are modified"
- [#13256 [SOA] Expose Email 2 on Contact Card](../../../changes/bcapps/13256.md) (code change): "Sales Order Agent app now exposes an Email 2 field on the Contact Card"
- [#13431 Extend sales document edit permissions with subscrition billing edit](../../../changes/bcapps/13431.md) (code change): "Sales Order Agent to add items with subscription billing to sales documents"
- [Dynamics 365 Business Central agent capabilities: how much does they cost me?](../../../posts/demiliani-com/11739.md) (community post): "Sales Order Agent in Business Central 2025 Wave 1 automates email-based sales quote processing"
- [Letâ€™s setup the Sales Order Agent in Business Central - Experts Live UK User Group](../../../posts/wingate365-com/https-blog-wingate365-com-2025-05-lets-setup-sales-order-agent-in-html--40ff1930aa.md) (community post): "Sales Order Agent; copilot; automation; setup; sales orders"
- [Ask AI about Dynamics Licensing](../../../posts/wingate365-com/https-blog-wingate365-com-2025-12-ask-ai-about-dynamics-licensing-html--28d5fb7f97.md) (community post): "Sales Order Agent reads customer emails to capture orders, asks follow-up questions"
- [Dynamics 365 Business Central: How to hide the Sales Order Agent and Payables Agent icons in the upper right corner](../../../posts/yzhums-com/68482.md) (community post): "Sales Order Agent automates sales order capturing in Business Central"
- [Dynamics 365 Business Central: Regarding the cost of the Copilot/Agent features (Manage consumption-based billing for agent capabilities)](../../../posts/yzhums-com/68484.md) (community post): "Sales Order Agent and Payables Agent use consumption-based billing measured in Copilot Credits"
- [Dynamics 365 Business Central: Black Friday 1K AI Power-Up campaign (Free copilot credits)](../../../posts/yzhums-com/69256.md) (community post): "Sales Order Agent and Payables Agent consume credits per action"
- [Business Central Launch Event 2025 Release Wave 1 - Recording of Live Opening](../../../videos/_JkZCp64jNw.md) (video): "Sales Order Agent; Sales Order Agent Item Availability"
- [Sales Order Agent - Working with a Personal or Shared Folder (2026)](../../../videos/1ht5nxubZ9c.md) (video): "Sales Order Agent; Outlook folder configuration; email account setup"
- [Getting Started With Agents: Set Up Sales Order Agent - New 'Try it out' experience (2026)](../../../videos/2ujWYYecA2c.md) (video): "Sales Order Agent; Try It Out Experience; Email Attachment Detection"
- [What's New: Sales Order Agent Enhancements (2025 release wave 2)](../../../videos/4nFViDASGhg.md) (video): "Sales Order Agent Enhancements email processing attachment analysis"
- [Getting Started With Agents: Test Drive the Sales Order Agent (2025)](../../../videos/7QJeTXzZaEk.md) (video): "Sales Order Agent email integration shared mailbox ai agent"
- [Sales Order Agent for Dynamics 365 Business Central (2025)](../../../videos/I7i25zBfyEQ.md) (video): "Sales Order Agent; autonomous agents; email integration; quote creation; approval workflow"
- [What's Cooking in Business Central: Custom Email Signatures in the Sales Order Agent](../../../videos/j6gadQyB4gM.md) (video): "Custom Email Signatures in Sales Order Agent; Signature Content Validation"
- [Getting Started With Agents: Run Multiple Sales Order Agents in Parallel (2026 release wave 1)](../../../videos/kwGEoxN46hk.md) (video): "Multiple Sales Order Agents in Parallel; Dedicated Folder Configuration for Agents"
- [Less Searching More Selling with Sales Order Agent (2025)](../../../videos/Qmd6_5vYKDg.md) (video): "Sales Order Agent natural language processing item search email processing"
- [Dynamics 365 Business Central 2025 Release Wave 2](../../../videos/UIL8ej7mSKQ.md) (video): "Sales order agent automatic email processing"
- [Business Central Under the Hood episode 14: Building Agents in Business Central](../../../videos/Vq9Nk6_uxmQ.md) (video): "Sales Order Agent; Payables Agent; Agent Instructions; Agent Profiles"
- [Introducing: Sales Order Agent (2025 release wave 1)](../../../videos/XhO4oFmoh1M.md) (video): "Sales Order Agent email automation quote processing item search"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 4400 "SOA Setup"](../../../objects/page/4400.md) · captioned "Configure Sales Order Agent" · on [Table 4325 "SOA Setup"](../../../objects/table/4325.md)
- [Page 4410 "SOA Multi Items Availability"](../../../objects/page/4410.md) · captioned "Item Availability" · on [Table 27 "Item"](../../../objects/table/27.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
