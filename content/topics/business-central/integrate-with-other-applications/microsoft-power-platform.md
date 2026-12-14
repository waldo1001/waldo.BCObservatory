---
id: topic/business-central/integrate-with-other-applications/microsoft-power-platform
type: topic
title: Microsoft Power Platform
summary: "Microsoft Power Platform integration with Business Central: the connector, Power Apps, Power Automate, Power BI, and Power Pages on Dataverse virtual tables. It answers questions about building apps, flows and reports on Business Central data, and about giving external users access through portals."
tier: official
language: en
system: platform
review:
  state: reviewed
  by: opus
  at: "2026-11-30T15:08:41.895Z"
  flags: []
generated:
  at: "2026-12-14T00:44:21.067Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: c768d22dc782a4097264bb620d937b560d12ae977069996876a71f7106a19a00
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/across-how-use-financials-data-source-powerapps
    title: Build a Power Apps Canvas App with Business Central Data
    date: "2026-11-12"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/across-how-use-financials-data-source-powerbi
    title: Build Power BI Reports with Business Central Data
    date: "2026-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/powerplatform/power-apps-overview
    title: Business Central and Power Apps
    date: "2023-05-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/across-working-with-business-central-in-powerbi
    title: Connect Power BI to Business Central On-Premises
    date: "2026-11-11"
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
    url: https://learn.microsoft.com/dynamics365/business-central/admin-powerbi-setup
    title: Enabling Power BI integration with Business Central
    date: "2026-06-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/powerplatform-integration-overview
    title: Integrate with Microsoft Power Platform
    date: "2026-06-19"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/powerplatform/power-automate-overview
    title: Power Automate Integration Overview
    date: "2025-08-06"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/across-powerbi-apps-by-functional-area
    title: Power BI apps/reports for functional areas
    date: "2026-11-03"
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
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/power-pages-on-virtual-tables-overview
    title: Power Pages on virtual tables
    date: "2023-11-22"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/across-flow-troubleshoot
    title: Troubleshoot Business Central Power Automate Workflows
    date: "2026-11-12"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/across-how-use-financials-data-source-flow
    title: Use Power Automate flows in Business Central
    date: "2026-06-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/across-working-with-powerbi
    title: Working with Power BI reports in Business Central
    date: "2026-06-17"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/powerplatform-integration-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/power-pages-on-virtual-tables-overview
  objects:
    - object/page/1500
    - object/page/6316
    - object/page/6317
    - object/page/36951
  features: []
  topics:
    - topic/business-central/integrate-with-other-applications
    - topic/business-central/integrate-with-other-applications/microsoft-power-platform/microsoft-power-apps
    - topic/business-central/integrate-with-other-applications/microsoft-power-platform/microsoft-power-automate
    - topic/business-central/integrate-with-other-applications/microsoft-power-platform/microsoft-power-bi
  localizations: []
  videos: []
  posts: []
  guidelines: []
  changes:
    - change/bcapps/13905
learn_toc_path:
  - Integrate with other applications
  - Microsoft Power Platform
toc_file: business-central/TOC.md
parent: topic/business-central/integrate-with-other-applications
children:
  - topic/business-central/integrate-with-other-applications/microsoft-power-platform/microsoft-power-apps
  - topic/business-central/integrate-with-other-applications/microsoft-power-platform/microsoft-power-automate
  - topic/business-central/integrate-with-other-applications/microsoft-power-platform/microsoft-power-bi
coverage:
  learn: 15
  code: 4
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 1500
  - 6316
  - 6317
  - 36951
member_hash: 832031d61b88f7ae9f8de5664d3677e91d0c41798ed76adbea24fc1bb3a0abed
narrative: generated
---

# Microsoft Power Platform

> Microsoft Power Platform integration with Business Central: the connector, Power Apps, Power Automate, Power BI, and Power Pages on Dataverse virtual tables. It answers questions about building apps, flows and reports on Business Central data, and about giving external users access through portals.

Path: [Integrate with other applications](../integrate-with-other-applications.md) > Microsoft Power Platform · tier official · system platform · narrative reviewed (checked by Opus)

## Overview

This section covers how Business Central works with the Power Platform services. An introductory page describes connector usage and the main scenarios: custom solutions in Power Apps, flows in Power Automate, semantic models and reports in Power BI, and Power Pages on virtual tables backed by Dataverse.

Three subtopics go deeper. Power Apps covers scenarios and building a canvas app through the Business Central connector. Power Automate covers automated and instant flows, using flows in the client, and troubleshooting failed runs, response size limits and missing web services. Power BI is the largest: how data is exposed (API pages, OData web services), building reports in Power BI Desktop, embedding reports in Business Central pages, prebuilt apps, licensing, on-premises connection and report management.

A separate page covers Power Pages on virtual tables (preview), which lets unlicensed external users reach Business Central online data through portals. Start with the introductory page, then go to the subtopic for the service you need.

## Key points

- Power Apps and Power Automate both work with Business Central data through the Business Central connector.
- Power Apps: a canvas app can be built on Business Central data through the connector.
- Power Automate: supports automated and instant flows, and flows can be used in the Business Central client.
- Power Automate troubleshooting covers failed runs, response size limits and missing web services.
- Power BI data is exposed through API pages and OData web services; reports are built in Power BI Desktop and can be embedded in Business Central pages.
- Power BI pages also cover prebuilt apps, licensing, architecture, on-premises connection and report management.
- Power Pages on virtual tables (preview) gives unlicensed external users access to Business Central online data via Dataverse virtual tables.
- Power Pages supports anonymous and authenticated access, synthetic relations, lookup columns and basic forms; list and subgrid editing is available from 2023 release wave 2.

## Subtopics

- [Microsoft Power Apps](microsoft-power-platform/microsoft-power-apps.md) (2 pages)
- [Microsoft Power Automate](microsoft-power-platform/microsoft-power-automate.md) (3 pages)
- [Microsoft Power BI](microsoft-power-platform/microsoft-power-bi.md) (8 pages)

## More Learn pages

- [Integrate with Microsoft Power Platform](https://learn.microsoft.com/dynamics365/business-central/powerplatform-integration-overview): Learn how to integrate Business Central with the Microsoft Power Platform
- [Power Pages on virtual tables](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/power-pages-on-virtual-tables-overview): How-to description

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#13905 Exclude WorkIQ feature key from demo data feature enablement](../../../changes/bcapps/13905.md) (code change): "WorkIQ added to the existing ExcludeNewFeature lists in demo data"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 1500 "Workflows"](../../../objects/page/1500.md) · on [Table 1500 "Workflow Buffer"](../../../objects/table/1500.md) · via [Microsoft Power Automate](microsoft-power-platform/microsoft-power-automate.md)
- [Page 6316 "Sustainability Report Power BI"](../../../objects/page/6316.md) · captioned "Sustainability Report (Power BI)" · via [Microsoft Power BI](microsoft-power-platform/microsoft-power-bi.md)
- [Page 6317 "To Net Zero Carbon Power BI"](../../../objects/page/6317.md) · captioned "Journey to Net Zero Carbon (Power BI)" · via [Microsoft Power BI](microsoft-power-platform/microsoft-power-bi.md)
- [Page 36951 "PowerBI Reports Setup"](../../../objects/page/36951.md) · captioned "Power BI Reports Setup" · on [Table 36951 "PowerBI Reports Setup"](../../../objects/table/36951.md) · via [Microsoft Power BI](microsoft-power-platform/microsoft-power-bi.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
