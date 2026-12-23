---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online
type: topic
title: Migrate to Business Central online
summary: Migration of data from on-premises and other source systems to Business Central online. It covers the migration overview, source-specific paths (Business Central on-premises, NAV, GP, SL, QuickBooks), custom SQL migrations, FAQ and troubleshooting. It answers which path to choose and how to run and fix a cloud migration.
tier: official
language: en
review:
  state: reviewed
  by: opus
  at: "2026-12-23T01:03:45.973Z"
  flags: []
generated:
  at: "2026-12-23T01:03:45.974Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 8fd40403a0872a41e819d44dacf606112eee35b36ef76eae7921031594a08dde
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-align-table-definitions
    title: Align SQL Table Definitions for Cloud Migration
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-bc14-reimplementation
    title: Business Central 14 Reimplementation for Cloud Migration
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-overview
    title: Business Central Cloud Migration Setup Overview
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-business-central-on-premises
    title: Business Central On-Premises to Online Migration Overview
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-data
    title: Business Central Online Data Migration Overview
    date: "2026-12-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/Upgrade-Considerations
    title: Business Central Upgrade Planning and Considerations
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-change-replication
    title: Change Cloud Migration Replication in Business Central Online
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-clean-data
    title: Clean Business Central Data Before Cloud Migration
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-data-replication
    title: Cloud Migration Data Replication Overview
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-gp-videos
    title: Compare Work in Dynamics GP to Business Central
    date: "2022-07-06"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-dynamics-sl-videos
    title: Compare Work in Dynamics SL and Business Central
    date: "2024-12-13"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-finish
    title: Complete Cloud Migration to Business Central Online
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-finish-gp
    title: Complete Dynamics GP Migration to Business Central
    date: "2026-12-15"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-finish-sl
    title: Complete Dynamics SL Migration to Business Central
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-custom-migration
    title: Custom migration from any SQL source
    date: "2026-05-29"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-nav-customization-playbook
    title: Customization Migration Guide - Dynamics NAV to Business Central Online
    date: "2026-05-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-table-mapping
    title: Define Cloud Migration Table Mappings in Business Central
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-gp-configure-companies
    title: Dynamics GP Company Migration Configuration
    date: "2026-11-17"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-prerequisites-gp
    title: Dynamics GP Migration Prerequisites for Business Central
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-gp-validation
    title: Dynamics GP Migration Validation Overview
    date: "2026-11-17"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-sl-configure-companies
    title: Dynamics SL Company Migration Configuration
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-prerequisites-sl
    title: Dynamics SL Migration Prerequisites for Business Central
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-estimate-compressed-data-size
    title: Estimate Compressed Data Size for Business Central Online
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/faq-migrate-data
    title: FAQ about Migrating to Business Central Online
    date: "2026-05-27"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-manage
    title: Manage Business Central Cloud Migration
    date: "2026-11-17"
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
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-manage-sl
    title: Manage Dynamics SL Cloud Migration in Business Central
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-companies-live-tenant
    title: Migrate Business Central Companies into Live Tenants
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-nav
    title: Migrate Dynamics NAV to Business Central online
    date: "2026-05-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-optimize-replication
    title: Optimize Business Central Cloud Migration Performance
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-plan-prepare
    title: Plan and Prepare for Business Central Cloud Migration
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-plan-prepare-gp
    title: Plan Dynamics GP Cloud Migration to Business Central
    date: "2026-12-15"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-plan-prepare-sl
    title: Plan Dynamics SL Cloud Migration to Business Central
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-extensions-quickbooks-data-migration
    title: QuickBooks Data Migration Extension
    date: "2021-06-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-extensions-quickbooks-online-data-migration
    title: QuickBooks Online Data Migration Extension
    date: "2021-06-24"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-data
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-custom-migration
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/faq-migrate-data
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-troubleshooting
  objects:
    - object/page/1808
    - object/page/1830
    - object/page/1911
    - object/page/1912
    - object/page/1913
    - object/page/1914
    - object/page/1915
    - object/page/1916
    - object/page/1918
    - object/page/1919
    - object/page/4003
  features: []
  topics:
    - topic/dev-itpro/implement-business-central-online
    - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-business-central-on-premise
    - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-nav
    - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-gp
    - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-sl
    - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Implement Business Central online
  - Migrate to Business Central online
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online
children:
  - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-business-central-on-premise
  - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-nav
  - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-gp
  - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-sl
  - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent
coverage:
  learn: 52
  code: 11
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 1808
  - 1830
  - 1911
  - 1912
  - 1913
  - 1914
  - 1915
  - 1916
  - 1918
  - 1919
  - 2502
  - 4003
member_hash: d1fd48eca82e95af9651db48dbf22b30d1ffc5b21e25b999889676b7d45a8407
narrative: generated
---

# Migrate to Business Central online

> Migration of data from on-premises and other source systems to Business Central online. It covers the migration overview, source-specific paths (Business Central on-premises, NAV, GP, SL, QuickBooks), custom SQL migrations, FAQ and troubleshooting. It answers which path to choose and how to run and fix a cloud migration.

