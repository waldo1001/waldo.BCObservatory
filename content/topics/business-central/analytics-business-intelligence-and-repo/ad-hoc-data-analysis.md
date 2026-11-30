---
id: topic/business-central/analytics-business-intelligence-and-repo/ad-hoc-data-analysis
type: topic
title: Ad-hoc data analysis
summary: "Ad-hoc data analysis in Business Central covers ways to explore data beyond standard reports: sorting, searching, filtering, saved list views, Excel export and editing, the data analysis mode on lists and queries, and report dataset export. It answers how-to questions about each method."
tier: official
language: en
system: reporting
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-11-30T00:47:23.060Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 9c76ee25d54aafb74ffe79c5687eaed17a4ad0dddc49882bcb2034eff75be6ea
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/reports-adhoc-analysis
    title: Ad Hoc Data Analysis in Business Central
    date: "2026-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ad-hoc-data-analysis-by-functional-area
    title: Ad-Hoc Data Analysis by Functional Area
    date: "2026-11-10"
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
    url: https://learn.microsoft.com/dynamics365/business-central/report-analyze-excel
    title: Analyze Report Datasets with Excel and XML
    date: "2026-11-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-views
    title: Save and personalize List Views
    date: "2026-09-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-enter-criteria-filters
    title: Sort, search, and filter data in lists, reports, or XMLports
    date: "2026-06-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/across-work-with-excel
    title: View and Edit Business Central Data in Excel
    date: "2026-11-09"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/reports-adhoc-analysis
    - https://learn.microsoft.com/dynamics365/business-central/ad-hoc-data-analysis-by-functional-area
    - https://learn.microsoft.com/dynamics365/business-central/analysis-mode
    - https://learn.microsoft.com/dynamics365/business-central/report-analyze-excel
    - https://learn.microsoft.com/dynamics365/business-central/ui-views
    - https://learn.microsoft.com/dynamics365/business-central/ui-enter-criteria-filters
    - https://learn.microsoft.com/dynamics365/business-central/across-work-with-excel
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
    - object/page/1480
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
    - topic/business-central/analytics-business-intelligence-and-repo
  localizations: []
  videos:
    - video/Afv-r-eDt90
    - video/c3paEbmDNmM
    - video/Fk6kWTe3f2Y
    - video/H7R_m8Ue38g
    - video/ijaOx9sSfkw
    - video/N7RE_UVeH1c
    - video/PrGBqzTDsLw
    - video/qmLVKyHRhNc
    - video/Rh1AFX9A1x4
    - video/ZpzZ6El8GXY
  posts:
    - post/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-2404641747766690790--5e5cc51257
    - post/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-1316829649948552218--6073a47e72
    - post/thedynamicsexplorer-com/8821
    - post/thedynamicsexplorer-com/9995
    - post/thinkaboutit-be/7503
    - post/thinkaboutit-be/7537
    - post/thinkaboutit-be/7635
    - post/yzhums-com/62564
    - post/yzhums-com/65708
    - post/yzhums-com/69961
    - post/yzhums-com/71094
  guidelines: []
learn_toc_path:
  - Analytics, business intelligence, and reporting
  - Ad-hoc data analysis
toc_file: business-central/TOC.md
parent: topic/business-central/analytics-business-intelligence-and-repo
children: []
coverage:
  learn: 7
  code: 25
  video: 10
  blog: 11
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
  - 1480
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
member_hash: de044599812a6b0d108c6902394ae21eb6439d889201682a7c7925f172fe1d64
narrative: generated
---

# Ad-hoc data analysis

> Ad-hoc data analysis in Business Central covers ways to explore data beyond standard reports: sorting, searching, filtering, saved list views, Excel export and editing, the data analysis mode on lists and queries, and report dataset export. It answers how-to questions about each method.

Path: [Analytics, business intelligence, and reporting](../analytics-business-intelligence-and-repo.md) > Ad-hoc data analysis · tier official · system reporting · narrative **unreviewed** (model text not yet checked)

## Overview

