---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-sl/overview
type: topic
title: Overview
summary: "Dynamics SL migration to Business Central online: the process phases, which data is supported, how to monitor and manage a migration in the Cloud Migration Management page, and how SL work processes map to Business Central. It answers what migrates, how to run it, and how to troubleshoot it."
tier: official
language: en
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-08T01:06:00.792Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 38224669353a15f2f55aa7df83f2c6ebcc3cd39e01febd2fa3d81fa4dfce271e
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-sl-videos
    title: Compare Work in Dynamics SL and Business Central
    date: "2024-12-13"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-sl
    title: "Dynamics SL Cloud Migration: Supported Data"
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-sl-overview
    title: Dynamics SL Migration to Business Central Online
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-manage-sl
    title: Manage Dynamics SL Cloud Migration in Business Central
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-sl-videos
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-sl
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-sl-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-manage-sl
  objects:
    - object/page/4003
  features: []
  topics:
    - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-sl
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Implement Business Central online
  - Migrate to Business Central online
  - Migrate from Dynamics SL
  - Overview
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-sl
children: []
coverage:
  learn: 4
  code: 1
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 2502
  - 4003
member_hash: b09a1e5d6a69d7fdea09d70dbbce4c55042e22d3b74f38b8732ea6b566562f7a
narrative: generated
---

# Overview

> Dynamics SL migration to Business Central online: the process phases, which data is supported, how to monitor and manage a migration in the Cloud Migration Management page, and how SL work processes map to Business Central. It answers what migrates, how to run it, and how to troubleshoot it.

Path: [Implement Business Central online](../../../implement-business-central-online.md) > [Migrate to Business Central online](../../migrate-to-business-central-online.md) > [Migrate from Dynamics SL](../migrate-from-dynamics-sl.md) > Overview · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section introduces moving from Dynamics SL on-premises to Business Central online. The main overview page explains the basics of data migration, its components, the end-to-end phases (assessment, preparation, cloud migration setup, data replication, data upgrade, completion) and how to work with environments during migration. Start there.

The supported data page lists what moves: general ledger, customers, vendors, inventory, projects, purchase and sales orders, and cash accounts, with configuration options per company. Use it to plan scope before you start.

Once a migration is running, the Cloud Migration Management page is the working tool. It shows migration runs, replication results and errors, and lets you run replication, upgrade and completion. A separate page with video comparisons helps SL users learn how receivables, payables, cash receipts, dimensions, journals and reporting work in Business Central.

## Key points

- The overview covers migration phases: assessment, preparation, cloud migration setup, data replication, data upgrade and completion.
- Supported data includes general ledger, customers, vendors, inventory items, projects, purchase and sales orders, and cash accounts.
- Fiscal periods migrate, and subaccount segments are migrated to dimensions.
- Customer and vendor master records and outstanding transactions are migrated.
- Configuration options apply per company.
- The Cloud Migration Management page tracks migration runs, the migration log, and tables that succeeded, remain or failed.
- Errors can be investigated through SL Cloud Migration Errors, Failed Companies, and Posting Errors and Warnings.
- From the same page you can run data replication, upgrade and completion.

## Learn pages

- [Compare Work in Dynamics SL and Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-sl-videos): Compare everyday work in Dynamics SL and Business Central online through videos about transactions, vendor payments, dimensions, journals, and reports.
  - Videos compare work processes in Dynamics SL and Business Central for receivables, payables, and general journal entries
  - Videos demonstrate segment and dimension setup differences between Dynamics SL and Business Central
  - Videos show how to pay vendors, enter cash receipts, and run reports in both Dynamics SL and Business Central
  - Videos explain classes, templates, posting accounts, and correcting or reversing entries in both systems
  - Resource covers migration of Dynamics SL data to Business Central online
- [Dynamics SL Cloud Migration: Supported Data](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-sl): Learn which Dynamics SL data migrates to Business Central online, including accounting periods, customers, vendors, inventory, projects, and history.
  - Fiscal periods in Dynamics SL migrate to Business Central as accounting periods; historical years come over as open.
  - SL account numbers map to BC GL accounts; subaccount segments become dimensions or shortcut dimensions.
  - Active customers default for migration; customer addresses become shipping addresses in Business Central.
  - Default customer posting group created by SL migration is called SL; customer classes update this.
  - Outstanding receivables migrate with remaining balance; only released documents with nonzero balance migrate.
  - Vendor primary address becomes main address; other addresses become order addresses or remit-to addresses.
  - Active vendor EFT bank information migrates as preferred bank account on vendor record.
  - Inventory costing methods FIFO, LIFO, average, and standard map directly; specific identification maps to FIFO.
  - In the observatory: [Page 118 "General Ledger Setup"](../../../../../objects/page/118.md), [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md), [Table 42800 "SL Hist. APAdjust"](../../../../../objects/table/42800.md), [Table 42803 "SL Hist. ARAdjust"](../../../../../objects/table/42803.md), [Table 42806 "SL Hist. Batch"](../../../../../objects/table/42806.md), [Table 42809 "SL Hist. POReceipt"](../../../../../objects/table/42809.md)
- [Dynamics SL Migration to Business Central Online](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-sl-overview): Understand how Dynamics SL cloud migration works, from assessment and setup through data replication, company-level transformation, testing, and going live.
  - Data migration securely moves data from on-premises SQL Server to Business Central online via Azure Data Factory.
  - Azure Data Factory uses self-hosted integration runtime to securely copy data from on-premises to cloud, checking only SQL permissions.
  - Migrated data includes system setup, master data for accounts and customers, open document amounts, account balances, and historical data.
  - Status: On-premises solution remains operative until cloud migration completes.
  - Dynamics SL Analysis and Repair tools help evaluate readiness and detect migration issues before starting.
  - Users added during migration should not have Intelligent Cloud permission set automatically assigned.
  - Limit: Avoid entering data in online companies during migration, as rerunning migration can overwrite it.
- [Manage Dynamics SL Cloud Migration in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-manage-sl): Learn how to monitor Dynamics SL cloud migration, investigate errors, configure companies and table mappings, and manage replication and data upgrade.
  - Cloud Migration Management page provides central hub for managing Dynamics SL cloud data migration.
  - Permissions: SUPER permission set required for most management actions.
  - Migration log shows status of migration runs with time and progress; statistics display tables successful, remaining, failed, and warnings.
  - SL Cloud Migration Errors and Failed Companies help investigate company migration failures.
  - Change tracking identifies changes for tables supporting incremental replication in subsequent runs.
  - Pause migration disables cloud migration for later resumption without stopping in-progress replication.
  - Abandon migration disables cloud migration permanently without stopping in-progress replication or removing migrated data.
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md), [Page 4009 "Migration Table Mapping"](../../../../../objects/page/4009.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 4003 "Intelligent Cloud Management"](../../../../../objects/page/4003.md) · captioned "Cloud Migration Management" · on [Table 4001 "Hybrid Replication Summary"](../../../../../objects/table/4001.md)

Learn also names 1 object with no object page: page/2502.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
