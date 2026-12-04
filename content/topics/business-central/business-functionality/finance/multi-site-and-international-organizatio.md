---
id: topic/business-central/business-functionality/finance/multi-site-and-international-organizatio
type: topic
title: Multi-site and international organizations
summary: "Multi-site and international organizations in Business Central: how a hub-and-spoke company structure is supported through financial consolidation and intercompany transactions. It answers questions about combining subsidiary ledger data and handling transactions between legal entities."
tier: official
language: en
system: finance
review:
  state: reviewed
  by: opus
  at: "2026-10-24T00:55:27.163Z"
  flags: []
generated:
  at: "2026-12-04T01:08:31.569Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 0f4d617cfd60c601c8162f7a986737a9bd0523994c72f529bc1ad6beb5d23c17
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/intercompany-allocate-costs
    title: Allocate Costs to Intercompany Partners| Microsoft Docs
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/finance-multi-site-organizations
    title: Business Central for multi-site and international organizations
    date: "2026-01-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/finance-consolidated-company-reporting
    title: Consolidate data from multiple companies
    date: "2026-04-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/intercompany-manage
    title: Manage intercompany transactions
    date: "2026-06-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/intercompany-how-manage-intercompany-inbox
    title: Manage the Intercompany Inbox and Outbox
    date: "2025-07-21"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/intercompany-how-work-documents-journals
    title: Post intercompany documents and journals
    date: "2024-09-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/finance-consolidated-company-reporting-setup
    title: Set up company consolidation
    date: "2025-04-25"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/intercompany-how-setup
    title: Set up intercompany transaction posting
    date: "2026-04-07"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/finance-multi-site-organizations
  objects:
    - object/page/240
    - object/page/600
    - object/page/601
    - object/page/602
    - object/page/603
    - object/page/605
    - object/page/606
    - object/page/607
    - object/page/608
    - object/page/609
    - object/page/610
    - object/page/611
    - object/page/612
    - object/page/613
    - object/page/614
    - object/page/615
    - object/page/616
    - object/page/617
    - object/page/618
    - object/page/619
    - object/page/620
    - object/page/621
    - object/page/636
    - object/page/637
    - object/page/638
    - object/page/639
    - object/page/640
    - object/page/641
    - object/page/642
    - object/page/643
    - object/page/644
    - object/page/645
    - object/page/646
    - object/page/647
    - object/page/648
    - object/page/649
    - object/page/650
    - object/page/651
    - object/page/652
    - object/page/653
    - object/page/1827
    - object/report/16
    - object/report/17
    - object/report/18
    - object/report/512
    - object/report/4410
  features: []
  topics:
    - topic/business-central/business-functionality/finance
    - topic/business-central/business-functionality/finance/multi-site-and-international-organizatio/consolidate-financial-data-from-multiple
    - topic/business-central/business-functionality/finance/multi-site-and-international-organizatio/manage-intercompany-transactions
  localizations: []
  videos: []
  posts: []
  guidelines: []
  changes:
    - change/bcapps/14774
learn_toc_path:
  - Business functionality
  - Finance
  - Multi-site and international organizations
toc_file: business-central/TOC.md
parent: topic/business-central/business-functionality/finance
children:
  - topic/business-central/business-functionality/finance/multi-site-and-international-organizatio/consolidate-financial-data-from-multiple
  - topic/business-central/business-functionality/finance/multi-site-and-international-organizatio/manage-intercompany-transactions
coverage:
  learn: 8
  code: 46
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 16
  - 17
  - 18
  - 240
  - 512
  - 600
  - 601
  - 602
  - 603
  - 605
  - 606
  - 607
  - 608
  - 609
  - 610
  - 611
  - 612
  - 613
  - 614
  - 615
  - 616
  - 617
  - 618
  - 619
  - 620
  - 621
  - 636
  - 637
  - 638
  - 639
  - 640
  - 641
  - 642
  - 643
  - 644
  - 645
  - 646
  - 647
  - 648
  - 649
  - 650
  - 651
  - 652
  - 653
  - 1826
  - 1827
  - 4410
