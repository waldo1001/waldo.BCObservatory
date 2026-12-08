---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-business-central-on-premise/prepare
type: topic
title: Prepare
summary: Preparation steps for migrating Business Central on-premises to Business Central online. It answers questions on planning, matching SQL table definitions, cleaning data, estimating compressed size, improving migration performance, and the risks of migrating companies into live tenants.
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
  input_hash: acfed2c1f641b3e604fa95f2901afe7e353b34b307d73213cdec407eaf1a0c42
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-align-table-definitions
    title: Align SQL Table Definitions for Cloud Migration
    date: "2026-11-17"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-clean-data
    title: Clean Business Central Data Before Cloud Migration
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-companies-live-tenant
    title: Migrate Business Central Companies into Live Tenants
    date: "2026-11-17"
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
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-align-table-definitions
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/Upgrade-Considerations
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-clean-data
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-estimate-compressed-data-size
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-companies-live-tenant
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-optimize-replication
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-plan-prepare
  objects: []
  features: []
  topics:
    - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-business-central-on-premise
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Implement Business Central online
  - Migrate to Business Central online
  - Migrate from Business Central on-premises
  - Prepare
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-business-central-on-premise
children: []
coverage:
  learn: 7
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: d6008910b1e44f71d138d63e8d51143ff477fe57adc35d763f9520fb88166b13
narrative: generated
---

# Prepare

> Preparation steps for migrating Business Central on-premises to Business Central online. It answers questions on planning, matching SQL table definitions, cleaning data, estimating compressed size, improving migration performance, and the risks of migrating companies into live tenants.

Path: [Implement Business Central online](../../../implement-business-central-online.md) > [Migrate to Business Central online](../../migrate-to-business-central-online.md) > [Migrate from Business Central on-premises](../migrate-from-business-central-on-premise.md) > Prepare · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers what to do before starting a cloud migration from Business Central on-premises. It begins with a planning page that helps you assess your current state, decide which company and extension data to migrate, estimate data size, prepare the database, and set up a governance plan with runbooks and a dry run cadence.

The other pages go deeper on single tasks. Some prepare the source: aligning SQL table definitions (primary keys, field names, data types, lengths), cleaning corrupted code fields and company names, and archiving or compressing old data. One page explains how to estimate compressed size, since online tables use page compression. Another gives performance steps for large databases. A separate page warns about migrating companies into a tenant that is already live.

Start with the planning page, then work through the data cleaning, table alignment and size estimation pages before a dry run. Read the performance page if the database is large. Read the live tenant page before moving companies into a tenant already in use. The upgrade planning page applies when coming from Dynamics NAV.

## Key points

- Source and destination table definitions must match for replication: primary keys, field names, data types and field lengths.
- Clean data first: the Invoke-NAVSanitizeField cmdlet fixes corrupted code fields, corrupted company names must be identified, and old data can be compressed or archived.
- All Business Central online tables use page compression, so on-premises database size can differ after migration. Use SQL Server compression estimates to plan.
- For large databases, deploy to Azure SQL, upscale the database, reduce companies per batch, reorganize indexes, update statistics and manage API data upgrades.
- Migrating on-premises companies into a live tenant is not officially supported and risks data loss. Known problems include permission replacement (INTELLIGENT CLOUD permission set), per-database tables such as Tenant Media, number sequences and duplicate upgrades.
- The planning page recommends assessing current state, choosing company and extension data, using change tracking, and validating with dry runs (it mentions Business Central 14).
- NAV upgrade considerations include converting extensions from V1 to V2, upgrade codeunits, per-tenant extensions, schema changes, MenuSuite searches and CRM integration upgrade (Spring 2019, version 14).

## Learn pages

- [Align SQL Table Definitions for Cloud Migration](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-align-table-definitions): Learn which SQL table definitions must match between Business Central on-premises and online databases before you run cloud migration.
  - Prerequisite: Source and destination tables must have matching primary keys and field names with identical data types.
  - Replication checks field lengths and reports incompatible lengths as column-mapping errors.
  - Table names can differ if handled by table mapping during cloud migration setup.
  - Limit: Table and field IDs do not have to match for SQL replication.
  - Limit: Secondary keys do not have to match for SQL replication.
