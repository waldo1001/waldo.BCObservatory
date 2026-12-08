---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-business-central-on-premise/replicate-data
type: topic
title: Replicate data
summary: Data replication in cloud migration from Business Central on-premises to Business Central online. It answers questions about how the replication pipeline works, how to run a replication, and how to monitor, pause, abandon, diagnose or rerun a migration.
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
  input_hash: 76ffe67af4be45d9c64c0f02613763dc34aaf1ffb9666c4c0b2282b0b20e3fcd
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-data-replication
    title: Cloud Migration Data Replication Overview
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
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-data-replication-run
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
  - Replicate data
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-business-central-on-premise
children: []
coverage:
  learn: 2
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: 0ab15c5da299d3b1ab31b23fa5d18e1a931113c5566840f113fdfc46f7579aa3
narrative: generated
---

# Replicate data

> Data replication in cloud migration from Business Central on-premises to Business Central online. It answers questions about how the replication pipeline works, how to run a replication, and how to monitor, pause, abandon, diagnose or rerun a migration.

Path: [Implement Business Central online](../../../implement-business-central-online.md) > [Migrate to Business Central online](../../migrate-to-business-central-online.md) > [Migrate from Business Central on-premises](../migrate-from-business-central-on-premise.md) > Replicate data · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers the replication step of a cloud migration, after setup is done. It has two pages: one explains how replication works, the other explains how to run and manage it.

The overview page describes the replication pipeline and the table-based copying flows, which include a large table flow and a small table flow. It also mentions Azure blob storage, the self-hosted integration runtime, company initialization, and change tracking for later runs.

The second page is the practical guide. It covers running data replication, doing a diagnostics run, watching progress in the migration log, pausing or abandoning a migration, and rerunning replication. Read the overview first to understand the flow, then use the run and manage page for the hands-on work and for troubleshooting.

## Key points

- Replication copies on-premises data to Business Central online after cloud migration setup is complete.
- The pipeline uses table-based copying flows, with separate large table and small table flows.
- Azure blob storage and the self-hosted integration runtime are part of the replication architecture.
- Company initialization is part of the process, and change tracking supports subsequent runs.
- A diagnostics run can be used to check the migration before or during replication.
- Progress is monitored through the migration log.
- A migration can be paused or abandoned, and data replication can be rerun.
- The run and manage page also covers troubleshooting.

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