Ad-hoc data analysis is the set of tools for looking at Business Central data without building or running a standard report. The methods range from simple (sort, search, filter) to interactive (data analysis mode with columns, grouping, and pivot) to external (Open in Excel, Edit in Excel, Copilot in Excel).

The pages fit together as a progression. Start with the overview page, "Ad Hoc Data Analysis in Business Central", which introduces each method. Then go to the page on sorting, searching, and filtering for the basics, followed by saved list views for reusing filter setups. The data analysis page covers analysis on list pages and queries, and the Excel page covers exporting or editing data there.

Developers and advanced users have a separate page on exporting report datasets to Excel or XML, which helps with diagnosing issues while creating or changing reports. The "by functional area" page is a hub that links to general analysis guidance and analytics resources.

## Key points

- Sorting and filtering supports ascending and descending sort, modern word-matching search, legacy exact-match search, and filter operators (>, <, =, <>, |, .., &, *, ?).
- Filter tokens such as %me, %user, %mycustomers, %myitems, and %myvendors are available for filters.
- List views are saved filter configurations that can be renamed, removed, personalized, and bookmarked on the Role Center.
- Data analysis mode on list pages and queries offers a Columns pane, an Analysis Filters pane, row groups, pivot mode, and date hierarchies, without running a report.
- In data analysis you can add fields from related tables and bookmark analysis views to your Role Center.
- Open in Excel and Edit in Excel export lists; Edit in Excel can publish changes back, and Copilot in Excel can help with data cleaning and preparation.
- Report datasets can be exported to Excel (data only) or XML, with a Report Metadata worksheet in Excel, to inspect data and diagnose report issues.

## Learn pages

