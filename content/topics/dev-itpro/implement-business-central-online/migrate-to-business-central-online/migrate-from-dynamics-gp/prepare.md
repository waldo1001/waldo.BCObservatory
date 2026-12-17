---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-gp/prepare
type: topic
title: Prepare
summary: Preparation for migrating Dynamics GP to Business Central online. It covers the prerequisites (tenant, permissions, apps, source system, integration runtime) and planning steps (strategy, assessment and diagnostic tools, choosing companies and timing). It answers what must be in place before starting a GP cloud migration.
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
  input_hash: 702a8f9e9a2bf12619097f07414fc7b1277ce42542c79a57d68ca2199378918b
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-prerequisites-gp
    title: Dynamics GP Migration Prerequisites for Business Central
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
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-prerequisites-gp
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-plan-prepare-gp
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
  - Prepare
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-gp
children: []
coverage:
  learn: 2
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: a5c68536afa3a568ccb743ff87ea4d2d0c6a92ea7cba1c95ed9e082ea9fe6f8f
narrative: generated
---

# Prepare

> Preparation for migrating Dynamics GP to Business Central online. It covers the prerequisites (tenant, permissions, apps, source system, integration runtime) and planning steps (strategy, assessment and diagnostic tools, choosing companies and timing). It answers what must be in place before starting a GP cloud migration.

Path: [Implement Business Central online](../../../implement-business-central-online.md) > [Migrate to Business Central online](../../migrate-to-business-central-online.md) > [Migrate from Dynamics GP](../migrate-from-dynamics-gp.md) > Prepare · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section is the first step when moving a Dynamics GP on-premises environment to Business Central online. It has two pages: one on prerequisites and one on planning the migration.

The prerequisites page lists what the destination tenant and the source system need, including the SUPER permission set, the migration apps, and a self-hosted integration runtime. The planning page covers building a migration strategy, running the assessment and diagnostic tools, reviewing source data, and deciding which companies to migrate and when.

Start with the planning page to set scope and timing, then use the prerequisites page to confirm the tenant, apps and source system are ready before cloud migration setup.

## Key points

- The destination tenant user needs the SUPER permission set.
- Migration apps named in the prerequisites: Intelligent Cloud Base, Dynamics GP Intelligent Cloud, Dynamics GP Intelligent Cloud US, and Dynamics GP History SmartLists.
- A self-hosted integration runtime is part of the prerequisites.
- Planning starts with a migration strategy and a review of source data.
- A migration assessment tool and a migration diagnostic tool are used during planning.
- Decide which companies to migrate and when.
- Planning pages mention cloud migration setup, replication, data upgrade and Azure data lake copy as stages or concepts.

## Learn pages

- [Dynamics GP Migration Prerequisites for Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-prerequisites-gp): Check Dynamics GP source database, SQL Server, Business Central permissions, migration apps, and integration runtime requirements before cloud migration.
  - Prerequisite: Customer must have a Business Central online tenant.
  - Prerequisite: At least one user must have the SUPER permission set in target company in Business Central online.
  - Prerequisite: Install these Business Central migration apps with latest updates: Intelligent Cloud Base, Dynamics GP Intelligent Cloud, Dynamics GP Intelligent Cloud US for US clients only, and Dynamics GP History…
  - Cloud migration setup assisted guide currently supported only for United States, Canada, United Kingdom, and Australia markets.
  - Prerequisite: Dynamics GP version must be 2015 or later; upgrade to latest supported version if older.
  - Prerequisite: SQL Server database must use SQL Server 2016 SP1 or later with compatibility level set to 130 or higher.
  - Prerequisite: Login account for SQL Server authentication must have sysadmin role at server level and db_owner role at database level.
  - Prerequisite: Self-hosted integration runtime computer must meet requirements specified in Azure Data Factory documentation.
- [Plan Dynamics GP Cloud Migration to Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/cloud-migration-plan-prepare-gp): Plan your Dynamics GP migration to Business Central online, select company data, test replication, and schedule the final backup, upgrade, and validation.
  - Use the cloud migration assessment tool at bcmigrationassessments.com to understand readiness and detect potential issues.
  - Prerequisite: Review and clean source data before configuring cloud migration to resolve issues upfront.
  - More companies migrated in a single operation means longer migration time, so determine which companies to migrate upfront.
  - Step: Create a full backup of GP system and company databases, then restore to a SQL Server instance meeting prerequisites.
  - Step: Complete preparation steps on the backup on-premises database and address any issues.
  - Step: Complete cloud migration setup including choosing companies and configuring GP data, turning off Run migration after replication for test replication.
  - Step: Stop users from entering data in on-premises environment before taking final backups.
  - Keep Dynamics GP source version and Business Central online version unchanged during cloud migration setup.

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
