---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-gp/overview
type: topic
title: Overview
summary: "Dynamics GP migration to Business Central online: the roadmap, how cloud migration works with Azure Data Factory, what data is migrated, how to manage runs in Business Central, and how GP work processes compare. It answers planning, scope and monitoring questions for GP users moving to the cloud."
tier: official
language: en
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-17T01:07:50.929Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 213ab1b374aab94364479c073f2b1f36be3a3ffab0cbfde3408d120496d4964e
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-gp-videos
    title: Compare Work in Dynamics GP to Business Central
    date: "2022-07-06"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-gp
    title: Dynamics GP Data Migration to Business Central Online
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-gp-overview
    title: Dynamics GP Migration to Business Central Online
    date: "2026-12-15"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-gp-how-it-works
    title: How Dynamics GP Cloud Migration Works
    date: "2026-12-15"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-manage-gp
    title: Manage Dynamics GP Cloud Migration in Business Central
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-gp-videos
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-gp
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-gp-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-gp-how-it-works
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-manage-gp
  objects:
    - object/page/4003
  features: []
  topics:
    - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-gp
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Implement Business Central online
  - Migrate to Business Central online
  - Migrate from Dynamics GP
  - Overview
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-gp
children: []
coverage:
  learn: 5
  code: 1
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 2502
  - 4003
member_hash: e6807263910dc9e92ee18e9f26e5739858b9faef013c89ea1f9cb1107952d092
narrative: generated
---

# Overview

> Dynamics GP migration to Business Central online: the roadmap, how cloud migration works with Azure Data Factory, what data is migrated, how to manage runs in Business Central, and how GP work processes compare. It answers planning, scope and monitoring questions for GP users moving to the cloud.

Path: [Implement Business Central online](../../../implement-business-central-online.md) > [Migrate to Business Central online](../../migrate-to-business-central-online.md) > [Migrate from Dynamics GP](../migrate-from-dynamics-gp.md) > Overview · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section introduces moving from Dynamics GP on-premises to Business Central online. The roadmap page lays out the phases: assessment, configuration, data migration, validation and go-live. The how-it-works page explains the technical side, where data is replicated from on-premises SQL Server and transformed using Azure Data Factory components and an integration runtime.

The data migration page describes what comes across: fiscal periods, chart of accounts, customer and vendor master records with outstanding transactions, inventory items, checkbook data and historical snapshots. These are configured on the GP Company Migration Configuration page. The management page covers the Cloud Migration Management page, used to monitor runs and trigger actions.

Start with the roadmap, then read how migration works and what data is migrated. Use the management page while running the migration. The video comparing GP and Business Central work processes helps end users learn the new system.

## Key points

- The roadmap covers assessment, configuration, data migration, validation and go-live phases.
- Migration uses data replication and transformation through Azure Data Factory components and an integration runtime, from on-premises SQL Server.
- Migrated data includes fiscal periods (converted to accounting periods), chart of accounts, customer and vendor master records with outstanding transactions, inventory items, checkbook data and historical snapshots.
- Chart of accounts segments map to dimensions, including shortcut dimensions and statistical accounts.
- The GP Company Migration Configuration page controls what is migrated per company.
- The Cloud Migration Management page tracks migration runs and replication statistics, runs data replication and upgrade, and manages the runtime service key.
- A video compares GP and Business Central work for receivables, payables, cash receipts, dimensions, journals and reporting.

## Learn pages

- [Compare Work in Dynamics GP to Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-gp-videos): Compare everyday work in Dynamics GP and Business Central online through videos about transactions, vendor payments, dimensions, journals, and reports.
  - Videos compare work processes in Dynamics GP and Business Central for receivables, payables, and general journal entries
  - Videos demonstrate segment and dimension setup differences between Dynamics GP and Business Central
  - Videos show how to pay vendors, enter cash receipts, run reports, and use posting accounts in both systems
  - Videos explain classes, templates, correcting or reversing entries, and trial balance procedures in both systems
  - Resource covers migration of Dynamics GP data to Business Central online
