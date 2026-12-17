---
id: topic/dev-itpro/integration/integrating-with-microsoft-power-platfor/integrating-with-microsoft-power-bi
type: topic
title: Integrating with Microsoft Power BI
summary: "Power BI integration with Business Central: how to enable it, build reports in Power BI Desktop, embed reports in Business Central pages, extract data, and tune dataset load performance. It answers setup, report authoring, embedding, and data movement questions."
tier: official
language: en
system: reporting
review:
  state: reviewed
  by: opus
  at: "2026-11-30T15:08:42.046Z"
  flags: []
generated:
  at: "2026-12-17T01:07:50.929Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 921caacef46a1e3fcbd97d338a2d57a9e0e4c17b7d5b0fc01dc89ad827a62646
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/across-how-use-financials-data-source-powerbi
    title: Build Power BI Reports with Business Central Data
    date: "2026-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extract-data
    title: Business Central Data Extraction Methods
    date: "2026-10-28"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/across-how-use-powerbi-reports-factbox
    title: Display Custom Power BI Reports in Business Central
    date: "2026-11-11"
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
    url: https://learn.microsoft.com/dynamics365/business-central/admin-powerbi-setup
    title: Enabling Power BI integration with Business Central
    date: "2026-06-17"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/webservices/web-service-pbi-performance
    title: Power BI Dataset Load Performance
    date: "2023-08-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/admin-powerbi-overview
    title: Power BI Integration Architecture for Business Central
    date: "2026-11-11"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extract-data
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-power-bi-report-parts
    - https://learn.microsoft.com/dynamics365/business-central/admin-powerbi
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/webservices/web-service-pbi-performance
  objects:
    - object/page/6316
    - object/page/6317
  features: []
  topics:
    - topic/dev-itpro/integration/integrating-with-microsoft-power-platfor
    - topic/dev-itpro/integration/integrating-with-microsoft-power-platfor/integrating-with-microsoft-power-bi/administrator
    - topic/dev-itpro/integration/integrating-with-microsoft-power-platfor/integrating-with-microsoft-power-bi/report-creator
  localizations: []
  videos:
    - video/6Zb7VAvLVm4
    - video/EVntnDFE1R4
  posts:
    - post/aardvarklabs-blog/2017
    - post/thinkaboutit-be/7683
    - post/yzhums-com/74366
    - post/yzhums-com/74390
    - post/yzhums-com/77184
  guidelines: []
  changes:
    - change/bcapps/14212
    - change/bcapps/14229
learn_toc_path:
  - Integration
  - Integrating with Microsoft Power Platform
  - Integrating with Microsoft Power BI
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/integration/integrating-with-microsoft-power-platfor
children:
  - topic/dev-itpro/integration/integrating-with-microsoft-power-platfor/integrating-with-microsoft-power-bi/administrator
  - topic/dev-itpro/integration/integrating-with-microsoft-power-platfor/integrating-with-microsoft-power-bi/report-creator
coverage:
  learn: 8
  code: 2
  video: 2
  blog: 5
  guideline: 0
bc_forms:
  - 6316
  - 6317
member_hash: 7d129f356f2d15787f437575bbb4ce0feb3529fb5b9f4df947be4742e33d335e
narrative: generated
---

# Integrating with Microsoft Power BI

> Power BI integration with Business Central: how to enable it, build reports in Power BI Desktop, embed reports in Business Central pages, extract data, and tune dataset load performance. It answers setup, report authoring, embedding, and data movement questions.

Path: [Integration](../../integration.md) > [Integrating with Microsoft Power Platform](../integrating-with-microsoft-power-platfor.md) > Integrating with Microsoft Power BI · tier official · system reporting · narrative reviewed (checked by Opus)

## Overview

This section covers the ways Business Central and Power BI work together. Business Central data is exposed through API pages and OData web services. Power BI apps, Power BI Desktop with the Power Query connector, dataflows and datamarts can use that data to build dashboards and reports. Reports can also be embedded back into Business Central pages.

The pages fit together by role. The introduction gives the overview. The Administrator subtopic covers enabling the integration (licensing, API pages, OData web services, online and on-premises setup) and the architecture. The Report creator subtopic covers building reports in Power BI Desktop and embedding them in list pages through the Power BI FactBox. Own pages cover embedding with the Power BI embed framework, data extraction methods, and dataset load performance.

Start with the introduction page. Administrators should then go to the Administrator subtopic, and report authors to the Report creator subtopic. Developers embedding reports should read the embed page. Anyone moving large volumes of data to a warehouse or lake should read the extraction methods page.

## Key points

