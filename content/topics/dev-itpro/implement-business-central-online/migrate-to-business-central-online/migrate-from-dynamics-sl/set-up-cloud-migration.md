---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-sl/set-up-cloud-migration
type: topic
title: Set up cloud migration
summary: Setup of cloud migration from Dynamics SL on-premises to Business Central online. It answers questions about the Cloud Migration Setup guide, the SQL connection and integration runtime, company selection, and the SL Company Migration Configuration page settings.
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
  input_hash: e0b93569beb7bed3685f88ce8860192472cbe2c7f1b474f1a89f92b9929d1305
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-overview
    title: Business Central Cloud Migration Setup Overview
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-sl
    title: Set Up Dynamics SL Cloud Migration to Business Central
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-sl-configure-companies
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-sl
  objects: []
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
  - Set up cloud migration
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-sl
children: []
coverage:
  learn: 3
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: a657122b48c3b1dcdc1c46e856c668b1c075a41c650bda632c46cac154d1a0bd
narrative: generated
---

# Set up cloud migration

> Setup of cloud migration from Dynamics SL on-premises to Business Central online. It answers questions about the Cloud Migration Setup guide, the SQL connection and integration runtime, company selection, and the SL Company Migration Configuration page settings.

Path: [Implement Business Central online](../../../implement-business-central-online.md) > [Migrate to Business Central online](../../migrate-to-business-central-online.md) > [Migrate from Dynamics SL](../migrate-from-dynamics-sl.md) > Set up cloud migration · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers the setup steps for moving Dynamics SL data to Business Central online. Cloud Migration Setup creates the connection and pipelines between the on-premises database and the online tenant, creates the selected companies, and prepares the environment for replication. It does not migrate business data itself.

The pages fit together in order. Start with the overview to see what the setup does (SQL database connection, integration runtime, preparation and replication pipelines, compatibility checks). Then follow the setup page for Dynamics SL, which walks through the Cloud Migration Setup guide. Finally, use the SL Company Migration Configuration page to set global and per-company options for the data to migrate.

## Key points

- Cloud Migration Setup connects the on-premises and online tenant databases and sets up the pipelines, but does not migrate business data.
- The setup guide covers SQL database connection configuration, integration runtime setup, and company selection.
- Related steps include delegated administrator approval and runtime service key reset.
- The overview mentions a preparation pipeline, a replication pipeline, and compatibility checks.
- The SL Company Migration Configuration page sets global and per-company settings.
- Configuration options include module selection, global dimensions, and master data only migration.
- Further options control auto posting, inactive records migration, and posting groups migration.
- The page also sets historical data cutoffs.

## Learn pages

- [Business Central Cloud Migration Setup Overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-overview): Learn what happens when you set up cloud migration from on-premises to Business Central online, including the data pipeline and connection process.
  - Cloud Migration Setup establishes connection and pipeline between on-premises and online tenant databases without replicating business data.
  - Setup creates selected companies not already existing in destination.
  - Preparation pipeline checks compatibility between databases, creates stored procedures, retrieves company list, creates migration table list.
  - Replication pipeline created after preparation pipeline succeeds; copies data and remains idle until replication initiated.
  - Load balancing automatically selects Azure Data Factory from available options.
  - Data upgrade required after replication for earlier major version migration; same major version requires no upgrade.
- [Dynamics SL Company Migration Configuration](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-sl-configure-companies): Learn how to configure modules, dimensions, posting, and historical snapshots for Dynamics SL company data migration to Business Central online.
  - Prerequisite: Run cloud migration setup for Dynamics SL migration before configuring company migration.
  - Step: Open SL Company Migration Configuration page from Cloud Migration Management, then select Configure SL Migration.
  - Step: Set Dimension 1 and Dimension 2 in the Per Company section by selecting Dynamics SL subaccount segments for global dimensions.
  - Step: Choose which modules to migrate: General Ledger, Accounts Payable, Accounts Receivable, and Inventory are selected by default.
  - Step: Specify the Oldest GL Year field for general ledger data to control how many years back to migrate.
  - Open purchase orders require General Ledger, Accounts Payable, and Inventory. Open sales orders require General Ledger, Accounts Receivable, and Inventory.
  - Most global settings are copied to company-level settings, but Include Hold Status Resources and Include Plan Status Projects are not copied.
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md)
- [Set Up Dynamics SL Cloud Migration to Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-sl): Learn how to connect Dynamics SL to Business Central online, select companies, configure migration data, and obtain delegated administrator consent.
  - Prerequisite: SUPER permission set required in Business Central; review Dynamics SL cloud migration prerequisites.
  - Prerequisite: Delegated administrators must receive approval from licensed user with Essentials or Premium license and SUPER permission set.
  - Dynamics SL migration retains existing Business Central permissions rather than auto-assigning read-only permission set.
  - Step: Run assisted setup from company not being migrated; setup prevents selecting current company for migration.
  - Step: Complete Cloud Migration Setup, set product to Dynamics SL, fill SQL connection info, select companies, finish setup.
  - Storage capacity is 80 GB plus allowances per licensed Essentials or Premium user and any storage capacity licenses.
  - Rerunning setup allows adding tenants to existing runtime by entering existing integration runtime name in Integration Runtime Name field.
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
