---
id: topic/dev-itpro/development/programming-in-the-al-language/tables-and-data/using-query-objects
type: topic
title: Using Query objects
summary: "Query objects in AL for Business Central: defining dataitems and columns, joining tables, filtering, aggregating, extracting date parts, reading results in code, and analyzing query data in the client. It answers how-to questions on building and using queries instead of nested record loops."
tier: official
language: en
system: reporting
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-11T01:08:04.134Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 219d0e035886c47d3e267587ec3cdced315e3c8df60b69a7630e116a26d45100
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-accessing-columns
    title: Accessing Columns of a Query Dataset
    date: "2024-04-29"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-totals-grouping
    title: Aggregating data in query objects
    date: "2024-05-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/analysis-mode
    title: Analyze list page and query data using data analysis
    date: "2026-09-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-filters
    title: Filtering in Query objects
    date: "2024-06-20"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-links-joins
    title: Query Data Item Links and Joins in Business Central
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-object
    title: Query object
    date: "2024-11-22"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-overview
    title: Query Objects in Business Central
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-retrieve-date-data
    title: Retrieving Date Data in Queries
    date: "2025-09-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-using-instead-record-variables
    title: Using Queries Instead of Record Variables
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-accessing-columns
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-totals-grouping
    - https://learn.microsoft.com/dynamics365/business-central/analysis-mode
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-filters
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-links-joins
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-object
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-retrieve-date-data
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-using-instead-record-variables
  objects:
    - object/page/16
    - object/page/22
    - object/page/25
    - object/page/26
    - object/page/27
    - object/page/31
    - object/page/143
    - object/page/144
    - object/page/456
    - object/page/457
    - object/page/458
    - object/page/459
    - object/page/460
    - object/page/461
    - object/page/9300
    - object/page/9301
    - object/page/9303
    - object/page/9304
    - object/page/9305
    - object/page/9306
    - object/page/9307
    - object/page/9309
    - object/page/9310
    - object/page/9311
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language/tables-and-data
  localizations: []
  videos:
    - video/c3paEbmDNmM
  posts:
    - post/aardvarklabs-blog/1822
    - post/aardvarklabs-blog/2017
    - post/yzhums-com/68075
    - post/yzhums-com/75265
  guidelines: []
learn_toc_path:
  - Development
  - Programming in the AL language
  - Tables and data
  - Using Query objects
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language/tables-and-data
children: []
coverage:
  learn: 9
  code: 24
  video: 1
  blog: 4
  guideline: 0
bc_forms:
  - 16
  - 22
  - 25
  - 26
  - 27
  - 31
  - 143
  - 144
  - 456
  - 457
  - 458
  - 459
  - 460
  - 461
  - 9300
  - 9301
  - 9303
  - 9304
  - 9305
  - 9306
  - 9307
  - 9309
  - 9310
  - 9311
member_hash: bd530fa515b2e844edca443bf15082908e36d7021b42546a0dfcd7a308da2c55
narrative: generated
---

# Using Query objects

> Query objects in AL for Business Central: defining dataitems and columns, joining tables, filtering, aggregating, extracting date parts, reading results in code, and analyzing query data in the client. It answers how-to questions on building and using queries instead of nested record loops.

Path: [Development](../../../development.md) > [Programming in the AL language](../../programming-in-the-al-language.md) > [Tables and data](../tables-and-data.md) > Using Query objects · tier official · system reporting · narrative **unreviewed** (model text not yet checked)

## Overview

Query objects retrieve and combine data from one or more tables into rows and columns. They come in two kinds: normal queries, used for client display and analysis, and API queries, which expose read-only web service endpoints. The section starts with the overview pages "Query Objects in Business Central" and "Query object", which cover the structure and discoverability properties such as UsageCategory, AboutTitle, AboutText and ContextSensitiveHelpPage.
The other pages cover one task each. Data item links and joins combine tables with DataItemLink and SqlJoinType. Filtering restricts results. Aggregation uses the Method property for sum, average, min, max and count with grouping. A separate page covers Day, Month and Year methods for date columns. In code, you open and read a query and then take column values from the current row. A comparison page shows queries replacing nested record loops.
For users rather than developers, the data analysis page explains how to analyze list page and query data interactively, with no report needed. A practical order is: read the overview, build joins and filters, add aggregation, then read the dataset in AL or analyze it in the client.