- [Ad Hoc Data Analysis in Business Central](https://learn.microsoft.com/dynamics365/business-central/reports-adhoc-analysis): Find ways to analyze Business Central data beyond standard reports, including list filters, saved views, analysis mode, and exports to Excel.
- [Ad-Hoc Data Analysis by Functional Area](https://learn.microsoft.com/dynamics365/business-central/ad-hoc-data-analysis-by-functional-area): Find guidance for analyzing Business Central data by functional area, including finance, sales, purchasing, inventory, sustainability, and auditing.
- [Analyze list page and query data using data analysis](https://learn.microsoft.com/dynamics365/business-central/analysis-mode): Learn how to use the analysis mode in Business Central to analyze data.
- [Analyze Report Datasets with Excel and XML](https://learn.microsoft.com/dynamics365/business-central/report-analyze-excel): Learn how to export Business Central report datasets to Excel or XML, inspect raw report data, and give users permission to export datasets.
- [Save and personalize List Views](https://learn.microsoft.com/dynamics365/business-central/ui-views): Learn how to create your own views for filtered lists and how to save, rename, and manage those views.
- [Sort, search, and filter data in lists, reports, or XMLports](https://learn.microsoft.com/dynamics365/business-central/ui-enter-criteria-filters): Learn to work efficiently in lists by searching across your data, sorting columns, and refining results using filter symbols and keyboard shortcuts.
  - In the observatory: [Page 48 "Sales Orders"](../../../objects/page/48.md)
- [View and Edit Business Central Data in Excel](https://learn.microsoft.com/dynamics365/business-central/across-work-with-excel): Learn when to open Business Central lists in Excel for analysis and when to use the Excel add-in to edit records and publish your changes.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Analysis Mode killed half the Excel exports on your client's shared drive](../../../posts/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-2404641747766690790--5e5cc51257.md) (community post): "lets users group, filter, and pivot data on Business Central list pages"
- [Business Central v29: Use System Audit Fields in Analysis Mode and Profiles](../../../posts/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-1316829649948552218--6073a47e72.md) (community post): "System audit fields like System Created At, System Created By, System Modified At"
- [Dynamics GP to Business Central – How to Recreate the GL Summary Enquiry using G/L Account Balance, Analysis Mode or an Analysis View](../../../posts/thedynamicsexplorer-com/8821.md) (community post): "Analysis Mode with natural language in Copilot to view GL balances"
- [Dynamics GP to Business Central – The Arrival of Smartlist Features via “Add Fields from Related Tables in Analysis Mode”](../../../posts/thedynamicsexplorer-com/9995.md) (community post): "Add fields from related tables in Analysis mode after activating it"
- [How Do I: Analyze List Pages and Data Using Analysis Mode in Business Central](../../../posts/thinkaboutit-be/7503.md) (community post): "Analysis Mode is a built-in Business Central feature that lets users interactively explore list data"
- [How Do I: Replace Reports with Analysis Mode in Business Central](../../../posts/thinkaboutit-be/7537.md) (community post): "Analysis Mode works best for answering questions rather than producing"
- [Business Central Analytics: The Technology Is Not the Hard Part](../../../posts/thinkaboutit-be/7635.md) (community post): "Data Analysis mode, and APIs enable dashboards and insights, but adoption success"
- [Business Central 2025 wave 1 (BC26.2): Add fields/columns from related tables in analysis mode (No customization)](../../../posts/yzhums-com/62564.md) (community post): "add fields from related tables directly in analysis mode without customization"
- [Dynamics 365 Business Central: How to prevent users from adding fields/columns from related tables in analysis mode (Disable/Enable Add Related Fields)](../../../posts/yzhums-com/65708.md) (community post): "Analysis mode allows users to add fields from related tables for advanced data analysis"
- [Dynamics 365 Business Central: Comparing Years (Year-Over-Year) in Analysis Mode: A Simple 4-Step Guide](../../../posts/yzhums-com/69961.md) (community post): "Analysis Mode allows users to create pivot tables and analysis views on list pages"
- [Business Central 2026 release wave 1 (BC28): Support for packaging analysis views in extensions (Create analysis views via AL)](../../../posts/yzhums-com/71094.md) (community post): "Analysis views can now be packaged in AL extensions as .analysis.json files"
- [What's New: Enhanced Analysis Mode (2026 release wave 1)](../../../videos/Afv-r-eDt90.md) (video): "analysis mode; analysis views; al extensions; page extensions"
- [What's New: Server and Database - New Reporting Capabilities (2023 release wave 2)](../../../videos/c3paEbmDNmM.md) (video): "Data Analysis on Queries; Analysis views on queries"
- [Deploy Analysis Views with AL Code in Business Central 2026 Wave 1 (No Manual Setup)](../../../videos/Fk6kWTe3f2Y.md) (video): "Analysis views packaged in AL extensions; Copilot for Excel analysis design"
- [Business Central v29: System Audit Fields Now Available in Analysis Mode](../../../videos/H7R_m8Ue38g.md) (video): "System audit fields in profile customization; Audit fields in analysis mode"
- [What's Cooking in Business Central: Wanna Filter on Totals in Analysis Mode?](../../../videos/ijaOx9sSfkw.md) (video): "analysis mode; data analysis; filtering; totals; aggregated columns"
- [What's Cooking in Business Central: Wanna Export Data to Excel in Analysis Mode?](../../../videos/N7RE_UVeH1c.md) (video): "Excel Export via Right-Click; Excel Export via Data Analysis Tab Menu"
- [Profiling Your Customers](../../../videos/PrGBqzTDsLw.md) (video): "Teaching tips on query objects in analysis mode"
- [Introducing: Analyze Data on Lists and Queries (2023 release wave 2)](../../../videos/qmLVKyHRhNc.md) (video): "Analyze data on list pages; Analyze data on query objects"
- [What's New: Data Analysis (2025 release wave 1)](../../../videos/Rh1AFX9A1x4.md) (video): "analysis mode; related tables; data analysis; excel export; list pages"
- [What's new: Data Analysis (2026 release wave 2)](../../../videos/ZpzZ6El8GXY.md) (video): "System fields in analysis mode; Bookmark analysis tab"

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
- [Page 1480 "Excel Centralized Depl. Wizard"](../../../objects/page/1480.md) · captioned "Excel Add-in Centralized Deployment" · on [Table 1480 "Edit in Excel Settings"](../../../objects/table/1480.md)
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

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
