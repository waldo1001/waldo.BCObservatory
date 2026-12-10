---
id: topic/dev-itpro/business-central-on-premises/administration/configuring-business-central-database
type: topic
title: Configuring Business Central database
summary: "Configuring the Business Central database for on-premises deployments: SQL Server installation considerations, performance tuning, compatibility level, index management, table partitioning and compression, and read scale-out. It answers questions about how to set up and tune the SQL database behind Business Central."
tier: official
language: en
system: platform
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-10T01:08:29.588Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 8a6ba4bd8718efdf6afdeedf3d4baa610bb7f65f885f471014bb27f0f2344cde
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/database-read-scale-out-configuration
    title: Configuring a Database for Read Scale-Out
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/installation-considerations-for-microsoft-sql-server
    title: Installation considerations for Microsoft SQL Server and Business Central
    date: "2025-03-12"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/manage-indexes
    title: Manage database index usage
    date: "2026-08-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/optimize-sql-server-performance
    title: Optimizing SQL Server Performance with Business Central
    date: "2024-04-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/optimize-sql-set-compatibility-level
    title: Setting SQL Compatibility Level to Optimize Database Performance
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/using-sql-partitioning-and-compression
    title: Using Table Partitioning and Data Compression
    date: "2023-06-14"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/database-read-scale-out-configuration
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/installation-considerations-for-microsoft-sql-server
    - https://learn.microsoft.com/dynamics365/business-central/manage-indexes
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/optimize-sql-server-performance
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/optimize-sql-set-compatibility-level
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/using-sql-partitioning-and-compression
  objects:
    - object/page/8700
    - object/page/8705
    - object/page/9521
  features: []
  topics:
    - topic/dev-itpro/business-central-on-premises/administration
  localizations: []
  videos:
    - video/HixajKEd-A4
  posts:
    - post/demiliani-com/12820
    - post/yzhums-com/69079
  guidelines: []
learn_toc_path:
  - Business Central on-premises
  - Administration
  - Configuring Business Central database
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/business-central-on-premises/administration
children: []
coverage:
  learn: 6
  code: 3
  video: 1
  blog: 2
  guideline: 0
bc_forms:
  - 8700
  - 8705
  - 9521
member_hash: 9e9a5d8b688c1cfc28ccfa67c3f09a18394ddc46317f40a6f3627220fe3c2f3a
narrative: generated
---

# Configuring Business Central database

> Configuring the Business Central database for on-premises deployments: SQL Server installation considerations, performance tuning, compatibility level, index management, table partitioning and compression, and read scale-out. It answers questions about how to set up and tune the SQL database behind Business Central.

Path: [Business Central on-premises](../../business-central-on-premises.md) > [Administration](../administration.md) > Configuring Business Central database · tier official · system platform · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers the SQL Server side of an on-premises Business Central deployment. It starts with installation considerations such as disk partitioning, virus scanning, memory, TempDB, full-text search, MAXDOP, statistics and high availability, for both on-premises and Azure setups.

The remaining pages deal with tuning and scaling. One page gives an overview of SQL Server performance techniques, including data access patterns, table keys, bulk inserts, AL database methods, query objects, query hints, FlowFields troubleshooting and Query Store monitoring. Separate pages go deeper on setting the compatibility level, table partitioning and data compression, managing index usage per company, and configuring read scale-out with read-only replicas.

A sensible reading order is the installation considerations page, then the compatibility level page, then the performance overview. Move to indexes, partitioning and compression, or read scale-out when a specific performance or storage need arises.

## Key points

- Installation guidance covers disk partitioning, virus scanning, memory, TempDB, full-text search, MAXDOP settings, statistics management and high availability.
- Set the SQL database compatibility level to match the server version (140 for SQL Server 2017, 130 for SQL Server 2016) to get the latest optimization features.
- The performance overview covers table keys, bulk inserts, AL database methods, query objects, query hints, FlowFields troubleshooting and Query Store monitoring.
- Index usage can be managed per company: view usage statistics and storage size, and turn nonessential indexes off to improve write performance.
- Unique indexes and primary keys are protected and cannot be disabled.
- Table partitioning and data compression are supported for on-premises databases to improve manageability and query performance and reduce storage; the CompressionType property is involved.
- Read scale-out uses read-only replicas and needs checks for Azure SQL Database or SQL Server support plus server instance configuration.

