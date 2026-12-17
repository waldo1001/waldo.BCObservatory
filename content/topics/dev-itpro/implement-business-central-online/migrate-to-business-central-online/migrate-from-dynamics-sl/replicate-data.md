---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-sl/replicate-data
type: topic
title: Replicate data
summary: Data replication in the Dynamics SL cloud migration to Business Central online. It explains how replication works (pipeline, large and small table flows, company initialization, change tracking) and how to run, monitor, pause, abandon and rerun it.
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
  input_hash: 42e71c2097f2c938cfafd95a1039b8416aaa6bf6ae7e848d2a75808ed7960ddf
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
    date: "2026-12-15"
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
    - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-sl
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Implement Business Central online
  - Migrate to Business Central online
  - Migrate from Dynamics SL
  - Replicate data
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-sl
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

> Data replication in the Dynamics SL cloud migration to Business Central online. It explains how replication works (pipeline, large and small table flows, company initialization, change tracking) and how to run, monitor, pause, abandon and rerun it.

Path: [Implement Business Central online](../../../implement-business-central-online.md) > [Migrate to Business Central online](../../migrate-to-business-central-online.md) > [Migrate from Dynamics SL](../migrate-from-dynamics-sl.md) > Replicate data · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers the replication step of a migration from Dynamics SL to Business Central online, after the cloud migration setup is done. It has two pages: a conceptual overview and a how-to page for running and managing replication.

The overview describes the replication pipeline and how tables are copied, with separate flows for large and small tables. It mentions Azure Blob Storage and the self-hosted integration runtime, company initialization, and change tracking used for later runs. The second page covers the practical work: diagnostic runs, running replication, watching the migration log, and controlling the lifecycle.

Start with the overview to understand what happens during a run. Then use the run and manage page when you are ready to execute, check progress or troubleshoot.

## Key points

- Replication copies on-premises data to Business Central online after migration setup.
- The overview covers the replication pipeline, large table flow and small table flow.
- Azure Blob Storage and the self-hosted integration runtime are part of the replication description.
- Company initialization and change tracking for subsequent runs are explained.
- A diagnostic run can be executed before the real data replication.
- Progress is monitored through the migration log, which also helps with troubleshooting.
- The migration lifecycle can be controlled: pause, abandon, or rerun data replication.
- The run and manage page applies to on-premises and Dynamics GP/SL source databases.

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
