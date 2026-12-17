---
id: topic/dev-itpro/implement-business-central-online/prepare-business-central
type: topic
title: Prepare Business Central
summary: "Preparing Business Central for use: an overview of setup tasks, configuration packages, and deployment of the Excel and Outlook add-ins. It also covers network preparation for the Excel Add-In and the Recommended Apps extension for partners. It answers questions about initial setup workflow and add-in deployment."
tier: official
language: en
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-17T01:07:50.929Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 31c2237d0ac4600856033a6a61538e9712521de18046a4c7db39062012eeebe4
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/apply-company-configuration-packages
    title: Apply Company Configuration Packages
    date: "2026-12-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-best-practices
    title: Configuration Package Best Practices
    date: "2026-12-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-faq
    title: Configuration Package FAQ for Business Central
    date: "2026-12-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/admin-deploy-excel-addin
    title: Deploy the Business Central Add-in for Excel
    date: "2026-11-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/outlook-addins
    title: Get the Outlook add-ins for the business inbox
    date: "2021-08-31"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/setup
    title: Overview of tasks to set up Business Central
    date: "2026-11-25"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuring-network-for-addins
    title: Preparing your network for the Excel Add-In
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/recommend-apps
    title: Recommend Apps
    date: "2021-07-05"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/set-up-standard-company-configuration-packages
    title: Set Up Company Configuration Packages
    date: "2026-12-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-troubleshooting
    title: Troubleshoot Business Central Configuration Packages
    date: "2026-12-14"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/admin-deploy-excel-addin
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/outlook-addins
    - https://learn.microsoft.com/dynamics365/business-central/setup
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuring-network-for-addins
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/recommend-apps
  objects:
    - object/page/1340
    - object/page/1480
    - object/page/1799
    - object/page/1800
    - object/page/1807
    - object/page/4750
    - object/page/4751
    - object/page/8610
    - object/page/8613
    - object/page/8614
    - object/page/8615
    - object/page/8620
    - object/page/8632
  features: []
  topics:
    - topic/dev-itpro/implement-business-central-online
    - topic/dev-itpro/implement-business-central-online/prepare-business-central/setup-with-configuration-packages
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Implement Business Central online
  - Prepare Business Central
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online
children:
  - topic/dev-itpro/implement-business-central-online/prepare-business-central/setup-with-configuration-packages
coverage:
  learn: 10
  code: 13
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 1340
  - 1480
  - 1799
  - 1800
  - 1807
  - 4750
  - 4751
  - 8610
  - 8613
  - 8614
  - 8615
  - 8620
  - 8632
member_hash: 0aa0ded12ef0968d4647b9ae99a69fae322e2ff4a41d609782d1bd13b9ab7a4b
narrative: generated
---

# Prepare Business Central

> Preparing Business Central for use: an overview of setup tasks, configuration packages, and deployment of the Excel and Outlook add-ins. It also covers network preparation for the Excel Add-In and the Recommended Apps extension for partners. It answers questions about initial setup workflow and add-in deployment.

Path: [Implement Business Central online](../implement-business-central-online.md) > Prepare Business Central · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section collects what an administrator or partner does after getting a Business Central environment and before users start working. The overview page lists the setup tasks: assisted setup guides, company configuration, general functionality such as base calendars and number series, business processes, email setup, the mobile app, and integration with other Microsoft products.

Configuration packages are covered in a subtopic. It explains how to set up, apply, design and troubleshoot them for new company setup and data migration.

The remaining pages deal with add-ins and apps. One covers deploying the Excel add-in (used by the Edit in Excel action), and another covers the network endpoints it needs. A third covers the Outlook add-ins, Contact Insights and Document Links. The last describes the Recommended Apps extension for partners. Start with the setup tasks overview, then go to the page for the feature you are deploying.

## Key points

- The setup tasks overview covers assisted setup guides, company configuration, base calendars, number series, email setup, the mobile app and Microsoft product integration.
- Configuration packages support new company setup and data migration; the subtopic covers Excel vs RapidStart files, Apply Package and Apply Data, permissions and related tables.
- The Excel add-in can be deployed through Centralized Deployment in the Microsoft 365 admin center or installed manually by individual users.
- The Excel add-in page covers troubleshooting and known limitations, and mentions Excel for Windows and the July 2022 Update.
- Network endpoints and device settings must be configured so users can work with Business Central data in Excel desktop.
- The Outlook add-ins Contact Insights and Document Links can be deployed for online, on-premises and individual user scenarios.
- The Recommended Apps extension lets partners curate marketplace app lists per customer or business type, using methods such as InsertApp, GetApp, UpdateApp, RefreshImage, DeleteApp and DeleteAllApps.

## Subtopics

- [Setup with configuration packages](prepare-business-central/setup-with-configuration-packages.md) (5 pages)

## More Learn pages