## Learn pages

- [Configuring a Database for Read Scale-Out](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/database-read-scale-out-configuration): Get tips for how to make your on-premises database ready for read scale-out.
  - Status: Read scale-out is automatically enabled on Business Central Online databases.
  - Prerequisite: On-premises Business Central must determine if database supports read scale-out before enabling.
  - Step: For Azure SQL Database, check performance tier for read scale-out support and enable if available.
  - Step: For SQL Server, configure read-only routing for Always On availability group.
  - Step: Enable SQL read-only replica support on the Server instance.
- [Installation considerations for Microsoft SQL Server and Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/installation-considerations-for-microsoft-sql-server): Learn about the requirements for installing and configuring Microsoft SQL Server to work with Business Central.
- [Manage database index usage](https://learn.microsoft.com/dynamics365/business-central/manage-indexes): Learn how to manage database indexes in Business Central to optimize performance, reduce storage costs, and improve write operations with enhanced tools.
- [Optimizing SQL Server Performance with Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/optimize-sql-server-performance): Describes how to optimize performance when accessing data from the SQL Server database.
  - Article provides guidance on optimizing SQL Server performance for Business Central data access
  - Topics covered include SQL compatibility level, data access patterns, table keys, bulk inserts, and query optimization
  - Azure SQL Database and Azure SQL Managed Instance offer monitoring tools and performance tuning capabilities
  - Query Store and Event Log can be used to monitor and troubleshoot long-running SQL queries
  - Read Scale-Out feature improves performance by distributing read operations across replicas
  - SmartSQL can be disabled to troubleshoot performance issues with queries involving FlowFields
- [Setting SQL Compatibility Level to Optimize Database Performance](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/optimize-sql-set-compatibility-level): Enable query optimizer features in a database by setting the compatibility level
  - Database running on Azure SQL Database or SQL Server 2016 and later should have compatibility level set to match database server.
  - Setting compatibility level equips database with latest optimization features; demo databases default to SQL Server 2014 compatibility.
  - Step: Change compatibility level using SQL Server Management Studio by opening database properties Options page or running ALTER DATABASE statement.
  - Compatibility level 140 sets database compatible with SQL Server 2017; level 130 with SQL Server 2016 and Azure SQL Database.
  - Limit: Azure SQL Database compatibility level is subject to change; refer to Azure documentation for latest supported level.
- [Using Table Partitioning and Data Compression](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/using-sql-partitioning-and-compression): Learn how to use table partitioning and data compression to improve data access performance in Business Central online.
  - Table partitioning divides large tables across filegroups for faster maintenance, improved queries, and better performance via partition elimination.
  - Prerequisite: Partitioning field must be included in the table's primary key in AL code; partitioning is configured in SQL Server after table publication.
  - Limit: Primary key fields cannot be added after an extension publishes to production; partitioning is limited to new extensions or existing ones with partitioning fields already in primary keys.
  - Compression reduces table size and improves I/O-intensive workload performance; CompressionType property lets you set Row, Page, or Unspecified compression.
  - In Business Central online, tables are compressed using Page compression by default.
  - Partitioning and compression can be combined for flexible data archiving on historical partitions without CPU overhead on active parts.

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Dynamics 365 Business Central on-premises and SQL Server 2025.](../../../../posts/demiliani-com/12820.md) (community post): "SQL Server 2025 Standard Edition raises limits to 32 CPU cores and 256 GB RAM"
- [Information sharing: SQL Server 2025 is now GA – Business Central to Support it in 2026 Release Wave 1 (BC28)](../../../../posts/yzhums-com/69079.md) (community post): "Business Central 2026 release wave 1 (BC28) will support SQL Server 2025"
- [What's new: Match Production Database Configuration (2026 release wave 2)](../../../../videos/HixajKEd-A4.md) (video): "sandbox configuration; production database matching; admin center; environment management"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 8700 "Table Information"](../../../../objects/page/8700.md)
- [Page 8705 "Table Information Card"](../../../../objects/page/8705.md) · captioned "Index Management"
- [Page 9521 "Database Missing Indexes"](../../../../objects/page/9521.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
