---
id: topic/dev-itpro/development/programming-in-the-al-language/tables-and-data/indexing-data-for-performance
type: topic
title: Indexing data for performance
summary: Indexing data for performance covers SumIndexField Technology (SIFT) and Nonclustered Columnstore Indexes (NCCI) in Business Central. It answers questions about fast sum calculations on numeric columns, FlowField optimization, SIFT maintenance costs, NCCI evaluation, tuning and tracing in SQL Server, and migrating from SIFT to NCCI.
tier: official
language: en
system: platform
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-09T01:05:00.590Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 53690057a4e5507f9059c6fc0f8c63dc2a99bdaa42ef7a893d647f573684871c
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migrating-from-sift-to-ncci
    title: Migrating from SIFT to Nonclustered Columnstore Indexes (NCCIs)
    date: "2022-01-28"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ncci-tuning-and-tracing
    title: NCCI Tuning and Tracing
    date: "2022-01-28"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ncci-overview
    title: Nonclustered Columnstore Indexes (NCCI)
    date: "2022-01-28"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ncci-performance
    title: Nonclustered Columnstore Indexes (NCCI) and Performance
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ncci-and-sql-server
    title: Nonclustered Columnstore Indexes (NCCIs) and SQL Server
    date: "2022-01-28"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sift-and-sql-server
    title: SIFT and SQL Server
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sift-performance
    title: SIFT Index Performance and Maintenance
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sift-technology
    title: SumIndexField Technology (SIFT)
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sift-tuning-and-tracing
    title: Tuning and Tracing
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migrating-from-sift-to-ncci
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ncci-tuning-and-tracing
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ncci-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ncci-performance
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ncci-and-sql-server
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sift-and-sql-server
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sift-performance
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sift-technology
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sift-tuning-and-tracing
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language/tables-and-data
  localizations: []
  videos:
    - video/1x3QyBX3swg
    - video/bVPFIhkvZEA
    - video/qABlX4AL3GM
    - video/Sh3ySQSTw-o
  posts:
    - post/aardvarklabs-blog/4056
    - post/demiliani-com/12836
    - post/duiliotacconi-com/2201
    - post/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-483274250682537951--01a78739b7
    - post/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-3728891053687741480--7cb5bca9a9
    - post/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-5876765753602227342--dc85fd75c1
    - post/stefanmaron-com/https-stefanmaron-com-posts-planning-table-indexes-bc-performance--d30e727e97
    - post/yzhums-com/76518
  guidelines: []
  changes:
    - change/bcapps/13952
    - change/bcapps/13953
    - change/bcquality/226
learn_toc_path:
  - Development
  - Programming in the AL language
  - Tables and data
  - Indexing data for performance
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language/tables-and-data
children: []
coverage:
  learn: 9
  code: 0
  video: 4
  blog: 8
  guideline: 0
bc_forms: []
member_hash: 35d16713950930e7d6df2a51e27b0d618b69b36f632ac1361932d9d0e629cddb
narrative: generated
---

# Indexing data for performance

> Indexing data for performance covers SumIndexField Technology (SIFT) and Nonclustered Columnstore Indexes (NCCI) in Business Central. It answers questions about fast sum calculations on numeric columns, FlowField optimization, SIFT maintenance costs, NCCI evaluation, tuning and tracing in SQL Server, and migrating from SIFT to NCCI.

Path: [Development](../../../development.md) > [Programming in the AL language](../../programming-in-the-al-language.md) > [Tables and data](../tables-and-data.md) > Indexing data for performance · tier official · system platform · narrative **unreviewed** (model text not yet checked)

## Overview

This section describes two ways to speed up aggregate calculations, such as sums behind FlowFields, on large tables. SIFT uses SumIndexFields tied to keys, which SQL Server implements as indexed views. NCCI uses the SQL Server nonclustered columnstore feature for analytical queries and is presented as having lower maintenance overhead and less database locking than SIFT keys.

The pages fit together in two tracks. The SIFT track includes the SIFT overview, SIFT and SQL Server, SIFT Index Performance and Maintenance, and Tuning and Tracing. The NCCI track includes the NCCI overview, NCCI and SQL Server, NCCI and Performance, NCCI Tuning and Tracing, and the migration guide.

Start with the SIFT and NCCI overview pages to understand the two approaches. Then read the performance pages to weigh costs and benefits. Use the migration page when you want to replace SIFT indexes on custom tables with NCCI.

## Key points

- SIFT uses SumIndexFields on keys, backed by SQL Server indexed views with GROUP BY, to speed up sums on numeric columns and FlowFields.
- Each maintained SIFT index adds update costs and can cause locking conflicts, so design keys and fields around actual query filters.
- The MaintainSIFTIndex property controls whether a SIFT index is maintained, and it is part of the SIFT tuning guidance.
- SIFT indexes also help Count and Average FlowField calculations.
- NCCIs speed up sums on decimal, integer, and biginteger columns in large tables.
- NCCI in Business Central uses the SQL Server feature for analytical queries, excludes BLOBs, and reduces locking and maintenance compared with SIFT keys.
- Evaluate NCCI effectiveness and test the workload for performance regressions before changing configuration.
- SQL Server tools such as the profiler support tuning and tracing for both SIFT and NCCI.

