---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-gp/replicate-data
type: topic
title: Replicate data
summary: "Replicating Dynamics GP data to Business Central online: how the replication pipeline works, how to run and manage replication runs, and how to validate migrated data. It answers questions about running, monitoring, pausing, rerunning and troubleshooting replication, and about checking results for discrepancies."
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
  input_hash: 35928595e30e908dd47f5a148cba53d566708e625572222310f864cfd4af9986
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
    date: "2026-11-17"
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

> Replicating Dynamics GP data to Business Central online: how the replication pipeline works, how to run and manage replication runs, and how to validate migrated data. It answers questions about running, monitoring, pausing, rerunning and troubleshooting replication, and about checking results for discrepancies.

Path: [Implement Business Central online](../../../implement-business-central-online.md) > [Migrate to Business Central online](../../migrate-to-business-central-online.md) > [Migrate from Dynamics GP](../migrate-from-dynamics-gp.md) > Replicate data · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers the replication stage of a Dynamics GP cloud migration, after setup is done. It has three pages: one explains how replication works, one explains how to run and manage it, and one explains how to validate the result.

Start with the Cloud Migration Data Replication Overview. It describes the replication pipeline, the large table and small table flows, the use of Azure blob storage and a self-hosted integration runtime, company initialization, and change tracking for later runs. Then use the page on running and managing replication for the practical steps: diagnostics runs, starting replication, monitoring the migration log, pausing, abandoning and rerunning.

After data has moved, the Dynamics GP Migration Validation Overview shows how to compare replicated source data with migrated data. Validation covers entities such as G/L accounts, customers, vendors and items. It can run automatically during data upgrade or manually afterward. Review the results and fix data issues before you use Business Central.

## Key points

- Replication copies on-premises data to Business Central online after migration setup is complete.
- The pipeline uses a large table flow and a small table flow, with Azure blob storage and a self-hosted integration runtime.
- Company initialization and change tracking support the first run and later runs.
- A diagnostics run can be done before the actual data replication.
- Progress is monitored through the migration log; a migration can be paused, abandoned, or rerun.
- Validation compares replicated source data with migrated data for G/L accounts, customers, vendors, and items.
- Validation runs automatically during data upgrade or manually after migration.
- Validation results give a summary and detailed error investigation, with test suppression and 1099 vendor validation available.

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
  - Prerequisite: Cloud migration must be set up before running data replication.
  - Prerequisite: User must have SUPER permission set in online environment.
  - Step: Before replication, run a diagnostic run to identify and fix issues without migrating data.
  - Step: Open Cloud Migration Management page and select Run data replication to start replicating data.
  - Generally only changed data is replicated on reruns; this makes subsequent replications faster than initial migration.
  - Pause migration or Abandon migration cannot stop in-progress replication; must wait for completion first.
  - Migrated data remains in online database after pausing or abandoning migration.
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../../../objects/page/40063.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