- [Deploy the Business Central Add-in for Excel](https://learn.microsoft.com/dynamics365/business-central/admin-deploy-excel-addin): Learn how to deploy the Business Central Excel add-in centrally, install it for yourself, configure connections, and troubleshoot editing data.
  - In the observatory: [Page 21 "Customer Card"](../../../objects/page/21.md), [Page 22 "Customer List"](../../../objects/page/22.md), [Page 301 "Ship-to Address List"](../../../objects/page/301.md), [Page 42 "Sales Order"](../../../objects/page/42.md), [Page 48 "Sales Orders"](../../../objects/page/48.md), [Table 18 "Customer"](../../../objects/table/18.md)
- [Get the Outlook add-ins for the business inbox](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/outlook-addins): Learn about the technical aspects of the Outlook add-ins so that users can use Outlook as their business inbox and manage Business Central data in Outlook.
  - Contact Insight add-in provides information from Business Central about contacts in Outlook emails and calendar appointments.
  - Add-in enables users to create and send Business Central documents like sales quotes and invoices to contacts from Outlook.
  - Document Links add-in provides direct link from email to actual business document in Business Central.
  - For online, admin configures Microsoft 365 tenant using centralized deployment or automatic deployment.
  - For on-premises, configure server instance then deploy add-ins from Business Central client and Microsoft 365 admin center.
- [Overview of tasks to set up Business Central](https://learn.microsoft.com/dynamics365/business-central/setup): Read an overview of the tasks necessary to set up, initialize, and configure Business Central to suit your needs.
- [Preparing your network for the Excel Add-In](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuring-network-for-addins): This article includes information that helps administrators configure advanced device and network settings for the Excel add-in for Business Central.
  - Excel add-in requires network access to four Microsoft services for functioning and synchronizing data with Business Central.
  - Limit: Network services must allow routing to az689774.vo.msecnd.net, dc.services.visualstudio.com, exceladdinprovider.smb.dynamics.com, and api.businesscentral.dynamics.com.
  - Custom vertical solution environments use different API endpoints based on ApplicationName.api.bc.dynamics.com format, checkable in Business Central Administration Center.
- [Recommend Apps](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/recommend-apps): Curate a collection of Dynamics 365 apps that your customers can choose from with the Recommended Apps extension.
  - Recommended Apps extension is per-tenant extension that curates list of apps for specific customers or business types.
  - Prerequisite: Only apps available on Marketplace can be added to the recommended collection.
  - Prerequisite: Update app.json file with dependency on Recommended Apps per-tenant extension.
  - Use Recommended Apps codeunit methods to insert, get, update, delete apps and refresh app logos.
  - Step: Deploy collection to customer tenants to display Recommended Apps page with install links.
  - In the observatory: [Codeunit 4750 "Recommended Apps"](../../../objects/codeunit/4750.md), [Table 4750 "Recommended Apps"](../../../objects/table/4750.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 1480 "Excel Centralized Depl. Wizard"](../../../objects/page/1480.md) · captioned "Excel Add-in Centralized Deployment" · on [Table 1480 "Edit in Excel Settings"](../../../objects/table/1480.md)
- [Page 4750 "Recommended Apps List"](../../../objects/page/4750.md) · captioned "Recommended Apps" · on [Table 4750 "Recommended Apps"](../../../objects/table/4750.md)
- [Page 4751 "Recommended App Card"](../../../objects/page/4751.md) · on [Table 4750 "Recommended Apps"](../../../objects/table/4750.md)
- [Page 1340 "Config Templates"](../../../objects/page/1340.md) · captioned "Templates" · on [Table 8618 "Config. Template Header"](../../../objects/table/8618.md) · via [Setup with configuration packages](prepare-business-central/setup-with-configuration-packages.md)
- [Page 1799 "Data Migration Overview"](../../../objects/page/1799.md) · on [Table 1799 "Data Migration Status"](../../../objects/table/1799.md) · via [Setup with configuration packages](prepare-business-central/setup-with-configuration-packages.md)
- [Page 1800 "Configuration Package Files"](../../../objects/page/1800.md) · via [Setup with configuration packages](prepare-business-central/setup-with-configuration-packages.md)
- [Page 1807 "Data Migration Settings"](../../../objects/page/1807.md) · on [Table 1806 "Data Migration Setup"](../../../objects/table/1806.md) · via [Setup with configuration packages](prepare-business-central/setup-with-configuration-packages.md)
- [Page 8610 "Config. Questionnaire"](../../../objects/page/8610.md) · captioned "Configuration Questionnaire" · on [Table 8610 "Config. Questionnaire"](../../../objects/table/8610.md) · via [Setup with configuration packages](prepare-business-central/setup-with-configuration-packages.md)
- [Page 8613 "Config. Question Areas"](../../../objects/page/8613.md) · on [Table 8611 "Config. Question Area"](../../../objects/table/8611.md) · via [Setup with configuration packages](prepare-business-central/setup-with-configuration-packages.md)
- [Page 8614 "Config. Package Card"](../../../objects/page/8614.md) · on [Table 8623 "Config. Package"](../../../objects/table/8623.md) · via [Setup with configuration packages](prepare-business-central/setup-with-configuration-packages.md)
- [Page 8615 "Config. Packages"](../../../objects/page/8615.md) · captioned "Configuration Packages" · on [Table 8623 "Config. Package"](../../../objects/table/8623.md) · via [Setup with configuration packages](prepare-business-central/setup-with-configuration-packages.md)
- [Page 8620 "Config. Template List"](../../../objects/page/8620.md) · captioned "Configuration Templates" · on [Table 8618 "Config. Template Header"](../../../objects/table/8618.md) · via [Setup with configuration packages](prepare-business-central/setup-with-configuration-packages.md)
- [Page 8632 "Config. Worksheet"](../../../objects/page/8632.md) · captioned "Configuration Worksheet" · on [Table 8622 "Config. Line"](../../../objects/table/8622.md) · via [Setup with configuration packages](prepare-business-central/setup-with-configuration-packages.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
