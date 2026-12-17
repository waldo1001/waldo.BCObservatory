---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-gp/set-up-cloud-migration
type: topic
title: Set up cloud migration
summary: Setting up cloud migration from Dynamics GP to Business Central online. It covers the Cloud Migration Setup guide, SQL connection and integration runtime, per-company GP migration settings, and how user permissions are handled during migration.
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
  input_hash: f2e09734fb0e351d78d80a5998000cfd3f5c7cbe7b2c95b15451ecfcc443e14d
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-overview
    title: Business Central Cloud Migration Setup Overview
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-retain-permissions
    title: Retain User Permissions During Cloud Migration
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-gp
    title: Set Up Dynamics GP Cloud Migration to Business Central
    date: "2026-12-15"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-gp-configure-companies
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-retain-permissions
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-gp
  objects: []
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
  - Set up cloud migration
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-gp
children: []
coverage:
  learn: 4
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: bdb4f1b495e5407b348571551aa4eee9b4e37e810ba8e79a9e8dcdecd2514ba2
narrative: generated
---

# Set up cloud migration

> Setting up cloud migration from Dynamics GP to Business Central online. It covers the Cloud Migration Setup guide, SQL connection and integration runtime, per-company GP migration settings, and how user permissions are handled during migration.

Path: [Implement Business Central online](../../../implement-business-central-online.md) > [Migrate to Business Central online](../../migrate-to-business-central-online.md) > [Migrate from Dynamics GP](../migrate-from-dynamics-gp.md) > Set up cloud migration · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section describes how to prepare a Dynamics GP to Business Central online migration. Cloud Migration Setup creates the connection and pipeline between the on-premises and online tenant databases, creates the selected companies, and prepares the environment for replication. It does not migrate business data itself.

The pages fit together in order. Start with the setup overview and the GP-specific setup page, which walk through the Cloud Migration Setup assisted setup guide: SQL database connection, integration runtime, company selection, and delegated administrator approval. Then use the company configuration page to choose global and per-company settings. Finally, review the permissions page to decide whether users keep their original permissions after migration.

## Key points

- The Cloud Migration Setup assisted setup guide configures the SQL database connection and integration runtime.
- Setup creates the selected companies and the preparation and replication pipelines, and runs compatibility checks, but does not migrate business data.
- A delegated administrator approval workflow is part of the setup.
- GP company settings cover dimensions, modules to migrate, master-data-only migration, and disabling auto posting.
- Other GP settings cover inactive records, discontinued items, recurring sales and purchasing lines, and historical transactions.
- By default, migration removes system-scope permission sets from non-SUPER users and assigns the INTELLIGENT CLOUD permission set.
- Administrators can retain original permissions through Cloud Migration Management page settings or a custom extension.
- The OnBeforeResetUsersToIntelligentCloudPermissions event is available for custom permission handling.

## Learn pages

- [Business Central Cloud Migration Setup Overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-overview): Learn what happens when you set up cloud migration from on-premises to Business Central online, including the data pipeline and connection process.
  - Cloud Migration Setup establishes connection and pipeline between on-premises and online tenant databases without replicating business data.
  - Setup creates selected companies not already existing in destination.
  - Preparation pipeline checks compatibility between databases, creates stored procedures, retrieves company list, creates migration table list.
  - Replication pipeline created after preparation pipeline succeeds; copies data and remains idle until replication initiated.
  - Load balancing automatically selects Azure Data Factory from available options.
  - Data upgrade required after replication for earlier major version migration; same major version requires no upgrade.
- [Dynamics GP Company Migration Configuration](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-gp-configure-companies): Configure the Dynamics GP modules, company options, dimensions, historical data, and validation settings to migrate to Business Central online.
  - Prerequisite: Complete Run cloud migration setup for Dynamics GP migration before configuring company migration.
  - GP Company Migration Configuration page opens automatically after Cloud Migration Setup; can open manually from Cloud Migration Management.
  - Global settings update all companies whose migration is not complete, overriding company-specific settings.
  - Step: Set dimensions using Set All Dimensions action to assign two segments from GP as global dimensions.
  - Step: Choose modules to migrate globally; turning off General Ledger automatically disables open purchase orders.
  - Step: Specify Master Data Only for modules where transactions should not migrate.
  - Step: Configure Oldest GL Year to select which historical years to migrate; if empty, all years migrate.
  - Per Company section allows separate configuration when migrating multiple companies.
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md)
- [Retain User Permissions During Cloud Migration](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-retain-permissions): Learn how to keep the permissions assigned to existing online users so they can continue to work as usual during cloud migration.
  - By default, Business Central removes system-scope permission set assignments except SUPER, assigns INTELLIGENT CLOUD permission set.
  - LOCAL permission set is retained; INTELLIGENT CLOUD permission set assigned to prevent non-SUPER users from modifying data.
  - Status: Business Central 14 migration retains user permissions automatically.
  - Step: Before cloud migration setup, use SUPER account to open Cloud Migration Management, select Actions > Enable/Disable Removing Permissions from Users.
  - Step: Create per-tenant extension with event subscriber handling OnBeforeResetUsersToIntelligentCloudPermissions to retain permissions.
  - Changing permission retention setting before setup doesn't restore permissions already removed.
  - In the observatory: [Codeunit 6060 "Hybrid Deployment"](../../../../../objects/codeunit/6060.md), [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md)
- [Set Up Dynamics GP Cloud Migration to Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-setup-gp): Learn how to connect Dynamics GP to Business Central online, select companies, configure migration options, and obtain delegated administrator consent.
  - Prerequisite: Review Cloud migration prerequisites for Dynamics GP and ensure environments meet requirements before starting setup.
  - Permissions: Must have the SUPER permission set in Business Central to run cloud migration setup.
  - Delegated administrators running cloud migration setup must receive approval from a licensed user with Essentials or Premium license and SUPER permission set.
  - Step: Sign in to Business Central online environment you want to migrate data to, search for and open Cloud Migration Setup assisted setup.
  - Step: Switch on I accept warning and privacy notice, set Product to Dynamics GP, then select Next.
  - Step: Fill in SQL database connection information and integration runtime details on SQL Configuration page.
  - Storage capacity is 80 GB plus allowances per licensed Essentials or Premium user and any storage capacity licenses.
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
