---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-gp/replicate-data
type: topic
title: Replicate data
summary: Data replication in the Dynamics GP to Business Central online migration. It covers how replication works, how to run and manage it (diagnostic runs, monitoring, pausing, abandoning, rerunning), and how to validate migrated GP data afterward.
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
  input_hash: 9a0cbd4b5b38c74fe383a6d0d30a02eaed59723ccf3ddbf7a73ba042703fbec8
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-data-replication
    title: Cloud Migration Data Replication Overview
    date: "2026-11-17"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-data-replication-run
    title: Run and Manage Cloud Migration Data Replication
    date: "2026-12-15"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-data-replication
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-gp-validation
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-data-replication-run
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
  - Replicate data
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-gp
children: []
coverage:
  learn: 3
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: e0418368fda1faaa43dca07c3cb17348e99ebd0cebf7e382b0325d7c2f138ba7
narrative: generated
---

# Replicate data

> Data replication in the Dynamics GP to Business Central online migration. It covers how replication works, how to run and manage it (diagnostic runs, monitoring, pausing, abandoning, rerunning), and how to validate migrated GP data afterward.

Path: [Implement Business Central online](../../../implement-business-central-online.md) > [Migrate to Business Central online](../../migrate-to-business-central-online.md) > [Migrate from Dynamics GP](../migrate-from-dynamics-gp.md) > Replicate data · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers the replication step of a cloud migration from Dynamics GP, after setup is done. One page explains the replication pipeline: large table and small table flows, Azure Blob Storage, the self-hosted integration runtime, company initialization, and change tracking for later runs.

A second page covers the practical work: running a diagnostic run, running data replication, watching the migration log, and controlling the migration by pausing, abandoning, or rerunning it. This applies to on-premises and to Dynamics GP/SL databases.

The third page covers validation. It compares replicated source data with migrated data for entities such as G/L accounts, customers, vendors, and items. Start with the overview to understand the flow, then use the run and manage page to execute it, and finish with validation before using Business Central.

## Key points

- Replication copies on-premises data to Business Central online using a pipeline with large table and small table flows.
- Components named include Azure Blob Storage and the self-hosted integration runtime.
- Company initialization and change tracking are part of how subsequent runs work.
- A diagnostic run can be executed before the full data replication.
- Progress is monitored in the migration log; a migration can be paused, abandoned, or rerun.
- Validation runs automatically during data upgrade or manually after migration.
- Validation covers entities like G/L accounts, customers, vendors, and items, and includes 1099 vendor validation.
- Validation results can be reviewed in a summary and investigated in detail, and validation tests can be suppressed.

## Learn pages

- [Cloud Migration Data Replication Overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-data-replication): Learn how cloud migration data replication moves on-premises data to Business Central online, initializes companies, and handles subsequent replication runs.
  - Step: Select Run data replication on Cloud Migration Management page to start data replication.
  - Large tables are copied via self-hosted runtime to Azure Blob Storage then to online database; smaller tables are serialized into JSON first.
  - Azure Blob Storage acts as temporary regional store so data does not move outside the region.
  - When replication completes, you are prompted to initialize noninitialized companies to ensure they are accessible and functional.
  - Prerequisite: Do not use a company until it is initialized, as setup data could be missing.
  - Subsequent replication runs use SQL change tracking to replicate only data that changed since last replication.
  - If change tracking retention period expires, the entire table is fully replicated again.
  - In the observatory: [Page 40015 "Hybrid Companies List"](../../../../../objects/page/40015.md), [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md)
- [Dynamics GP Migration Validation Overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-gp-validation): Validate Dynamics GP data migrated to Business Central, review failed tests and record details, and configure automatic or manual validation.
  - Migration validation compares replicated GP source data with migrated BC data to identify discrepancies.
  - Validation checks G/L accounts, customers, vendors, items, purchase orders, bank accounts, and addresses.
  - Automatic validation runs during data upgrade if enabled in GP Migration Settings; turned on by default.
  - Step: Enable automatic validation in GP Migration Settings to automatically check data during upgrade.
  - Step: Run manual validation from Cloud Migration Management after migration by selecting Run All Validation.
  - Validation results show entities tested, validation test descriptions, and count of failed records per test.
  - Individual validation tests can be ignored if relevant to business requirements; test still runs but does not log failures.
  - Validation errors can optionally cause data upgrade to fail; controlled by Validation Errors Should Fail Migration.
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md), [Page 40065 "Migration Validation Errors"](../../../../../objects/page/40065.md), [Page 40067 "Migration Validation Results"](../../../../../objects/page/40067.md)
- [Run and Manage Cloud Migration Data Replication](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-data-replication-run): Learn how to run and monitor cloud migration data replication from an on-premises database to Business Central online and resolve replication errors.
  - Prerequisite: Complete cloud migration setup for Business Central on-premises, Dynamics GP, or Dynamics SL.
  - Permissions: You must have the SUPER permission set in the online environment.
  - Step: Open Cloud Migration Management page and select Create diagnostic run to identify and fix issues before replication.
  - Step: Open Cloud Migration Management page, select Run data replication, then select Yes to start replicating data.
  - Monitor replication progress on Cloud Migration Management page by checking Migration Log list and status fields.
  - When rerunning data replication, only data changed since the last replication is replicated.
  - Cannot use Pause migration or Abandon migration to stop in-progress replication; must wait for all in-progress migrations to finish.
  - Pause or Abandon migration disables cloud migration; must run cloud migration setup again to migrate later.
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