## Learn pages

- [Migrating from SIFT to Nonclustered Columnstore Indexes (NCCIs)](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migrating-from-sift-to-ncci): Explains how you can change from using SIFT keys to nonclustered columnstore indexes in Business Central tables.
- [NCCI Tuning and Tracing](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ncci-tuning-and-tracing): Explains how to tune and trace nonclustered columnstore indexes in Business Central.
- [Nonclustered Columnstore Indexes (NCCI)](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ncci-overview): Provides an introduction to nonclustered columnstore indexes in Business Central.
- [Nonclustered Columnstore Indexes (NCCI) and Performance](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ncci-performance): Evaluate nonclustered columnstore index performance in Business Central, choose indexed fields, and test the tradeoffs before replacing SIFT indexes.
- [Nonclustered Columnstore Indexes (NCCIs) and SQL Server](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ncci-and-sql-server): Explains how nonclustered columnstore indexes in Business Central tables work with SQL Server.
- [SIFT and SQL Server](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sift-and-sql-server): Explains how SIFT in Business Central tables work with SQL Server.
- [SIFT Index Performance and Maintenance](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sift-performance): Plan SIFT indexes to balance fast FlowField calculations against write costs, choose useful key fields, and test the performance of your changes.
- [SumIndexField Technology (SIFT)](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sift-technology): Provides an introduction to SIFT indexes in Business Central.
- [Tuning and Tracing](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sift-tuning-and-tracing): Explains how to tune and trace SIFT indexes in Business Central.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#13952 Add key on Email Message Attachment Data to speed up email deletion](../../../../../changes/bcapps/13952.md) (code change): "Adds an index on the Data media field to avoid full table scans"
- [#13953 Add key on Email Message Attachment Data to speed up email deletion (backport to releases/29.x)](../../../../../changes/bcapps/13953.md) (code change): "A database key was added to the Data field of the Email Message Attachment table"
- [#226 Performance knowledge: justify low-selectivity fields in key columns](../../../../../changes/bcquality/226.md) (code change): "low-selectivity fields in table keys requiring evidence such as filtered reads"
- [Smarter Keys, Better Performance: Exploring Business Central v29 Index Updates](../../../../../posts/aardvarklabs-blog/4056.md) (community post): "administrators to manage indexes and SIFT keys directly through the Index Management page"
- [Dynamics 365 Business Central: use sequential GUIDs when possible.](../../../../../posts/demiliani-com/12836.md) (community post): "Sequential GUIDs provide significant performance advantages over random GUIDs"
- [Debunking Myths related to Table Structure in Dynamics 365 Business Central 2026 Wave 2](../../../../../posts/duiliotacconi-com/2201.md) (community post): "The 8KB SQL Server limit applies only to primitive data types"
- [BC 29 lets a single index span base table and table extension fields](../../../../../posts/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-483274250682537951--01a78739b7.md) (community post): "Business Central 29 allows table extension keys to span both base table and extension fields in a single index"
- [Business Central 2026 Release Wave 2: Turn SIFT Indexes On or Off](../../../../../posts/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-3728891053687741480--7cb5bca9a9.md) (community post): "SIFT indexes maintain pre-calculated aggregate information using SQL indexed views"
- [Business Central 29.0: Major Change to Table Extensions and SQL Storage.](../../../../../posts/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-5876765753602227342--dc85fd75c1.md) (community post): "cross-table indexes, can improve query performance"
- [Planning Table Indexes for the Best Performance](../../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-planning-table-indexes-bc-performance--d30e727e97.md) (community post): "table indexes in Business Central: clustered and non-clustered indexes, covering indexes"
- [Business Central 2026 release wave 2 (BC29): AL developers can turn indexes on/off in AL code](../../../../../posts/yzhums-com/76518.md) (community post): "AL developers can now programmatically enable and disable database indexes"
- [Microsoft presents: Index management](../../../../../videos/1x3QyBX3swg.md) (video): "Index management; sql server indexes; storage optimization; index usage statistics"
- [Business Central: Turn SIFT Indexes on or Off](../../../../../videos/bVPFIhkvZEA.md) (video): "Turn SIFT Indexes on or off from Business Central client"
- [Business Central 29.0: Major Change to Table Extensions & SQL.](../../../../../videos/qABlX4AL3GM.md) (video): "Unified table storage for extensions; Cross-field indexes spanning base and extension tables"
- [What's new: Server and Database (2026 release wave 2)](../../../../../videos/Sh3ySQSTw-o.md) (video): "Runtime-controlled index enablement; Cross-table indexes"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