member_hash: 81fc2f1ccbadbefd64a789a46c42cad0f779ea9d55e56a3935d4643f450f4c02
narrative: generated
---

# Multi-site and international organizations

> Multi-site and international organizations in Business Central: how a hub-and-spoke company structure is supported through financial consolidation and intercompany transactions. It answers questions about combining subsidiary ledger data and handling transactions between legal entities.

Path: [Business functionality](../../business-functionality.md) > [Finance](../finance.md) > Multi-site and international organizations · tier official · system finance · narrative reviewed (checked by Opus)

## Overview

This section describes how Business Central supports organizations that operate from several sites, legal entities, or countries. The landing page presents the hub-and-spoke business model and lists the related capabilities: financial consolidation, intercompany transactions, multi-currency, multi-language, a company hub, data exchange, and analytics.

Two subtopics cover the finance detail. The consolidation pages explain how to combine general ledger data from subsidiaries or business units into a consolidated company, including cases with different charts of accounts, currencies, fiscal years, or environments, and how to set it up in simple or advanced mode. The intercompany pages explain how to set up partners, post documents and journals between companies, work with the intercompany inbox and outbox, and allocate purchase costs.

Start with the landing page for the overall model. Then use the consolidation pages for reporting across companies, or the intercompany pages for day-to-day transactions between legal entities.

## Key points

- Supports a hub-and-spoke model for multi-site and international organizations.
- Listed capabilities: financial consolidation, intercompany transactions, multi-currency, multi-language, company hub, data exchange.
- Consolidation combines general ledger data from subsidiaries or business units into a consolidated company.
- Consolidation supports different charts of accounts, currencies, fiscal years, and environments.
- Consolidation can be set up in a simple or an advanced mode.
- Intercompany setup covers partners for companies with multiple legal entities.
- Documents and journals can be posted between companies, and handled through the intercompany inbox and outbox.
- Purchase costs can be allocated across companies as part of intercompany processing.

## Subtopics

- [Consolidate financial data from multiple companies](multi-site-and-international-organizatio/consolidate-financial-data-from-multiple.md) (2 pages)
- [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md) (5 pages)

## More Learn pages