## Key points

- Two query types: normal queries for client display and analysis, and API queries for read-only web service endpoints.
- Joins use the DataItemLink and SqlJoinType properties, with inner, left outer, right outer, full outer and cross joins.
- Filtering works through the DataItemTableFilter property, the ColumnFilter property, filter rows, and the SetFilter and SetRange methods.
- Aggregation uses the column Method property (Sum, Average, Min, Max, Count) across grouped records.
- Day, Month and Year methods extract date parts from Date and DateTime fields. The page mentions versions 26 and 27 and UTC conversion for DateTime.
- After opening and reading a query, column values come from the current active row.
- Queries can replace nested record loops for reading and summarizing data from several tables. The page covers TopNumberOfRows and performance.
- The data analysis feature offers a columns pane, filters, row groups, pivot mode, date hierarchies and bookmarks to the Role Center. It is listed under 2026 release wave 2.

## Learn pages

- [Accessing Columns of a Query Dataset](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-accessing-columns)
- [Aggregating data in query objects](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-totals-grouping): Do calculations on the fields of a column and return the calculated value in the dataset. Know the Dynamics NAV Total methods for running queries.
- [Analyze list page and query data using data analysis](https://learn.microsoft.com/dynamics365/business-central/analysis-mode): Learn how to use the analysis mode in Business Central to analyze data.
- [Filtering in Query objects](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-filters): Specify filters in a query to restrict the data in the resulting dataset. A filter applies conditions on fields in a table associated with the query.
- [Query Data Item Links and Joins in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-links-joins): Link and join data items in Business Central AL queries, compare five join types, and understand their datasets with SQL examples.
- [Query object](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-object): Description of the AL query object.
  - In the observatory: [Query 100 "Top Customer Overview"](../../../../../objects/query/100.md)
- [Query Objects in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-overview): Choose normal or API query objects in Business Central. Learn how to filter results, read rows in AL, publish endpoints, and export data.
- [Retrieving Date Data in Queries](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-retrieve-date-data): Learn how to retrieve year, month, or day from date fields in query results. Discover setup steps, examples, and best practices.
- [Using Queries Instead of Record Variables](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-using-instead-record-variables): Learn how to replace nested record reads with a query in Business Central while preserving filters, grouped quantities, sort order, and row limits.
  - In the observatory: [Table 27 "Item"](../../../../../objects/table/27.md), [Table 32 "Item Ledger Entry"](../../../../../objects/table/32.md)

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Business Central Queries: Simplifying Complex Data](../../../../../posts/aardvarklabs-blog/1822.md) (community post): "Query objects let AL developers combine and filter data from several tables"
- [Step-by-Step Guide to Business Central API Queries](../../../../../posts/aardvarklabs-blog/2017.md) (community post): "Query objects configured with API settings APIGroup, APIPublisher, APIVersion"
- [Business Central 2025 wave 2 (BC27): Date methods behavior on blank Date and DataTime fields when retrieving date data in queries](../../../../../posts/yzhums-com/68075.md) (community post): "how date methods return values for blank Date and DateTime fields in queries"
- [Dynamics 365 Business Central Blog Series: Query Object Examples & Use Cases](../../../../../posts/yzhums-com/75265.md) (community post): "Query objects combine data from multiple tables into unified datasets"
- [What's New: Server and Database - New Reporting Capabilities (2023 release wave 2)](../../../../../videos/c3paEbmDNmM.md) (video): "Data Analysis on Queries; Server-Side Analysis Views on Queries"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 16 "Chart of Accounts"](../../../../../objects/page/16.md) · on [Table 15 "G/L Account"](../../../../../objects/table/15.md)
- [Page 22 "Customer List"](../../../../../objects/page/22.md) · captioned "Customers" · on [Table 18 "Customer"](../../../../../objects/table/18.md)
- [Page 25 "Customer Ledger Entries"](../../../../../objects/page/25.md) · on [Table 21 "Cust. Ledger Entry"](../../../../../objects/table/21.md)
- [Page 26 "Vendor Card"](../../../../../objects/page/26.md) · on [Table 23 "Vendor"](../../../../../objects/table/23.md)
- [Page 27 "Vendor List"](../../../../../objects/page/27.md) · captioned "Vendors" · on [Table 23 "Vendor"](../../../../../objects/table/23.md)
- [Page 31 "Item List"](../../../../../objects/page/31.md) · captioned "Items" · on [Table 27 "Item"](../../../../../objects/table/27.md)
- [Page 143 "Posted Sales Invoices"](../../../../../objects/page/143.md) · on [Table 112 "Sales Invoice Header"](../../../../../objects/table/112.md)
- [Page 144 "Posted Sales Credit Memos"](../../../../../objects/page/144.md) · on [Table 114 "Sales Cr.Memo Header"](../../../../../objects/table/114.md)
- [Page 456 "No. Series"](../../../../../objects/page/456.md) · on [Table 308 "No. Series"](../../../../../objects/table/308.md)
- [Page 457 "No. Series Lines"](../../../../../objects/page/457.md) · on [Table 309 "No. Series Line"](../../../../../objects/table/309.md)
- [Page 458 "No. Series Relationships"](../../../../../objects/page/458.md) · on [Table 310 "No. Series Relationship"](../../../../../objects/table/310.md)
- [Page 459 "Sales & Receivables Setup"](../../../../../objects/page/459.md) · on [Table 311 "Sales & Receivables Setup"](../../../../../objects/table/311.md)
- [Page 460 "Purchases & Payables Setup"](../../../../../objects/page/460.md) · on [Table 312 "Purchases & Payables Setup"](../../../../../objects/table/312.md)
- [Page 461 "Inventory Setup"](../../../../../objects/page/461.md) · on [Table 313 "Inventory Setup"](../../../../../objects/table/313.md)
- [Page 9300 "Sales Quotes"](../../../../../objects/page/9300.md) · on [Table 36 "Sales Header"](../../../../../objects/table/36.md)
- [Page 9301 "Sales Invoice List"](../../../../../objects/page/9301.md) · captioned "Sales Invoices" · on [Table 36 "Sales Header"](../../../../../objects/table/36.md)
- [Page 9303 "Blanket Sales Orders"](../../../../../objects/page/9303.md) · on [Table 36 "Sales Header"](../../../../../objects/table/36.md)
- [Page 9304 "Sales Return Order List"](../../../../../objects/page/9304.md) · captioned "Sales Return Orders" · on [Table 36 "Sales Header"](../../../../../objects/table/36.md)
- [Page 9305 "Sales Order List"](../../../../../objects/page/9305.md) · captioned "Sales Orders" · on [Table 36 "Sales Header"](../../../../../objects/table/36.md)
- [Page 9306 "Purchase Quotes"](../../../../../objects/page/9306.md) · on [Table 38 "Purchase Header"](../../../../../objects/table/38.md)
- [Page 9307 "Purchase Order List"](../../../../../objects/page/9307.md) · captioned "Purchase Orders" · on [Table 38 "Purchase Header"](../../../../../objects/table/38.md)
- [Page 9309 "Purchase Credit Memos"](../../../../../objects/page/9309.md) · on [Table 38 "Purchase Header"](../../../../../objects/table/38.md)
- [Page 9310 "Blanket Purchase Orders"](../../../../../objects/page/9310.md) · on [Table 38 "Purchase Header"](../../../../../objects/table/38.md)
- [Page 9311 "Purchase Return Order List"](../../../../../objects/page/9311.md) · captioned "Purchase Return Orders" · on [Table 38 "Purchase Header"](../../../../../objects/table/38.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
