---
id: topic/dev-itpro/development/programming-in-the-al-language/developing-reports
type: topic
title: Developing reports
summary: Developing reports in AL for Business Central covers report objects, datasets, layouts (Word, Excel, RDLC/RDL), request pages, extensions, substitution, obsoleting, telemetry, performance, troubleshooting and testing. It answers how to design, extend, format, expose, run and diagnose reports.
tier: official
language: en
system: development
review:
  state: reviewed
  by: opus
  at: "2026-12-08T01:05:57.495Z"
  flags: []
generated:
  at: "2026-12-15T01:01:40.444Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 636fd1becdd57c35ad97f6930660eca73bdde29a7c7a2e457c456e3036710afa
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-how-create-custom-report-layout
    title: (Obsolete) Create and Modify Custom Report Layouts
    date: "2026-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-how-import-and-export-report-layout
    title: (Obsolete) Import and Export Custom Report Layouts
    date: "2026-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-how-change-layout-currently-used-report
    title: (Obsolete) Set the Layout Used by a Report
    date: "2026-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-update-report-layouts
    title: (Obsolete) Update Custom Report Layouts
    date: "2026-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-menusuite-functionality
    title: Add pages and reports to Tell me
    date: "2025-05-15"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-add-barcodes
    title: Adding barcodes to reports
    date: "2021-04-06"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-fonts
    title: Available Fonts in Business Central
    date: "2026-11-12"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-barcode-fonts
    title: Barcode Fonts with Business Central Online
    date: "2021-10-29"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-howto-report-layout
    title: Creating a Word layout report
    date: "2026-12-04"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-howto-rdl-report-layout
    title: Creating an RDL layout report
    date: "2025-01-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-define-customer-vendor-document-layouts
    title: Define Document Layouts for Customers and Vendors
    date: "2026-11-10"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-multiple-report-layouts
    title: Defining multiple report layouts
    date: "2024-01-20"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-design-word-layouts-business-central-add-in
    title: Design Word Layouts with the Business Central Add-in
    date: "2026-11-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-custom-render
    title: Developing a Custom Report Render
    date: "2026-03-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-format-report-field-data
    title: Formatting field values in report datasets
    date: "2023-12-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-format-field-data
    title: Formatting the data in a field
    date: "2026-07-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-get-started-layouts
    title: Get started creating report layouts
    date: "2026-11-12"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-localization
    title: Localizing the report data formatting and caption strings
    date: "2023-01-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/reports-saving-reusing-settings
    title: Manage Saved Settings for Reports and Batch Jobs
    date: "2026-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-how-add-fields-word-report-layout
    title: Map Data Fields in Word Layouts
    date: "2026-11-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports-obsoletion
    title: Obsoleting reports
    date: "2025-03-13"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onafterdocumentprintready-event
    title: OnAfterDocumentPrintReady Event Reference
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onafterdocumentready-event
    title: OnAfterDocumentReady Event
    date: "2023-03-13"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onafterintermediatedocumentready-event
    title: OnAfterIntermediateDocumentReady Event
    date: "2023-03-10"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onaftersetupprinters-event
    title: OnAfterSetupPrinters Event Reference
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-oncustomdocumentmergerex-event
    title: OnCustomDocumentMergerEx event
    date: "2023-12-20"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ongetfilename-event
    title: OnGetFilename Event
    date: "2025-06-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-manage-report-layouts
    title: Report and document layouts overview
    date: "2026-09-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/report/report-data-type
    title: Report data type
    date: "2026-10-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-dataset
    title: Report dataset
    date: "2024-01-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-design-overview
    title: Report Design Overview
    date: "2023-12-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports-discoverability
    title: Report discoverability
    date: "2024-03-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-ext-example
    title: Report Extension Example
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-ext-object
    title: Report extension object
    date: "2024-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-reports-trace
    title: Report Generation Telemetry
    date: "2026-09-22"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-object
    title: Report object
    date: "2024-09-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-performance
    title: Report performance
    date: "2024-01-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/properties/devenv-report-properties
    title: Report Property Reference in AL
    date: "2026-10-01"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports-obsoletion
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-dataset
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-design-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-ext-example
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-ext-object
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-reports-trace
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-object
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-performance
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-substituting-reports
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-reports
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports-troubleshooting
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-request-pages-for-reports
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-walktrough-designing-reports-multiple-tables
  objects:
    - object/page/21
    - object/page/2650
    - object/page/2750
    - object/page/2752
    - object/page/2753
    - object/page/2754
    - object/page/8900
    - object/page/9650
    - object/page/9652
    - object/page/9660
    - object/page/9662
    - object/page/9666
    - object/page/9882
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language
    - topic/dev-itpro/development/programming-in-the-al-language/developing-reports/formatting-report-data
    - topic/dev-itpro/development/programming-in-the-al-language/developing-reports/report-layouts
    - topic/dev-itpro/development/programming-in-the-al-language/developing-reports/report-discoverability
    - topic/dev-itpro/development/programming-in-the-al-language/developing-reports/report-triggers-and-events
    - topic/dev-itpro/development/programming-in-the-al-language/developing-reports/how-users-work-with-reports
    - topic/dev-itpro/development/programming-in-the-al-language/developing-reports/al-language-reference-reports
  localizations: []
  videos:
    - video/hn92Al_x-s8
    - video/M1S2_bgLd3Q
    - video/W003w36Isto
  posts:
    - post/bccaptain-com-au/https-bccaptain-com-au-2026-11-22-bc-word-layout-mcp-2-1-0--f0536bec81
    - post/nataliekarolak-com/3995
    - post/nataliekarolak-com/4179
    - post/thinkaboutit-be/7181
    - post/thinkaboutit-be/8291
    - post/yzhums-com/62513
    - post/yzhums-com/63559
    - post/yzhums-com/65570
    - post/yzhums-com/66542
    - post/yzhums-com/69019
    - post/yzhums-com/69896
    - post/yzhums-com/70137
    - post/yzhums-com/70354
    - post/yzhums-com/70415
    - post/yzhums-com/74638
    - post/yzhums-com/76319
  guidelines: []
  changes:
    - change/bcapps/10270
    - change/bcapps/10404
    - change/bcapps/10489
    - change/bcapps/11137
    - change/bcapps/11211
    - change/bcapps/9428
    - change/bcapps/9433
    - change/bcapps/9453
    - change/bcapps/9949
    - change/bcquality/183
    - change/bcquality/230
