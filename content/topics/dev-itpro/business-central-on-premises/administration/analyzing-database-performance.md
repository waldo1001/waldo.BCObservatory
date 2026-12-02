---
id: topic/dev-itpro/business-central-on-premises/administration/analyzing-database-performance
type: topic
title: Analyzing database performance
summary: Analyzing database performance for Business Central on-premises covers how to find slow SQL queries using the Windows Event Log, Application Insights telemetry, and SQL Server Query Store. It answers questions about thresholds, where long-running queries are logged, and how to compare query plans.
tier: official
language: en
system: platform
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-02T01:09:01.079Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: e7c8d14da93d31efb7e1fef0f4a88673925aafbc69b216a6254718ea3494fbbf
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/monitor-long-running-sql-queries-event-log
    title: Monitoring Long-Running SQL Queries in the Event Log
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-query-performance-using-query-store
    title: "Troubleshooting: Using Query Store to Monitor Query Performance"
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-long-running-queries-using-event-log
    title: Using Event Log to Monitor Long-Running SQL Queries
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/monitor-long-running-sql-queries-event-log
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-query-performance-using-query-store
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-long-running-queries-using-event-log
  objects: []
  features: []
  topics:
    - topic/dev-itpro/business-central-on-premises/administration
  localizations: []
  videos:
    - video/IAacWsvav1E
    - video/snVsG69X-kw
  posts:
    - post/dvlprlife-com/https-www-dvlprlife-com-2026-06-weekly-review-business-central-al-development-may-24-30-2026--fa7b3b0afa
    - post/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-3728891053687741480--7cb5bca9a9
    - post/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-4052415603111434126--e2c225526c
    - post/yzhums-com/71379
  guidelines: []
learn_toc_path:
  - Business Central on-premises
  - Administration
  - Analyzing database performance
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/business-central-on-premises/administration
children: []
coverage:
  learn: 3
  code: 0
  video: 2
  blog: 4
  guideline: 0
bc_forms: []
member_hash: 058bea00d9eccf8163bca3e01c4821b017c920fc8cb8f73c78958b8eb65a9717
narrative: generated
---

# Analyzing database performance

> Analyzing database performance for Business Central on-premises covers how to find slow SQL queries using the Windows Event Log, Application Insights telemetry, and SQL Server Query Store. It answers questions about thresholds, where long-running queries are logged, and how to compare query plans.

Path: [Business Central on-premises](../../business-central-on-premises.md) > [Administration](../administration.md) > Analyzing database performance · tier official · system platform · narrative **unreviewed** (model text not yet checked)

## Overview

This section is for administrators who need to find and troubleshoot slow database operations in an on-premises Business Central deployment. It has three pages and no subtopics. Two pages deal with long-running SQL queries reported by the server, and one deals with the SQL Server Query Store.

Start with the Event Log pages. They explain how the server writes queries that exceed the SqlLongRunningThreshold setting (default 750 milliseconds) to the Application log in Event Viewer, with the AL call stack to show what triggered the query. The monitoring page adds how to set thresholds with Set-NAVServerConfiguration, including a separate threshold for Application Insights telemetry, and mentions version 29.

Use the Query Store page when you need history rather than single events. It captures query plans and runtime statistics, so you can spot plan changes and compare performance over time.

## Key points

- Long-running SQL queries are logged to the Windows Event Log Application log when they exceed SqlLongRunningThreshold (default 750 ms).
- Event entries include the SQL statement and the AL call stack, which helps find what caused the delay.
- SqlLongRunningThresholdForApplicationInsights sets the threshold for sending long-running query telemetry to Application Insights.
- Thresholds are changed with the Set-NAVServerConfiguration cmdlet.
- The monitoring page references version 29.
- Query Store is a SQL Server feature that keeps query history, plans, and runtime statistics.
- Query Store helps identify query plan changes and compare performance between periods.
- Use Event Log for spotting individual slow queries and Query Store for plan and trend analysis.

## Learn pages

- [Monitoring Long-Running SQL Queries in the Event Log](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/monitor-long-running-sql-queries-event-log): Monitor long-running SQL queries from Business Central Server in the Windows event log and Application Insights to investigate slow database operations.
  - SqlLongRunningThreshold setting controls when successful SQL queries are logged as long-running in Windows event log.
  - Status: In Business Central version 29, the default value of SqlLongRunningThreshold is 750 milliseconds.
  - SqlLongRunningThresholdForApplicationInsights controls the threshold for Application Insights telemetry, also defaulting to 750 ms.
  - Queries meeting or exceeding the threshold are logged with a warning in the event log.
  - Step: Use Set-NAVServerConfiguration cmdlet with -ApplyTo Memory parameter to change the threshold without restarting the server.
  - Long-running query delays can result from database locks or missing indexes.
- [Troubleshooting: Using Query Store to Monitor Query Performance](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-query-performance-using-query-store): Use SQL Server Query Store to troubleshoot query performance. The SQL Server Query Store feature provides insight on database query plan choice and performance.
  - SQL Server Query Store captures query history, compilation metrics, and runtime statistics aggregated over time intervals.
  - Status: Query Store available in SQL Server starting with version 2016 and Azure SQL Database.
  - Query Store helps identify queries with longest execution time, biggest IO reads, and other performance metrics.
  - Limit: Query Store retains history of aggregated metrics, not individual query execution logs.
- [Using Event Log to Monitor Long-Running SQL Queries](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-long-running-queries-using-event-log): Use Windows Event Viewer to investigate long-running SQL queries in Business Central and inspect SQL statements and AL call stacks for optimization.
  - Step: Open Event Viewer and navigate to Windows Logs > Application to view long-running SQL queries.
  - Default SqlLongRunningThreshold is 750 milliseconds; successful queries meeting or exceeding it appear as warnings.
  - Long-running queries involving explicit AL code execution include an AL call stack in the event log showing which method generated the query.
  - Long-running queries from GetPage calls or empty triggers may not include AL call stack since no explicit AL code is executed.
  - Event log includes Statement field with SQL statement and AL CallStack field showing the AL method call sequence.
  - In the observatory: [Table 2160 "Calendar Event"](../../../../objects/table/2160.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Weekly Review: Business Central AL Development – May 24–30, 2026](../../../../posts/dvlprlife-com/https-www-dvlprlife-com-2026-06-weekly-review-business-central-al-development-may-24-30-2026--fa7b3b0afa.md) (community post): "Index Management page uses SQL DMV queries to help decide which indexes to disable"
- [Business Central 2026 Release Wave 2: Turn SIFT Indexes On or Off](../../../../posts/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-3728891053687741480--7cb5bca9a9.md) (community post): "SIFT indexes maintain pre-calculated aggregate information using SQL indexed views"
- [Manage Database Index Usage in Business Central.](../../../../posts/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-4052415603111434126--e2c225526c.md) (community post): "manage database indexes directly from the client without SQL access"
- [Business Central 2026 release wave 1 (BC28): Manage database index usage and cost per company (View index and Turn off indexes)](../../../../posts/yzhums-com/71379.md) (community post): "view database index details in the UI and selectively disable non-unique indexes"
- [What's New: Enhanced Index Management (2026 release wave 1)](../../../../videos/IAacWsvav1E.md) (video): "index management; database performance; storage optimization"
- [Business Central Under the Hood episode 3: How Many Users Can Business Central Handle in the Cloud?](../../../../videos/snVsG69X-kw.md) (video): "Database locks page; Database missing indexes page"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
