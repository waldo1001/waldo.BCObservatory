---
id: topic/dev-itpro/development/data-analytics-and-reporting
type: topic
title: Data analytics and reporting
summary: Data analytics and reporting in Business Central covers data analysis mode on lists and queries, query objects, Excel report layouts, and Power BI integration and embedding. It answers questions about choosing an analysis approach, building Excel layouts, exposing data through queries, and embedding Power BI reports in pages.
tier: official
language: en
system: reporting
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-18T01:07:23.613Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 041c0babe444c43931ba5b89ffc91d2d47762ebb3a033c9bcdf49ca01f594850
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/analysis-mode
    title: Analyze list page and query data using data analysis
    date: "2026-12-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reporting-options-overview
    title: Analyzing, pivoting, and sharing data in Business Central
    date: "2024-02-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-excel-report-layouts
    title: Create Excel Report Layouts in Business Central
    date: "2026-11-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-howto-excel-report-layout
    title: Creating an Excel layout report
    date: "2025-03-13"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-power-bi-report-parts
    title: Embed Power BI reports in pages
    date: "2025-05-12"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/admin-powerbi
    title: Introduction to Business Central and Power BI
    date: "2026-06-17"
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
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/analysis-mode
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reporting-options-overview
    - https://learn.microsoft.com/dynamics365/business-central/ui-excel-report-layouts
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-howto-excel-report-layout
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-power-bi-report-parts
    - https://learn.microsoft.com/dynamics365/business-central/admin-powerbi
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-overview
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
    - object/page/6316
    - object/page/6317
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
    - object/page/9660
    - object/page/9662
  features: []
  topics:
    - topic/dev-itpro/development
  localizations: []
  videos:
    - video/6dEZQlmBlyI
    - video/jqVt0hYDfz0
    - video/mnxOSl1Y9PI
  posts: []
  guidelines: []
learn_toc_path:
  - Development
  - Data analytics and reporting
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development
children: []
coverage:
  learn: 7
  code: 28
  video: 3
  blog: 0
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
  - 6316
  - 6317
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
  - 9660
  - 9662
member_hash: e697587d1818c505736d570405bafb81e35b187cc4d1c0f4ff8e040c993ebee3
narrative: generated
---

# Data analytics and reporting

> Data analytics and reporting in Business Central covers data analysis mode on lists and queries, query objects, Excel report layouts, and Power BI integration and embedding. It answers questions about choosing an analysis approach, building Excel layouts, exposing data through queries, and embedding Power BI reports in pages.

Path: [Development](../development.md) > Data analytics and reporting · tier official · system reporting · narrative **unreviewed** (model text not yet checked)

## Overview

This section groups the ways to analyze and report on Business Central data. An overview page compares the options by organizational role: Power BI, data analysis on lists and queries, Excel with APIs (Power Query and PowerPivot), and report objects with Excel layouts. Start there to pick an approach.
Several pages cover in-product and developer options. Data analysis mode lets users pivot and filter list page and query data without changing the data or page layout. Query objects combine data from one or more tables, and can be normal queries for client display and analysis or API queries for read-only web service endpoints. Two pages cover Excel report layouts: one on creating them with formulas, PivotTables and PivotCharts, and one on the data contract, system worksheets, translations and drillthrough.
Power BI is covered by an introduction (apps, Power BI Desktop, dataflows and datamarts, the Power Query connector, API pages and OData) and a developer page on embedding reports in Business Central pages with the Power BI embed framework.

## Key points

- The overview page maps analysis options to roles: Power BI, data analysis mode, Excel with APIs, and reports with Excel layouts.
- Data analysis mode offers a Columns pane, analysis filters, row groups, pivot mode and date hierarchies, and does not change underlying data or page layout.
- Query objects come in two types: normal queries for client display and analysis, and API queries for read-only web service endpoints.
- Queries support filtering with SetFilter and SetRange, aggregation (sums and averages), and grouping.
- Excel report layouts use formulas, PivotTables, PivotCharts, multiple worksheets, worksheet protection and sensitivity labels.
- Building an Excel layout involves the Excel layout data contract, ExcelLayoutMultipleDataSheets, system worksheets, named formulas, translation support and drillthrough.
- Power BI integration exposes data through API pages and OData, and also covers the Power Query connector, dataflows and datamarts.
- Embedding Power BI uses pages such as Power BI Embedded Report Part and Power BI Element Addin Host, with SetCurrentListSelection and SetPageContext for page context.

## Learn pages