learn_toc_path:
  - Development
  - Programming in the AL language
  - Developing reports
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language
children:
  - topic/dev-itpro/development/programming-in-the-al-language/developing-reports/formatting-report-data
  - topic/dev-itpro/development/programming-in-the-al-language/developing-reports/report-layouts
  - topic/dev-itpro/development/programming-in-the-al-language/developing-reports/report-discoverability
  - topic/dev-itpro/development/programming-in-the-al-language/developing-reports/report-triggers-and-events
  - topic/dev-itpro/development/programming-in-the-al-language/developing-reports/how-users-work-with-reports
  - topic/dev-itpro/development/programming-in-the-al-language/developing-reports/al-language-reference-reports
coverage:
  learn: 54
  code: 13
  video: 3
  blog: 16
  guideline: 0
bc_forms:
  - 21
  - 2650
  - 2750
  - 2752
  - 2753
  - 2754
  - 8900
  - 9650
  - 9652
  - 9660
  - 9662
  - 9666
  - 9882
member_hash: 86f764373eee65f2aaea2ba6017998ee632ccc264ede4a68720e19417f2f99bf
narrative: generated
---

# Developing reports

> Developing reports in AL for Business Central covers report objects, datasets, layouts (Word, Excel, RDLC/RDL), request pages, extensions, substitution, obsoleting, telemetry, performance, troubleshooting and testing. It answers how to design, extend, format, expose, run and diagnose reports.

Path: [Development](../../development.md) > [Programming in the AL language](../programming-in-the-al-language.md) > Developing reports · tier official · system development · narrative reviewed (checked by Opus)

## Overview

This section is the main reference for building reports in AL. It starts with the report object and the Reports overview, then moves to the dataset (data items and columns) and the layouts that present the data: Word, Excel and RDL. Request pages let users set options and filters before a report runs.

Subtopics go deeper. They cover formatting report data, report layouts, discoverability, triggers and events, and how users run, print and schedule reports. An AL language reference subtopic is also included.

For changing existing reports, there are pages on report extension objects, a report extension example, and report substitution. Operations pages cover telemetry, performance, troubleshooting, obsoleting reports and testing datasets with AL test codeunits. Start with the Reports overview and Report Design Overview. Then follow the walkthrough on designing a report from multiple tables.

## Key points

