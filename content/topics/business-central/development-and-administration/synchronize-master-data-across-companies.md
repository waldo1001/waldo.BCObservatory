---
id: topic/business-central/development-and-administration/synchronize-master-data-across-companies
type: topic
title: Synchronize master data across companies
summary: Master data synchronization across Business Central companies covers how to set up one-way sync from a source company to subsidiary companies and how to manage it afterwards. It answers questions about setup, table and field configuration, coupling, monitoring, and troubleshooting.
tier: official
language: en
system: administration
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-19T01:06:39.737Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 45fac942f89726d99e2a4131af119a2c829fc85332cf2a6872e4bfe753709b0c
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/admin-sync-master-data
    title: Manage master data synchronization
    date: "2026-09-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/admin-set-up-data-sync
    title: Set up companies to synchronize master data
    date: "2026-09-28"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/admin-sync-master-data
    - https://learn.microsoft.com/dynamics365/business-central/admin-set-up-data-sync
  objects:
    - object/page/672
    - object/page/5338
    - object/page/7230
    - object/page/7233
    - object/page/7234
    - object/page/7236
  features: []
  topics:
    - topic/business-central/development-and-administration
  localizations: []
  videos:
    - video/BlkW7VC52c0
    - video/mXvKs6X1DNk
  posts:
    - post/yzhums-com/77263
  guidelines: []
learn_toc_path:
  - Development and administration
  - Synchronize master data across companies
toc_file: business-central/TOC.md
parent: topic/business-central/development-and-administration
children: []
coverage:
  learn: 2
  code: 6
  video: 2
  blog: 1
  guideline: 0
bc_forms:
  - 672
  - 5338
  - 7230
  - 7233
  - 7234
  - 7236
member_hash: 16a0947bf5999ddbeb47779f120e581a860f6b73bd9acef72ce13f5b1a321e4c
narrative: generated
---

# Synchronize master data across companies

> Master data synchronization across Business Central companies covers how to set up one-way sync from a source company to subsidiary companies and how to manage it afterwards. It answers questions about setup, table and field configuration, coupling, monitoring, and troubleshooting.

Path: [Development and administration](../development-and-administration.md) > Synchronize master data across companies · tier official · system administration · narrative **unreviewed** (model text not yet checked)

## Overview

Master data synchronization lets subsidiary companies pull data from a source company. It is uni-directional and uses a pull model. It works within one environment or across environments, and you choose which tables and fields take part.

The section has two pages. "Set up companies to synchronize master data" covers the initial configuration: the source and subsidiary relationship, table filtering, field-level control, match-based coupling, job queue entry automation, and the first synchronization. "Manage master data synchronization" covers what happens after that: monitoring, change detection, overwriting local changes, full synchronization, schema updates, and coupling management.

Start with the setup page to configure companies and run the initial sync. Use the management page for ongoing operation and when synchronization needs fixing.

## Key points

- Synchronization is uni-directional: subsidiary companies pull data from a source company.
- Supports same-environment and cross-environment scenarios.
- You can filter tables and control synchronization at field level.
- Match-based coupling links records that already exist in both companies.
- Job queue entries can automate the synchronization.
- Management tools include change detection and synchronization monitoring.
- You can overwrite local changes or run a full synchronization to correct differences.
- Schema updates and coupling management are handled on the management page.

## Learn pages

- [Manage master data synchronization](https://learn.microsoft.com/dynamics365/business-central/admin-sync-master-data): Learn how to manage master data synchronization.
- [Set up companies to synchronize master data](https://learn.microsoft.com/dynamics365/business-central/admin-set-up-data-sync): Learn how to set up one or more companies to synchronize master data.
  - In the observatory: [Page 1565 "Privacy Notices"](../../../objects/page/1565.md), [Page 9802 "Permission Sets"](../../../objects/page/9802.md)

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Business Central 2026 release wave 2 (BC29.1): Cross-environment Master Data Management](../../../posts/yzhums-com/77263.md) (community post): "sync master data such as customers, vendors and products from a company in another Business Central environment"
- [Copy Data Between Companies in Business Central (2 Built-In Methods You're Probably Missing)](../../../videos/BlkW7VC52c0.md) (video): "copying data between companies; master data management; configuration worksheet"
- [What's new: Cross-environment Master Data Management (2026 release wave 2)](../../../videos/mXvKs6X1DNk.md) (video): "Cross-environment Master Data Synchronization; Delta Synchronization with Web Services; Automatic Synchronization Status Monitoring"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 672 "Job Queue Entries"](../../../objects/page/672.md) · on [Table 472 "Job Queue Entry"](../../../objects/table/472.md)
- [Page 5338 "Integration Synch. Job List"](../../../objects/page/5338.md) · captioned "Integration Synchronization Jobs" · on [Table 5338 "Integration Synch. Job"](../../../objects/table/5338.md)
- [Page 7230 "Master Data Management Setup"](../../../objects/page/7230.md) · on [Table 7230 "Master Data Management Setup"](../../../objects/table/7230.md)
- [Page 7233 "Master Data Synch. Tables"](../../../objects/page/7233.md) · captioned "Synchronization Tables" · on [Table 5335 "Integration Table Mapping"](../../../objects/table/5335.md)
- [Page 7234 "Master Data Full Synch. Review"](../../../objects/page/7234.md) · captioned "Master Data Initial Synchronization" · on [Table 7233 "Master Data Full Synch. R. Ln."](../../../objects/table/7233.md)
- [Page 7236 "Master Data Synch. Fields"](../../../objects/page/7236.md) · captioned "Synchronization Fields" · on [Table 5336 "Integration Field Mapping"](../../../objects/table/5336.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