- Business Central data reaches Power BI through API pages and OData web services, using the Power Query connector in Power BI Desktop.
- Administrator pages cover licensing, API pages, OData web services, and online and on-premises setup, plus the integration architecture.
- Report creators can connect via APIs or OData, customize Power Query, filter by primary keys, and troubleshoot connections.
- Custom reports can be embedded in list pages through the Power BI FactBox.
- The embed framework uses pages such as Power BI Embedded Report Part and Power BI Element Addin Host, with context keywords and SetCurrentListSelection and SetPageContext.
- Embeddable items include reports, report visuals, scorecards, and dashboard tiles.
- Data extraction methods include ETL, API-based delta extraction with read scale-out and systemModifiedAt filtering, Azure Data Factory, Power BI dataflows, Fabric data mirroring, and BACPAC export.
- To improve dataset load performance, load only the necessary data through APIs and web service endpoints, and use web service telemetry to monitor usage, performance, and errors.

## Subtopics

- [Administrator](integrating-with-microsoft-power-bi/administrator.md) (2 pages)
- [Report creator](integrating-with-microsoft-power-bi/report-creator.md) (2 pages)

## More Learn pages

- [Business Central Data Extraction Methods](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extract-data): Compare Business Central data extraction options, including Microsoft Fabric mirroring, API-based delta loads, and custom ETL pipelines.
- [Embed Power BI reports in pages](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-power-bi-report-parts): Explains how to display Power BI reports on pages in Business Central
  - In the observatory: [Page 6323 "Power BI Element Card"](../../../../objects/page/6323.md), [Page 6324 "Power BI Element Addin Host"](../../../../objects/page/6324.md), [Page 6325 "Power BI Embedded Report Part"](../../../../objects/page/6325.md), [Page 6327 "Power BI Embed Setup Wizard"](../../../../objects/page/6327.md), [Table 6312 "Power BI Displayed Element"](../../../../objects/table/6312.md), [Table 6314 "Power BI Context Settings"](../../../../objects/table/6314.md)
- [Introduction to Business Central and Power BI](https://learn.microsoft.com/dynamics365/business-central/admin-powerbi): Get an overview of using Power BI to get insights from your Business Central data.
- [Power BI Dataset Load Performance](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/webservices/web-service-pbi-performance): Learn about how to tune the performance of Power BI dataset load time based on Business Central web services and APIs

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#14212 Power BI autodeployment UX fixes: clearing records should affect only the selected + reorganizing actions](../../../../changes/bcapps/14212.md) (code change): "Power BI auto-deployment functionality now clears only selected deployment records"
- [#14229 29.x: Power BI autodeployment UX fixes: clearing records should affect only the selected + reorganizing actions](../../../../changes/bcapps/14229.md) (code change): "Power BI Report Deployments page have been reorganized"
- [Step-by-Step Guide to Business Central API Queries](../../../../posts/aardvarklabs-blog/2017.md) (community post): "Query APIs can be directly connected to Power BI using the Dynamics 365 Business Central connector"
- [API Pages vs API Queries in Business Central: When to Use Each](../../../../posts/thinkaboutit-be/7683.md) (community post): "For Power BI, build one focused API query per data domain with DataAccessIntent ReadOnly"
- [Business Central 2026 release wave 1 (BC28.2): Use new APIs for analyzing permissions for auditors and IT staff](../../../../posts/yzhums-com/74366.md) (community post): "Organizations can integrate APIs with Power BI and Copilot Studio to create advanced auditing reports"
- [Business Central 2026 release wave 1 (BC28.2): Use new APIs for analyzing approval workflows for auditors and IT staff](../../../../posts/yzhums-com/74390.md) (community post): "Organizations can integrate with Power BI, Copilot Studio, and MCP Server for analytics"
- [Business Central 2026 release wave 2 (BC29.1): Data mirroring to Microsoft Fabric (No APIs or OData Needed)](../../../../posts/yzhums-com/77184.md) (community post): "data becomes available for analytics experiences including Fabric IQ, Power BI"
- [What's New: Business Central Integration with Power Platform including Power BI(2024 release wave 2)](../../../../videos/6Zb7VAvLVm4.md) (video): "Power BI New Content Apps; Power BI Embedded Reports with Full Capabilities"
- [What's New: Business Central Integration with Power Platform (2023 release wave 2)](../../../../videos/EVntnDFE1R4.md) (video): "Power BI embed experience improvements; Power BI scorecard support in Business Central"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 6316 "Sustainability Report Power BI"](../../../../objects/page/6316.md) · captioned "Sustainability Report (Power BI)"
- [Page 6317 "To Net Zero Carbon Power BI"](../../../../objects/page/6317.md) · captioned "Journey to Net Zero Carbon (Power BI)"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