- [Analyze list page and query data using data analysis](https://learn.microsoft.com/dynamics365/business-central/analysis-mode): Learn how to analyze list and query data in Business Central, configure analysis views, and bookmark a view to reopen its updated configuration.
- [Analyzing, pivoting, and sharing data in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reporting-options-overview): Introducing the options you have for creating Business Central reports that analyze, pivot, and share data.
- [Create Excel Report Layouts in Business Central](https://learn.microsoft.com/dynamics365/business-central/ui-excel-report-layouts): Learn how to create and import Excel report layouts in Business Central, configure data sheets, and preserve the dataset structure in your workbook.
- [Creating an Excel layout report](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-howto-excel-report-layout): Learn how to create an Excel layout report.
  - In the observatory: [Report 5050 "Contact - List"](../../../objects/report/5050.md)
- [Embed Power BI reports in pages](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-power-bi-report-parts): Explains how to display Power BI reports on pages in Business Central
  - In the observatory: [Page 6323 "Power BI Element Card"](../../../objects/page/6323.md), [Page 6324 "Power BI Element Addin Host"](../../../objects/page/6324.md), [Page 6325 "Power BI Embedded Report Part"](../../../objects/page/6325.md), [Page 6327 "Power BI Embed Setup Wizard"](../../../objects/page/6327.md), [Table 6312 "Power BI Displayed Element"](../../../objects/table/6312.md), [Table 6314 "Power BI Context Settings"](../../../objects/table/6314.md)
- [Introduction to Business Central and Power BI](https://learn.microsoft.com/dynamics365/business-central/admin-powerbi): Get an overview of using Power BI to get insights from your Business Central data.
- [Query Objects in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-overview): Choose normal or API query objects in Business Central. Learn how to filter results, read rows in AL, publish endpoints, and export data.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Use Data from a Report inside your Spreadsheet with Business Central (Advanced Spreadsheets)](../../../videos/6dEZQlmBlyI.md) (video): "Report Region in Advanced Spreadsheets; Query Region; Chart Creation"
- [What's Cooking in Business Central: Delivering Analysis Views in AL Extensions](../../../videos/jqVt0hYDfz0.md) (video): "Delivering Analysis Views in AL Extensions. Topics: analysis views; al extensions"
- [What's New: Key Updates in our Learning Content (documentation) For Developers (2024 release wave 1)](../../../videos/mnxOSl1Y9PI.md) (video): "data analytics; reporting; error handling; troubleshooting; background processing"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 16 "Chart of Accounts"](../../../objects/page/16.md) · on [Table 15 "G/L Account"](../../../objects/table/15.md)
- [Page 22 "Customer List"](../../../objects/page/22.md) · captioned "Customers" · on [Table 18 "Customer"](../../../objects/table/18.md)
- [Page 25 "Customer Ledger Entries"](../../../objects/page/25.md) · on [Table 21 "Cust. Ledger Entry"](../../../objects/table/21.md)
- [Page 26 "Vendor Card"](../../../objects/page/26.md) · on [Table 23 "Vendor"](../../../objects/table/23.md)
- [Page 27 "Vendor List"](../../../objects/page/27.md) · captioned "Vendors" · on [Table 23 "Vendor"](../../../objects/table/23.md)
- [Page 31 "Item List"](../../../objects/page/31.md) · captioned "Items" · on [Table 27 "Item"](../../../objects/table/27.md)
- [Page 143 "Posted Sales Invoices"](../../../objects/page/143.md) · on [Table 112 "Sales Invoice Header"](../../../objects/table/112.md)
- [Page 144 "Posted Sales Credit Memos"](../../../objects/page/144.md) · on [Table 114 "Sales Cr.Memo Header"](../../../objects/table/114.md)
- [Page 456 "No. Series"](../../../objects/page/456.md) · on [Table 308 "No. Series"](../../../objects/table/308.md)
- [Page 457 "No. Series Lines"](../../../objects/page/457.md) · on [Table 309 "No. Series Line"](../../../objects/table/309.md)
- [Page 458 "No. Series Relationships"](../../../objects/page/458.md) · on [Table 310 "No. Series Relationship"](../../../objects/table/310.md)
- [Page 459 "Sales & Receivables Setup"](../../../objects/page/459.md) · on [Table 311 "Sales & Receivables Setup"](../../../objects/table/311.md)
- [Page 460 "Purchases & Payables Setup"](../../../objects/page/460.md) · on [Table 312 "Purchases & Payables Setup"](../../../objects/table/312.md)
- [Page 461 "Inventory Setup"](../../../objects/page/461.md) · on [Table 313 "Inventory Setup"](../../../objects/table/313.md)
- [Page 6316 "Sustainability Report Power BI"](../../../objects/page/6316.md) · captioned "Sustainability Report (Power BI)"
- [Page 6317 "To Net Zero Carbon Power BI"](../../../objects/page/6317.md) · captioned "Journey to Net Zero Carbon (Power BI)"
- [Page 9300 "Sales Quotes"](../../../objects/page/9300.md) · on [Table 36 "Sales Header"](../../../objects/table/36.md)
- [Page 9301 "Sales Invoice List"](../../../objects/page/9301.md) · captioned "Sales Invoices" · on [Table 36 "Sales Header"](../../../objects/table/36.md)
- [Page 9303 "Blanket Sales Orders"](../../../objects/page/9303.md) · on [Table 36 "Sales Header"](../../../objects/table/36.md)
- [Page 9304 "Sales Return Order List"](../../../objects/page/9304.md) · captioned "Sales Return Orders" · on [Table 36 "Sales Header"](../../../objects/table/36.md)
- [Page 9305 "Sales Order List"](../../../objects/page/9305.md) · captioned "Sales Orders" · on [Table 36 "Sales Header"](../../../objects/table/36.md)
- [Page 9306 "Purchase Quotes"](../../../objects/page/9306.md) · on [Table 38 "Purchase Header"](../../../objects/table/38.md)
- [Page 9307 "Purchase Order List"](../../../objects/page/9307.md) · captioned "Purchase Orders" · on [Table 38 "Purchase Header"](../../../objects/table/38.md)
- [Page 9309 "Purchase Credit Memos"](../../../objects/page/9309.md) · on [Table 38 "Purchase Header"](../../../objects/table/38.md)
- [Page 9310 "Blanket Purchase Orders"](../../../objects/page/9310.md) · on [Table 38 "Purchase Header"](../../../objects/table/38.md)
- [Page 9311 "Purchase Return Order List"](../../../objects/page/9311.md) · captioned "Purchase Return Orders" · on [Table 38 "Purchase Header"](../../../objects/table/38.md)
- [Page 9660 "Report Layouts"](../../../objects/page/9660.md)
- [Page 9662 "Report Layout New Dialog"](../../../objects/page/9662.md) · captioned "Add New Layout for a Report"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