- [Business Central for multi-site and international organizations](https://learn.microsoft.com/dynamics365/business-central/finance-multi-site-organizations): Business Central provides capabilities that support a hub-and-spoke business model.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#14774 [29x]Track failed BCApps validation](../../../../changes/bcapps/14774.md) (code change): "allocation account behavior across regions"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 240 "Business Unit List"](../../../../objects/page/240.md) · captioned "Business Units" · on [Table 220 "Business Unit"](../../../../objects/table/220.md) · via [Consolidate financial data from multiple companies](multi-site-and-international-organizatio/consolidate-financial-data-from-multiple.md)
- [Page 600 "IC Dimensions"](../../../../objects/page/600.md) · captioned "Intercompany Dimensions" · on [Table 411 "IC Dimension"](../../../../objects/table/411.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 601 "IC Dimension Values"](../../../../objects/page/601.md) · captioned "Intercompany Dimension Values" · on [Table 412 "IC Dimension Value"](../../../../objects/table/412.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 602 "IC Dimension List"](../../../../objects/page/602.md) · captioned "Intercompany Dimension List" · on [Table 411 "IC Dimension"](../../../../objects/table/411.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 603 "IC Dimension Value List"](../../../../objects/page/603.md) · captioned "Intercompany Dimension Value List" · on [Table 412 "IC Dimension Value"](../../../../objects/table/412.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 605 "IC Chart of Accounts"](../../../../objects/page/605.md) · captioned "Intercompany Chart of Accounts" · on [Table 410 "IC G/L Account"](../../../../objects/table/410.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 606 "IC G/L Account Card"](../../../../objects/page/606.md) · captioned "Intercompany G/L Account Card" · on [Table 410 "IC G/L Account"](../../../../objects/table/410.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 607 "IC G/L Account List"](../../../../objects/page/607.md) · captioned "Intercompany G/L Account List" · on [Table 410 "IC G/L Account"](../../../../objects/table/410.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 608 "IC Partner List"](../../../../objects/page/608.md) · captioned "Intercompany Partners" · on [Table 413 "IC Partner"](../../../../objects/table/413.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 609 "IC Partner Card"](../../../../objects/page/609.md) · captioned "Intercompany Partner" · on [Table 413 "IC Partner"](../../../../objects/table/413.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 610 "IC General Journal"](../../../../objects/page/610.md) · captioned "Intercompany General Journal" · on [Table 81 "Gen. Journal Line"](../../../../objects/table/81.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 611 "IC Outbox Transactions"](../../../../objects/page/611.md) · captioned "Intercompany Outbox Transactions" · on [Table 414 "IC Outbox Transaction"](../../../../objects/table/414.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 612 "IC Outbox Jnl. Lines"](../../../../objects/page/612.md) · on [Table 415 "IC Outbox Jnl. Line"](../../../../objects/table/415.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 613 "Handled IC Outbox Transactions"](../../../../objects/page/613.md) · captioned "Handled Intercompany Outbox Transactions" · on [Table 416 "Handled IC Outbox Trans."](../../../../objects/table/416.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 614 "Handled IC Outbox Jnl. Lines"](../../../../objects/page/614.md) · on [Table 417 "Handled IC Outbox Jnl. Line"](../../../../objects/table/417.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 615 "IC Inbox Transactions"](../../../../objects/page/615.md) · captioned "Intercompany Inbox Transactions" · on [Table 418 "IC Inbox Transaction"](../../../../objects/table/418.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 616 "IC Inbox Jnl. Lines"](../../../../objects/page/616.md) · on [Table 419 "IC Inbox Jnl. Line"](../../../../objects/table/419.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 617 "Handled IC Inbox Transactions"](../../../../objects/page/617.md) · captioned "Handled Intercompany Inbox Transactions" · on [Table 420 "Handled IC Inbox Trans."](../../../../objects/table/420.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 618 "Handled IC Inbox Jnl. Lines"](../../../../objects/page/618.md) · on [Table 421 "Handled IC Inbox Jnl. Line"](../../../../objects/table/421.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 619 "IC Inbox/Outbox Jnl. Line Dim."](../../../../objects/page/619.md) · captioned "Intercompany Inbox/Outbox Jnl. Line Dim." · on [Table 423 "IC Inbox/Outbox Jnl. Line Dim."](../../../../objects/table/423.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 620 "IC Comment Sheet"](../../../../objects/page/620.md) · on [Table 424 "IC Comment Line"](../../../../objects/table/424.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 621 "IC API Log Entries"](../../../../objects/page/621.md) · on [Table 444 "IC API Log"](../../../../objects/table/444.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 636 "IC Outbox Sales Doc."](../../../../objects/page/636.md) · on [Table 426 "IC Outbox Sales Header"](../../../../objects/table/426.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 637 "IC Outbox Sales Lines"](../../../../objects/page/637.md) · captioned "Lines" · on [Table 427 "IC Outbox Sales Line"](../../../../objects/table/427.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 638 "IC Outbox Purchase Doc."](../../../../objects/page/638.md) · on [Table 428 "IC Outbox Purchase Header"](../../../../objects/table/428.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 639 "IC Outbox Purchase Lines"](../../../../objects/page/639.md) · captioned "Lines" · on [Table 429 "IC Outbox Purchase Line"](../../../../objects/table/429.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 640 "Handled IC Outbox Sales Doc."](../../../../objects/page/640.md) · on [Table 430 "Handled IC Outbox Sales Header"](../../../../objects/table/430.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 641 "Handled IC Outbox Sales Lines"](../../../../objects/page/641.md) · captioned "Lines" · on [Table 431 "Handled IC Outbox Sales Line"](../../../../objects/table/431.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 642 "Handled IC Outbox Purch. Doc."](../../../../objects/page/642.md) · on [Table 432 "Handled IC Outbox Purch. Hdr"](../../../../objects/table/432.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 643 "Handled IC Outbox Purch. Lines"](../../../../objects/page/643.md) · captioned "Lines" · on [Table 433 "Handled IC Outbox Purch. Line"](../../../../objects/table/433.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 644 "IC Inbox Sales Doc."](../../../../objects/page/644.md) · on [Table 434 "IC Inbox Sales Header"](../../../../objects/table/434.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 645 "IC Inbox Sales Lines"](../../../../objects/page/645.md) · captioned "Lines" · on [Table 435 "IC Inbox Sales Line"](../../../../objects/table/435.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 646 "IC Inbox Purchase Doc."](../../../../objects/page/646.md) · on [Table 436 "IC Inbox Purchase Header"](../../../../objects/table/436.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 647 "IC Inbox Purchase Lines"](../../../../objects/page/647.md) · captioned "Lines" · on [Table 437 "IC Inbox Purchase Line"](../../../../objects/table/437.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 648 "Handled IC Inbox Sales Doc."](../../../../objects/page/648.md) · on [Table 438 "Handled IC Inbox Sales Header"](../../../../objects/table/438.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 649 "Handled IC Inbox Sales Lines"](../../../../objects/page/649.md) · captioned "Lines" · on [Table 439 "Handled IC Inbox Sales Line"](../../../../objects/table/439.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 650 "Handled IC Inbox Purch. Doc."](../../../../objects/page/650.md) · on [Table 440 "Handled IC Inbox Purch. Header"](../../../../objects/table/440.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 651 "Handled IC Inbox Purch. Lines"](../../../../objects/page/651.md) · captioned "Lines" · on [Table 441 "Handled IC Inbox Purch. Line"](../../../../objects/table/441.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 652 "IC Document Dimensions"](../../../../objects/page/652.md) · captioned "Intercompany Document Dimensions" · on [Table 442 "IC Document Dimension"](../../../../objects/table/442.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 653 "Intercompany Setup"](../../../../objects/page/653.md) · on [Table 443 "IC Setup"](../../../../objects/table/443.md) · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Page 1827 "Business Units Setup Subform"](../../../../objects/page/1827.md) · on [Table 1827 "Business Unit Setup"](../../../../objects/table/1827.md) · via [Consolidate financial data from multiple companies](multi-site-and-international-organizatio/consolidate-financial-data-from-multiple.md)
- [Report 16 "G/L Consolidation Eliminations"](../../../../objects/report/16.md) · via [Consolidate financial data from multiple companies](multi-site-and-international-organizatio/consolidate-financial-data-from-multiple.md)
- [Report 17 "Consolidated Trial Balance"](../../../../objects/report/17.md) · via [Consolidate financial data from multiple companies](multi-site-and-international-organizatio/consolidate-financial-data-from-multiple.md)
- [Report 18 "Consolidated Trial Balance (4)"](../../../../objects/report/18.md) · via [Consolidate financial data from multiple companies](multi-site-and-international-organizatio/consolidate-financial-data-from-multiple.md)
- [Report 512 "IC Transactions"](../../../../objects/report/512.md) · captioned "Intercompany Transactions" · via [Manage intercompany transactions](multi-site-and-international-organizatio/manage-intercompany-transactions.md)
- [Report 4410 "EXR Consolidated Trial Balance"](../../../../objects/report/4410.md) · captioned "Consolidated Trial Balance (Excel)" · via [Consolidate financial data from multiple companies](multi-site-and-international-organizatio/consolidate-financial-data-from-multiple.md)

Learn also names 1 object with no object page: page/1826.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