- A report dataset is built from data items (tables) and columns (fields, variables, expressions), with table relations and optional captions.
- Layouts can be Excel, Word or RDL, and a report can have multiple layouts. The Report layouts subtopic has 22 pages on them.
- Report extension objects add columns, data items, triggers, request page elements and layouts to existing reports. The extensible property is involved.
- Report substitution uses the OnAfterSubstituteReport event in Codeunit 44 ReportManagement. From 2021 release wave 1, report extensions are an alternative.
- Request pages use RequestFilterFields and SaveValues to let users set filters and saved options.
- Obsoleting reports uses ObsoleteReason, ObsoleteTag and ObsoleteState. Layout-level obsolescence applies from 2025 release wave 1.
- Report telemetry tracks successful, failed and canceled runs, including dataset generation time, rendering time and SQL execution. It supports performance analysis and troubleshooting.
- Report datasets can be tested with AL test codeunits using the Library - Report Dataset codeunit and RunReportAndLoad, without server file system access.

## Subtopics

- [Formatting report data](developing-reports/formatting-report-data.md) (3 pages)
- [Report layouts](developing-reports/report-layouts.md) (22 pages)
- [Report discoverability](developing-reports/report-discoverability.md) (2 pages)
- [Report triggers and events](developing-reports/report-triggers-and-events.md) (7 pages)
- [How users work with reports](developing-reports/how-users-work-with-reports.md) (3 pages)
- [AL language reference (reports)](developing-reports/al-language-reference-reports.md) (3 pages)

## More Learn pages

- [Obsoleting reports](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports-obsoletion): Learn how to obsolete Business Central reports.
- [Report dataset](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-dataset): The dataset determines the data extracted to print or display the information from the database.
  - In the observatory: [Table 18 "Customer"](../../../../objects/table/18.md), [Table 21 "Cust. Ledger Entry"](../../../../objects/table/21.md)
- [Report Design Overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-design-overview): Design a report by defining the dataset and designing the layout. Report object is composed of dataset, layout, request page, properties, triggers and code.
- [Report Extension Example](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-ext-example): Reports are used to print or display information from a database.
- [Report extension object](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-ext-object): The report extension object in AL for Business Central allows you to create an extension of an existing report.
  - In the observatory: [Report 111 "Customer - Top 10 List"](../../../../objects/report/111.md)
- [Report Generation Telemetry](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-reports-trace): Learn about the report telemetry in Business Central.
  - Report telemetry captures successful generation (RT0006), failures, cancellations (RT0007), and commits during cancellation (RT0011) with performance metrics.
  - Total time minus server execution time equals rendering time. Rendering time is difference between generating dataset and applying layout.
  - Limit: Business Central online cancels reports exceeding timeout threshold or max row limits; on-premises has no default limits but supports ReportTimeout and ReportMaxRows parameters.
  - Dimensions include report ID, name, layout type (Rdlc, Word, Excel, Custom), document format, action (Print, Preview, Save, Schedule, Download), and reporting engine used.
  - Theme layout and header/footer layout dimensions added in version 29.0 indicate layouts applied to report; values empty when not applied.
  - Cancellation reasons include user request, timeout exceeded, maximum rows exceeded, or Word report rendering timeout.
  - Limit: Event must log when report canceled with commit performed before cancellation, indicating potential data inconsistency if report not idempotent.
- [Report object](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-object): The report object in AL for Business Central allows to create a new report.
- [Report performance](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-performance): Provides information for developers to help improve performance for Business Central reports.
- [Reports overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports): Use reports to display information from database to structure and summarize information and print documents, such as invoices.
- [Substituting Reports in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-substituting-reports): Learn how to substitute one report for another in Business Central by handling the OnAfterSubstituteReport event, and how report extensions compare.
  - In the observatory: [Codeunit 44 "ReportManagement"](../../../../objects/codeunit/44.md)
- [Test Report Datasets with AL Test Codeunits](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-reports): Test report datasets with AL test codeunits, load report output into memory, and verify values with the Library - Report Dataset codeunit.
- [Troubleshooting reports](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports-troubleshooting): Learn about how to troubleshoot Business Central reports
- [Using request pages with reports](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-request-pages-for-reports): Introducing how to work with request pages with Business Central reports.
- [Walkthrough - Designing a report from multiple tables](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-walktrough-designing-reports-multiple-tables): This walkthrough shows you how to design a report from multiple tables.
  - In the observatory: [Table 18 "Customer"](../../../../objects/table/18.md), [Table 21 "Cust. Ledger Entry"](../../../../objects/table/21.md), [Table 36 "Sales Header"](../../../../objects/table/36.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10270 [Quality Management] Repair and improve XML documentation of procedures](../../../../changes/bcapps/10270.md) (code change): "XML documentation for Quality Management procedures has been repaired and improved"