Path: [Implement Business Central online](../implement-business-central-online.md) > Migrate to Business Central online · tier official · system none · narrative reviewed (checked by Opus)

## Overview

This section explains how to move data from an existing system into Business Central online. The overview page lists the supported sources: on-premises Business Central, Dynamics GP, Dynamics SL, Dynamics NAV and Dynamics C5. It also describes the migration options: the cloud migration tool, configuration packages, templates, custom SQL migration and the Business Central 14 reimplementation route.
 
Each source has its own subtopic. On-premises Business Central, GP and SL follow a similar sequence: plan and prepare, set up cloud migration, replicate data, upgrade data, and complete the migration. NAV goes through BC14 and includes converting C/AL customizations to AL extensions. QuickBooks uses data migration extensions for Desktop and Online, plus a payroll file import extension.
 
Start with the overview to pick a path, then open the subtopic for your source. Use the custom SQL page if your source is not covered. Use the FAQ for requirements, limits and the integration runtime, and the troubleshooting page when a migration fails.

## Key points

- The overview covers moving on-premises Business Central, Dynamics GP, SL, NAV and C5 workloads to Business Central online. It describes the cloud migration tool, configuration packages, templates, custom SQL migration and the Business Central 14 reimplementation route.
- On-premises Business Central, GP and SL migrations follow the same stages: prepare, set up cloud migration, replicate data, upgrade data, complete.
- NAV migration goes through BC14. The NAV subtopic covers route choice, data preparation and converting C/AL customizations to AL extensions.
- QuickBooks Desktop and QuickBooks Online each have a data migration extension. A separate extension imports QuickBooks Payroll files.
- Custom migration from any SQL-based source can use no-code table, replication and setup mappings, custom migration apps with provider and table mapping interfaces, or an extended BC14 reimplementation tool.
- The FAQ covers system requirements, data limits, SQL connection strings, the self-hosted integration runtime, Azure Data Factory, the intelligent cloud permission set and data compression.
- Troubleshooting checks SQL Server compatibility level, change tracking, migration user permissions, integration runtime setup, company name validation and Tenant Media table monitoring.

## Subtopics

- [Migrate from Business Central on-premises](migrate-to-business-central-online/migrate-from-business-central-on-premise.md) (20 pages)
- [Migrate from Dynamics NAV](migrate-to-business-central-online/migrate-from-dynamics-nav.md) (2 pages)
- [Migrate from Dynamics GP](migrate-to-business-central-online/migrate-from-dynamics-gp.md) (16 pages)
- [Migrate from Dynamics SL](migrate-to-business-central-online/migrate-from-dynamics-sl.md) (13 pages)
- [Migrate from QuickBooks to Business Central](migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent.md) (4 pages)

## More Learn pages

- [Business Central Online Data Migration Overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-data): Learn to set up cloud data migration to Business Central online from supported Dynamics versions and Business Central on-premises, managed by Azure Data Factory.
  - On-premises workloads can migrate to Business Central online to access cloud scenarios like machine learning, Power BI, and Power Automate.
  - Non-SQL source data can be migrated using configuration packages and templates to on-premises first, then switched to online via cloud migration tool.
  - QuickBooks users can migrate to Business Central online using Microsoft apps designed for that transition.
  - Supported full migrations include Business Central on-premises, Dynamics GP, Dynamics SL, Dynamics NAV, and Dynamics C5 to Business Central online.
  - Status: Business Central 14 reimplementation is in preview and migrates selected business data including master data, opening balances, setup, and open transactions.
  - Custom migration from SQL-based sources is available as an alternative path to Business Central online.
  - Migration process, data flow, and preparation tasks are similar across Business Central, Dynamics GP, and Dynamics SL with some differences.
  - Business Central 14 preview reimplementation can also migrate selected historical data along with current business data.
- [Custom migration from any SQL source](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-custom-migration): Learn how to set up and run custom migrations from any SQL-based source to Business Central online, including no-code options and custom migration apps.
  - No-code custom migration lets you select specific tables to copy from SQL source without writing code.
  - Replication mapping type copies data during data replication runs; Setup mapping type copies data during assisted setup before companies are created.
  - Prerequisite: Source database must contain company table with Name and Display Name fields as primary key and nvarchar(250) respectively.
  - Limit: System tables inaccessible by AL code cannot be migrated by any migration tool.
  - Custom migration apps extend Intelligent Cloud Base app and implement Custom Migration Provider and Custom Migration Table Mapping interfaces.
  - Table mappings define source SQL table, destination SQL table, company name, and whether to preserve existing cloud data.
  - Business Central 14 reimplementation is an extensible reference app showing patterns for buffer tables, phased execution, and error handling.
  - BC14 reimplementation lets you disable standard modules for G/L, Receivables, Payables, and Inventory to migrate only custom tables.
  - In the observatory: [Enum 4010 "Custom Migration Provider"](../../../objects/enum/4010.md), [Interface "Custom Migration Provider"](../../../objects/interface/custom-migration-provider.md), [Interface "Custom Migration Table Mapping"](../../../objects/interface/custom-migration-table-mapping.md), [Table 40033 "Migration Setup Table Mapping"](../../../objects/table/40033.md), [Table 40034 "Replication Table Mapping"](../../../objects/table/40034.md)