- [Business Central Upgrade Planning and Considerations](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/Upgrade-Considerations): Review application, customization, schema, and data considerations when upgrading a Dynamics NAV solution to Business Central on-premises.
- [Clean Business Central Data Before Cloud Migration](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-clean-data): Prepare Business Central on-premises data for cloud migration by sanitizing code fields, checking company names, and compressing or archiving old data.
  - Step: Open Business Central Administration Shell as administrator and run Invoke-NAVSanitizeField cmdlet against on-premises database.
  - Corrupted code fields contain invalid characters like lowercase letters and whitespace that must be deleted before migration.
  - Invoke-NAVSanitizeField cmdlet returns object containing number of rows modified, tables impacted, and potentially ignored records.
  - Company names with invalid characters prevent tables from being picked up for cloud migration.
  - Step: Use SQL query to identify corrupted company names with trailing spaces, leading spaces, line feeds, or carriage returns.
  - Compress and archive outdated data using Data Administration page 9035 before migration.
  - In the observatory: [Page 9035 "Data Administration"](../../../../../objects/page/9035.md)
- [Estimate Compressed Data Size for Business Central Online](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-estimate-compressed-data-size): Estimate compressed data size for Business Central online before cloud migration by using SQL Server compression estimates for your source tables.
  - Data in Business Central online is compressed using SQL Server data compression feature.
  - All tables in online version compressed with CompressionType set to Page.
  - Data size in on-premises database may not match data size when migrated to online service.
  - Provided SQL stored procedure estimates compressed size of all or some tables in database.
  - Limit: Stored procedure sp_estimate_data_compression_savings fails if table has columns with ampersand in name.
- [Migrate Business Central Companies into Live Tenants](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-companies-live-tenant): Learn about data loss, permissions, and upgrade risks when migrating Business Central on-premises companies into live online tenants.
  - Limit: Migrating companies to live tenants after going live is not officially supported and may cause data loss.
  - INTELLIGENT CLOUD permission set replaces system-scope assignments; SUPER and LOCAL assignments are retained.
  - Per-database table data created online can be lost if replaced during migration; Tenant Media should be safely migrated incrementally.
  - Limit: Running upgrade twice on cloud migration must be avoided; it risks updating data twice including per-database data.
  - Modifying data in replicated companies while system is live creates risk; users, jobs, or APIs might change data during migration.
  - No schema changes or extension installations allowed during replication; this causes data integrity issues.
  - Dataverse mapping and API integrations must be reconfigured on migrated companies after migration completes.
- [Optimize Business Central Cloud Migration Performance](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-optimize-replication): Learn how to improve Business Central cloud migration performance by managing company batches, source database resources, and API data upgrades.
  - Deploy source database to Azure SQL Database instead of on-premises SQL Server to speed up replication.
  - Azure SQL Database eliminates need to install and maintain self-hosted integration runtime on-premises.
  - Monitor CPU and memory utilization in Azure portal using Metrics for Azure SQL Database.
  - Upscale Azure SQL Database when high CPU and memory consumption detected to improve performance.
  - Cloud migration recommends batches of fewer than 300 companies; not a hard limit but affects performance.
  - Break large-company migrations into smaller batches; migrate large companies individually if data sets exceed 50 GB.
  - Update statistics and reorganize indexes on all source database tables before migration.
  - Skip API data upgrade to avoid long-running upgrade; complete API upgrade after going live on tenant.
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md), [Page 9035 "Data Administration"](../../../../../objects/page/9035.md), [Page 9994 "API Data Upgrade List"](../../../../../objects/page/9994.md)
- [Plan and Prepare for Business Central Cloud Migration](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-plan-prepare): This article provides recommendations to help you define your cloud migration strategy and get environments and users ready for cloud migration.
  - Step: Assess current on-premises environment including version, database size, customizations, and compliance requirements.
  - Per-database tables shared across companies and can be replicated regardless of which companies selected.
  - Prerequisite: Move all companies to tenant before going live; moving into live tenant can lead to data loss.
  - Extension data migrated only if extension installed in online environment and ReplicateData property set to true.
  - Limit: Data compression in online means on-premises database size may not match migrated data size.
  - Change tracking retention period should be at least three days for migration strategy.
  - Prerequisite: Keep environments on Business Central version used when cloud migration set up; do not update on-premises.
  - Create migration runbook documenting owners, dependencies, timelines, decision gates, and rollback options.
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