- [Dynamics GP Data Migration to Business Central Online](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-gp): Learn which Dynamics GP master records, outstanding transactions, and historical data you can migrate to Business Central online and how to select them.
  - Fiscal periods in Dynamics GP migrate to Business Central as accounting periods; historical years come over as open.
  - Chart of accounts main segment becomes GL account; remaining segments become dimensions or shortcut dimensions.
  - GP unit accounts migrate to Business Central statistical accounts automatically with balances.
  - Active customers can be migrated exclusively; all customer addresses become shipping addresses in Business Central.
  - Outstanding receivables transactions migrate with remaining balance amounts, not full invoice amounts.
  - Inactive customers default excluded; temporary vendors default included in migration configuration.
  - Recurring sales and purchase lines can be automatically generated based on customer or vendor accounts.
  - Vendor 1099 information migrates in US environments with tax type, box number, and Federal ID mapped correctly.
  - In the observatory: [Page 118 "General Ledger Setup"](../../../../../objects/page/118.md), [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md), [Table 40900 "Hist. G/L Account"](../../../../../objects/table/40900.md), [Table 40901 "Hist. Gen. Journal Line"](../../../../../objects/table/40901.md), [Table 40902 "Hist. Sales Trx. Header"](../../../../../objects/table/40902.md), [Table 40903 "Hist. Sales Trx. Line"](../../../../../objects/table/40903.md)
- [Dynamics GP Migration to Business Central Online](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-gp-overview): Plan your Dynamics GP migration to Business Central online. Explore the migration roadmap, supported data, readiness checks, and links to detailed guidance.
  - Status: Migrating from Dynamics GP on-premises to Business Central online supports full end-to-end migration including assessment, configuration, and go-live.
  - Migrated data includes system and company setup, master data for accounts and items, transactional data, classes, vendor 1099, and historical data.
  - Company data migrated is configurable as part of cloud migration setup.
  - Keep GP as operative environment until migration completes to avoid data being overwritten by rerunning migration.
  - Avoid entering data in target online companies during migration as rerunning migration can overwrite it.
  - Prerequisite: Typically test migration in a sandbox environment before running final migration in production.
- [How Dynamics GP Cloud Migration Works](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-gp-how-it-works): Understand how Dynamics GP data moves to Business Central online, including the migration components, table replication, transformation, and timing.
  - Azure Data Factory is a managed cloud service that migrates data between on-premises and online and controls data integration projects.
  - Pipelines are groupings of activities in Azure Data Factory that copy, move, transform data, and orchestrate flow.
  - Data is replicated table by table with successes and failures tracked for each table.
  - Tables fail to replicate if they cannot be found or the schema does not match between cloud and on-premises tables.
  - Data upgrade transforms replicated GP data into Business Central data after replication completes.
- [Manage Dynamics GP Cloud Migration in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-manage-gp): Learn how to monitor Dynamics GP cloud migration, investigate errors, configure companies, and manage replication, data upgrade, and runtime service keys.
  - Cloud Migration Management page is central hub for managing cloud data migration in Dynamics GP migration.
  - Permissions: SUPER permission set required for most management actions.
  - Migration Log shows status of migration runs including start and end times and progress.
  - Replication statistics FactBox shows table counts and allows investigating tables with warnings or errors.
  - GP Migration Overview FactBox displays Migration Errors, Failed Companies, Failed Batches, and Migration Warnings.
  - Change tracking identifies changes for tables supporting incremental replication on subsequent runs.
  - Disable cloud migration before environment updates, then re-setup cloud migration and rerun replication after update.
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md), [Page 4009 "Migration Table Mapping"](../../../../../objects/page/4009.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 4003 "Intelligent Cloud Management"](../../../../../objects/page/4003.md) · captioned "Cloud Migration Management" · on [Table 4001 "Hybrid Replication Summary"](../../../../../objects/table/4001.md)

Learn also names 1 object with no object page: page/2502.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
