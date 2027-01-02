---
id: topic/dev-itpro/development/extension-lifecycle/migration
type: topic
title: Migration
summary: "Migration in the Business Central extension lifecycle: generating legacy delta files for C/AL conversion (version 14 and earlier) and moving table and field data between extensions on-premises. It answers questions about Compare-NAVApplicationObject, migration.json, dependency direction, transition extensions, and synchronization order."
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2027-01-02T00:33:12.258Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 160a149a8623ee219b2ffe099f5edded38beac8680044b853d5e3799c87fdad6
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-generating-delta-files
    title: Generate Legacy Delta Files for C/AL Conversion
    date: "2026-12-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migrate-table-fields
    title: Migrating Tables and Fields Between Extensions
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migration-json-file
    title: Migration JSON file
    date: "2025-05-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migrate-table-fields-down
    title: Moving Tables and Fields to Extensions Down the Dependency Graph
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migrate-table-fields-up
    title: Moving Tables and Fields to Extensions Up the Dependency Graph
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-generating-delta-files
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/extension-lifecycle
    - topic/dev-itpro/development/extension-lifecycle/migration/migrating-tables-and-fields-between-exte
  localizations: []
  videos: []
  posts:
    - post/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-7706250162700204847--ff7a1d395b
    - post/nataliekarolak-com/3910
    - post/yzhums-com/67809
    - post/yzhums-com/71894
  guidelines: []
  changes:
    - change/bcapps/10341
    - change/bcapps/11822
    - change/bcapps/12118
    - change/bcapps/12167
    - change/bcapps/9220
    - change/bcapps/9363
    - change/bcapps/9438
    - change/bcquality/322
    - change/bcquality/326
learn_toc_path:
  - Development
  - Extension lifecycle
  - Migration
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/extension-lifecycle
children:
  - topic/dev-itpro/development/extension-lifecycle/migration/migrating-tables-and-fields-between-exte
coverage:
  learn: 5
  code: 0
  video: 0
  blog: 4
  guideline: 0
bc_forms: []
member_hash: 4d474caeded31ac5afc7d7c82e64c4359ea65d4a650817182d41771c8d0731c4
narrative: generated
---

# Migration

> Migration in the Business Central extension lifecycle: generating legacy delta files for C/AL conversion (version 14 and earlier) and moving table and field data between extensions on-premises. It answers questions about Compare-NAVApplicationObject, migration.json, dependency direction, transition extensions, and synchronization order.

Path: [Development](../../development.md) > [Extension lifecycle](../extension-lifecycle.md) > Migration · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers two migration tasks for developers. The first is a legacy path for converting C/AL application objects to AL extensions. It uses the Compare-NAVApplicationObject PowerShell command to generate delta files, and it applies only to exports from Business Central version 14 and earlier.

The second is a subtopic on migrating tables and fields between extensions in on-premises Business Central. It explains how data moves from a releasing extension to a receiving extension. It covers the migration.json file, the direction of the dependency graph, transition extensions, and the order of synchronization.

Start with the legacy delta page if you are converting an old C/AL customization. Start with the subtopic if you need to move table or field data from one extension to another on-premises.

## Key points

- Delta file generation for C/AL conversion uses the Compare-NAVApplicationObject PowerShell command.
- The ExportToNewSyntax parameter and application object comparison are part of the legacy delta workflow.
- The legacy delta workflow applies only to Business Central version 14 and earlier exports.
- The page also references Business Central 2022 release wave 2 (version 21).
- Moving table and field data between extensions is an on-premises topic with a releasing extension and a receiving extension.
- The table and field migration subtopic covers migration.json, dependency graph direction, transition extensions, and synchronization ordering.
- The table and field migration subtopic has 4 pages.

## Subtopics

- [Migrating tables and fields between extensions (on-premises)](migration/migrating-tables-and-fields-between-exte.md) (4 pages)

## More Learn pages

- [Generate Legacy Delta Files for C/AL Conversion](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-generating-delta-files): Generate legacy C/AL delta files with Compare-NAVApplicationObject and ExportToNewSyntax for Txt2Al conversion. Review version limits and command parameters.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10341 Remove Anthropic privacy notice from Expense Agent](../../../../changes/bcapps/10341.md) (code change): "Per-database upgrade attempts to delete the legacy privacy notice"
- [#11822 Added missing indexes for GP historical snapshot](../../../../changes/bcapps/11822.md) (code change): "Added missing indexes to improve query performance during data migration"
- [#12118 Fix Email Inbox retention policy failing on missing indirect Read permission](../../../../changes/bcapps/12118.md) (code change): "Email Inbox retention policy no longer fails due to missing indirect read permission"
- [#12167 Track QuickBooks migration usage consistently](../../../../changes/bcapps/12167.md) (code change): "QuickBooks migration now consistently tracks usage by adding an uptake telemetry event"
- [#9220 Backport SL Migration - Snapshot Project Transactions](../../../../changes/bcapps/9220.md) (code change): "Support for snapshotting and migrating historical Dynamics SL project transactions"
- [#9363 GP - Updates 202607](../../../../changes/bcapps/9363.md) (code change): "The GP migration now spreads item transactions across multiple batches"
- [#9438 SL - Add support for migrating historical project transactions](../../../../changes/bcapps/9438.md) (code change): "A new migration setting enables historical project transactions to be migrated alongside other historical data"
- [#322 Clarify transaction boundaries and retry safety for upgrade tags](../../../../changes/bcquality/322.md) (code change): "keep a migration's writes and its upgrade tag in one transaction"
- [#326 Isolate the version-check defect in the upgrade example](../../../../changes/bcquality/326.md) (code change): "version-check defect in the upgrade example dispatching from OnUpgradePerCompany"
- [NAV to Business Central: What Actually Moves, and What Needs to Change?](../../../../posts/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-7706250162700204847--ff7a1d395b.md) (community post): "customizations must be converted to AL extensions installed on both on-premises"
- [DataTransfer type causing runtime errors](../../../../posts/nataliekarolak-com/3910.md) (community post): "DataTransfer type speeds up AL upgrade code, but two cases fail at runtime"
- [Business Central 2025 wave 2 (BC27): UpdateAuditFields Method on DataTransfer is now in Cloud scope](../../../../posts/yzhums-com/67809.md) (community post): "DataTransfer is a language construct for fast upgrade code that moves or copies field data between tables"
- [Business Central 2026 release wave 1 (BC28): New Method for DataTransfer data type (AddDestinationFilter Method)](../../../../posts/yzhums-com/71894.md) (community post): "AddDestinationFilter method allows filtering the destination table during bulk data transfers, complementing the existing AddSourceFilter method."

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