- [FAQ about Migrating to Business Central Online](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/faq-migrate-data): Get answers to frequently asked questions about migrating to Business Central online from on-premises solutions, including supported versions and data limits.
  - Prerequisite: On-premises solution must use SQL Server 2016 or later with database compatibility level 130 or higher.
  - Data migrates using Azure Data Factory service with self-hosted integration runtime managing communication between cloud and on-premises SQL Server.
  - Limit: No restrictions on data type; database storage limit applies; less than 30 GB per migration run recommended to avoid 80 GB threshold disabling admin tasks.
  - SQL connection string is encrypted and passed to Azure Data Factory for use during data replication process.
  - Only tables available in both on-premises and online migrate; customizations must be converted to extensions and installed in both systems.
  - On-premises users are added to Intelligent Cloud user group; online environment is read-only during migration.
  - Data replication is one way only from on-premises to Business Central online; must stop using on-premises after going live.
  - Limit: On-premises users and permissions do not replicate; users must be manually added and permissions granted in cloud tenant.
- [Troubleshooting Cloud Migration](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-troubleshooting): Learn how to troubleshoot problems that you might experience with the cloud migration to Business Central online from on-premises.
  - Prerequisite: SQL Server compatibility level on the on-premises database must be 130 or higher
  - Prerequisite: Change tracking must be enabled on the on-premises database, or migration will fail
  - Prerequisite: Users managing cloud migration require a Business Central license and the SUPER permission set
  - Prerequisite: On-premises deployment must run Business Central version 25.0 or later; version 24 or earlier cannot migrate directly
  - Simply uninstalling cloud migration apps does not properly disable migration and can cause permission errors
  - Limit: Records in Tenant Media table cannot be migrated if their size exceeds the maximum size in data handling limits
  - If table extension records are missing after successful migration, run the Repair Companion Table Records action
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../objects/page/40063.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 4003 "Intelligent Cloud Management"](../../../objects/page/4003.md) · captioned "Cloud Migration Management" · on [Table 4001 "Hybrid Replication Summary"](../../../objects/table/4001.md)
- [Page 1808 "Data Migration Wizard"](../../../objects/page/1808.md) · captioned "Data Migration" · on [Table 1800 "Data Migrator Registration"](../../../objects/table/1800.md) · via [Migrate from QuickBooks to Business Central](migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent.md)
- [Page 1830 "MS - QBO Data Migration"](../../../objects/page/1830.md) · captioned "QuickBooks Online Migration Setup" · via [Migrate from QuickBooks to Business Central](migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent.md)
- [Page 1911 "MigrationQB AccountTable"](../../../objects/page/1911.md) · captioned "Account Table" · on [Table 1911 "MigrationQB Account"](../../../objects/table/1911.md) · via [Migrate from QuickBooks to Business Central](migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent.md)
- [Page 1912 "MigrationQB CustomerTable"](../../../objects/page/1912.md) · captioned "Customer Table" · on [Table 1912 "MigrationQB Customer"](../../../objects/table/1912.md) · via [Migrate from QuickBooks to Business Central](migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent.md)
- [Page 1913 "MigrationQB CustomerTrans"](../../../objects/page/1913.md) · captioned "Customer Transactions" · on [Table 1913 "MigrationQB CustomerTrans"](../../../objects/table/1913.md) · via [Migrate from QuickBooks to Business Central](migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent.md)
- [Page 1914 "MigrationQB VendorTable"](../../../objects/page/1914.md) · captioned "Vendor Table" · on [Table 1914 "MigrationQB Vendor"](../../../objects/table/1914.md) · via [Migrate from QuickBooks to Business Central](migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent.md)
- [Page 1915 "MigrationQB VendorTrans"](../../../objects/page/1915.md) · captioned "Vendor Transactions" · on [Table 1915 "MigrationQB VendorTrans"](../../../objects/table/1915.md) · via [Migrate from QuickBooks to Business Central](migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent.md)
- [Page 1916 "MigrationQB ItemTable"](../../../objects/page/1916.md) · captioned "Item Table" · on [Table 1916 "MigrationQB Item"](../../../objects/table/1916.md) · via [Migrate from QuickBooks to Business Central](migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent.md)
- [Page 1918 "MigrationQB Posting Accounts"](../../../objects/page/1918.md) · captioned "Posting Accounts" · on [Table 1918 "MigrationQB Account Setup"](../../../objects/table/1918.md) · via [Migrate from QuickBooks to Business Central](migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent.md)
- [Page 1919 "MigrationQB Default Accounts"](../../../objects/page/1919.md) · captioned "QuickBooks Migration Setup" · via [Migrate from QuickBooks to Business Central](migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent.md)

Learn also names 1 object with no object page: page/2502.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