- [#10404 Deliverable 638799: Requisitions in Base App - add layout to report + minor fixes](../../../../changes/bcapps/10404.md) (code change): "Word layout was added to the Spend Request Document report"
- [#10489 MSlenejennum/647452/new header and footer layouts and report themes](../../../../changes/bcapps/10489.md) (code change): "New composite report parts management codeunit seeds header/footer designs and themes"
- [#11137 Composite Report Parts: seed via a report extension instead of install/upgrade code](../../../../changes/bcapps/11137.md) (code change): "Report extension replaces SeedPart-based install/upgrade code for seeding header/footer designs"
- [#11211 [Bug 649379] Composite layout stress-test fixes, part resolution source and status action captions](../../../../changes/bcapps/11211.md) (code change): "Fixes composite report layout defects: a new layout can no longer overwrite one with the same name"
- [#9428 637301 Report layout override lifecycle](../../../../changes/bcapps/9428.md) (code change): "Report layout overrides for extension-installed layouts now write Tenant Report Layout Override"
- [#9433 636017 Move Item Price List and Res. Price List report action tooltip…](../../../../changes/bcapps/9433.md) (code change): "Report action tooltips for Item Price List and Res. Price List reports are moved"
- [#9453 [Bug 642248] Header/Footer Theme Assignment: persist selected layout (missing Rec.Modify)](../../../../changes/bcapps/9453.md) (code change): "A data-persistence bug on the Header/Footer Theme Assignment page is fixed by adding a missing Rec.Modify() call"
- [#9949 [Bug 645022] UI improvements for report themes and header/footers (composite layout)](../../../../changes/bcapps/9949.md) (code change): "UI improvements for report themes and header/footers (composite layout)"
- [#183 Add reporting review guidance and evaluation fixtures](../../../../changes/bcquality/183.md) (code change): "Nine reporting rules and guidance articles have been added to the BCQuality"
- [#230 Knowledge: report layouts and dataset contract, query join and grouping defaults](../../../../changes/bcquality/230.md) (code change): "report layouts and dataset contract, query join and grouping defaults"
- [BC Word Layout MCP 2.1.0: What changes when you print with a report theme?](../../../../posts/bccaptain-com-au/https-bccaptain-com-au-2026-11-22-bc-word-layout-mcp-2-1-0--f0536bec81.md) (community post): "Theme colours like accent1 are slots that follow the selected report theme"
- [Docs: What’s new in BC 28 for developers](../../../../posts/nataliekarolak-com/3995.md) (community post): "new tooling covers index usage management, a Word Add-in (preview) for report layouts"
- [Docs: What’s new in BC 29 for developers and admins](../../../../posts/nataliekarolak-com/4179.md) (community post): "reporting improvements with composite layouts and Word add-in support"
- [Quick Tip: Deep Dive into Report Objects and Layouts @BC TechDays 2025](../../../../posts/thinkaboutit-be/7181.md) (community post): "Reports combine three layers: data dataset, presentation layout, and user input"
- [Business Central 29: What’s New in the Word Add-in?](../../../../posts/thinkaboutit-be/8291.md) (community post): "reusable design components provide predefined formatting for addresses, field groups, amounts, signatures"
- [Business Central 2025 wave 1 (BC26): Running objects in actions defaults to UI descriptors on target object](../../../../posts/yzhums-com/62513.md) (community post): "Reports now have a ToolTip property"
- [Dynamics 365 Business Central: Save a document as a Word attachment (Attach as Word) – Customization](../../../../posts/yzhums-com/63559.md) (community post): "demonstrates two approaches to save Business Central documents as Word attachments instead of PDF files"
- [Dynamics 365 Business Central Blog Series: Adding Barcodes](../../../../posts/yzhums-com/65570.md) (community post): "barcode generation in reports, barcode scanning through AL code, printing barcodes from production orders"
- [Dynamics 365 Business Central: What does the category (Lists, Tasks, Administration, Archive……) mean when searching from Tell Me? (Usage Category)](../../../../posts/yzhums-com/66542.md) (community post): "reports and queries appear when users search via Tell Me in Business Central"
- [Dynamics 365 Business Central: Set a PDF password for the report (Password protect the document using a user and admin passwords) – No control add-in and APIs](../../../../posts/yzhums-com/69019.md) (community post): "OnPreRendering report trigger enables developers to add PDF password protection"
- [Dynamics 365 Business Central: How to add Notes (System Parts) from FactBox to a report](../../../../posts/yzhums-com/69896.md) (community post): "retrieve Notes stored in the Record Link system table and display them in Business Central reports"
- [Dynamics 365 Business Central: Adding comments to Factbox/Report (Displaying Comments in a FactBox/Report)](../../../../posts/yzhums-com/70137.md) (community post): "display sales comment lines directly as dataitems linked to the header in printed reports"
- [Dynamics 365 Business Central Blog Series: Report Extension Examples & Use Cases](../../../../posts/yzhums-com/70354.md) (community post): "report extensions in Business Central covering the ReportExtension object"
- [Dynamics 365 Business Central: How to run a Report in Preview Mode without the Request Page (Hide Request Page)](../../../../posts/yzhums-com/70415.md) (community post): "preview a Business Central report without showing the request page"
- [Dynamics 365 Business Central: Don’t Forget the Layout! Essential Steps for Publishing Report Extensions](../../../../posts/yzhums-com/74638.md) (community post): "Report extensions let you extend existing reports by adding columns, data items, triggers"
- [Business Central 2026 release wave 2 (BC29): Use cross-platform report layout paths (forward slashes or backslashes)](../../../../posts/yzhums-com/76319.md) (community post): "report layout and analysis view paths to use either forward or backward slashes"
- [What’s New: Reporting Features (For Developers and Consultants) (2024 release wave 2)](../../../../videos/hn92Al_x-s8.md) (video): "report layouts; word documents; excel reports; metadata; named formulas"
- [What's New: Server and Database (2025 release wave 2)](../../../../videos/M1S2_bgLd3Q.md) (video): "document reporting; pdf accessibility; tooltips on report data"
- [What's New: Reporting (For Developers) (2025 release wave 1)](../../../../videos/W003w36Isto.md) (video): "Obsolete report layouts using AL; Word layout date/time hierarchy"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 21 "Customer Card"](../../../../objects/page/21.md) · on [Table 18 "Customer"](../../../../objects/table/18.md) · via [Report layouts](developing-reports/report-layouts.md)
- [Page 2650 "Email Printer Settings"](../../../../objects/page/2650.md) · on [Table 2650 "Email Printer Settings"](../../../../objects/table/2650.md) · via [How users work with reports](developing-reports/how-users-work-with-reports.md)
- [Page 2750 "Universal Printer Settings"](../../../../objects/page/2750.md) · on [Table 2751 "Universal Printer Settings"](../../../../objects/table/2751.md) · via [How users work with reports](developing-reports/how-users-work-with-reports.md)
- [Page 2752 "Add Universal Printers Wizard"](../../../../objects/page/2752.md) · captioned "Add Universal Print Printers" · via [How users work with reports](developing-reports/how-users-work-with-reports.md)
- [Page 2753 "Universal Print Shares List"](../../../../objects/page/2753.md) · captioned "Print Shares" · on [Table 2752 "Universal Print Share Buffer"](../../../../objects/table/2752.md) · via [How users work with reports](developing-reports/how-users-work-with-reports.md)
- [Page 2754 "Universal Printer Tray List"](../../../../objects/page/2754.md) · captioned "Universal Printer Trays" · on [Table 823 "Name/Value Buffer"](../../../../objects/table/823.md) · via [How users work with reports](developing-reports/how-users-work-with-reports.md)
- [Page 8900 "Administrator Main Role Center"](../../../../objects/page/8900.md) · captioned "Administrator Role Center" · via [How users work with reports](developing-reports/how-users-work-with-reports.md)
- [Page 9650 "Custom Report Layouts"](../../../../objects/page/9650.md) · captioned "Custom Report Layouts (Obsoleted)" · on [Table 9650 "Custom Report Layout"](../../../../objects/table/9650.md) · via [Report layouts](developing-reports/report-layouts.md)
- [Page 9652 "Report Layout Selection"](../../../../objects/page/9652.md) · captioned "Report Layout Selection (Obsoleted)" · on [Table 9651 "Report Layout Selection"](../../../../objects/table/9651.md) · via [Report layouts](developing-reports/report-layouts.md)
- [Page 9660 "Report Layouts"](../../../../objects/page/9660.md) · via [Report layouts](developing-reports/report-layouts.md)
- [Page 9662 "Report Layout New Dialog"](../../../../objects/page/9662.md) · captioned "Add New Layout for a Report" · via [Report layouts](developing-reports/report-layouts.md)
- [Page 9666 "Report Theme and Header/Footer"](../../../../objects/page/9666.md) · captioned "Manage themes and header-footer layouts" · via [Report layouts](developing-reports/report-layouts.md)
- [Page 9882 "Report Res. Govern. Settings"](../../../../objects/page/9882.md) · captioned "Report Limits and Settings" · via [Formatting report data](developing-reports/formatting-report-data.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
