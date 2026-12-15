---
id: topic/dev-itpro/get-started/sell
type: topic
title: Sell
summary: "Sell covers how partners and resellers bring Business Central to customers: becoming an online reseller, onboarding customers, customizing the app, reusing configuration packages, and selling apps through Marketplace. It answers questions about partner enrollment, licensing, onboarding tools, and app commercialization."
tier: official
language: en
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-15T01:01:40.444Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: eaf1ffc681ad0e98a1152048220204fa6775073fd01ffbfe380d886e5cc5a98a
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-customizing-overview
    title: Customize Business Central
    date: "2026-11-10"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/get-started-online
    title: Get started as a reseller of Business Central Online
    date: "2025-05-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-experiences
    title: Onboarding experiences
    date: "2025-01-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sell-apps-appsource
    title: Selling Business Central apps through Marketplace
    date: "2024-04-15"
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
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/ui-customizing-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/get-started-online
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-experiences
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sell-apps-appsource
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/set-up-standard-company-configuration-packages
  objects:
    - object/page/2500
    - object/page/8610
    - object/page/8613
    - object/page/8614
    - object/page/8615
    - object/page/8620
    - object/page/8632
  features: []
  topics:
    - topic/dev-itpro/get-started
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Get started
  - Sell
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/get-started
children: []
coverage:
  learn: 5
  code: 7
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 2500
  - 2502
  - 8610
  - 8613
  - 8614
  - 8615
  - 8620
  - 8632
member_hash: f0167aa20d54310833678e3422060eddc2a21de0c60859fb20295332ee52c400
narrative: generated
---

# Sell

> Sell covers how partners and resellers bring Business Central to customers: becoming an online reseller, onboarding customers, customizing the app, reusing configuration packages, and selling apps through Marketplace. It answers questions about partner enrollment, licensing, onboarding tools, and app commercialization.

Path: [Get started](../get-started.md) > Sell · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

Sell is aimed at partners who resell, implement, or publish apps for Business Central. The pages follow the partner path: getting set up as a reseller, onboarding and configuring customers, tailoring the product, and distributing apps commercially.

Start with "Get started as a reseller of Business Central Online". It covers partner enrollment, go-to-market strategy, customer onboarding, and how licensing differs from on-premises. After that, "Onboarding experiences" and "Customize Business Central" describe how to help customers become productive. "Set Up Company Configuration Packages" explains how to reuse tested setup data across customers with similar needs. "Selling Business Central apps through Marketplace" is for publishers who want to sell apps with plans and per-user licensing.

## Key points

- Reseller setup involves the Microsoft Partner Network, the Cloud Solution Provider program, the indirect reseller model, delegated administrator access, and Partner Center.
- Licensing for Business Central Online differs from on-premises, and the reseller guide covers these differences.
- Onboarding tools for customers include a welcome banner, an onboarding checklist, teaching tips, in-app tours, and signup context.
- Customization options include Role Center customization, experience settings, colored cues, page personalization, and app installation.
- Configuration packages let resellers reuse tested setup data for new companies. The pages cover configuration templates, the worksheet, questionnaires, field validation, and BLOB field encoding (version 25.3).
- Selling apps through Marketplace involves enabling transactability, defining plans, creating entitlements, and managing per-user licensing (2023 release wave 2).
- Marketplace topics also include side-by-side support, free trials, and pricing models.

## Learn pages

- [Customize Business Central](https://learn.microsoft.com/dynamics365/business-central/ui-customizing-overview): Read about the different ways of customizing Business Central to improve access to functionality and features you need most as suits your daily work.
- [Get started as a reseller of Business Central Online](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/get-started-online): Learn about how to get started as a reselling partner of Dynamics 365 Business Central online, how to become a partner, and how to onboard customers.
  - Prerequisite: Resellers must have a Microsoft Partner ID and enroll in the Cloud Solution Provider program to sell Business Central online.
  - Resellers access Microsoft go-to-market benefits, marketing assets, and branding resources through Partner Network.
  - Resellers can create trial environments from content at cdx.transform.microsoft.com for demonstration purposes.
  - Both internal admins and delegated admins can assign licenses to users in Microsoft 365 admin center to move from trial to paid subscription.
  - Permissions: Resellers serve as administrators of customer tenants and are the first line of support for triaging and resolving issues.
  - In online model, resellers order through indirect provider portals and manage customers in Partner Center; no license file generation needed.
  - CSP program region availability restricts resellers to selling offers within their company's geographic region.
- [Onboarding experiences](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-experiences): As a partner, you can get your customers up to speed in a hurry with the right onboarding story. Learn about checklists and teaching tips in the onboarding framework.
  - Onboarding framework provides consistent experience for introducing users to the product itself across all users
  - Framework includes four components: welcome banner, checklist, teaching tips and tours, and signup context parameter
  - Welcome banner helps new users by presenting consistent onboarding without blocking product exploration
  - Teaching tips and tours educate users about pages and concepts in a sequential manner
  - Signup context enables partners to create customer-centric onboarding by passing profile information to Business Central
- [Selling Business Central apps through Marketplace](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sell-apps-appsource): Learn how to enable transactability in Marketplace and through CSP for Business Central apps.
- [Set Up Company Configuration Packages](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/set-up-standard-company-configuration-packages): Streamline your implementation process by turning a set of company types you use with most customers into company configuration packages available for reuse.
  - Create configuration packages containing setup data from a configured company for reuse with new companies.
  - Use configuration templates to set default values automatically for imported master data like customers and vendors.
  - Limit: Cannot import data to tables containing posted entries like customer, vendor, and item ledger entries.
  - Permissions: Users exporting packages need Direct Read permissions; users importing need Direct Insert and Direct Modify permissions.
  - Both source and target databases must have the same schema with identical table structure, primary keys, and field data types.
  - BLOB fields use base64 encoding by default; convert text to base64 before Excel export if editing is needed.
  - Status: Starting version 25.3, Create New Company uses Contoso Coffee demo data app instead of predefined packages.
  - In the observatory: [Page 8611 "Config. Question Area"](../../../objects/page/8611.md), [Page 8624 "Config. Package Fields"](../../../objects/page/8624.md), [Table 252 "General Posting Setup"](../../../objects/table/252.md), [Table 308 "No. Series"](../../../objects/table/308.md), [Table 309 "No. Series Line"](../../../objects/table/309.md), [Table 313 "Inventory Setup"](../../../objects/table/313.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 2500 "Extension Management"](../../../objects/page/2500.md)
- [Page 8610 "Config. Questionnaire"](../../../objects/page/8610.md) · captioned "Configuration Questionnaire" · on [Table 8610 "Config. Questionnaire"](../../../objects/table/8610.md)
- [Page 8613 "Config. Question Areas"](../../../objects/page/8613.md) · on [Table 8611 "Config. Question Area"](../../../objects/table/8611.md)
- [Page 8614 "Config. Package Card"](../../../objects/page/8614.md) · on [Table 8623 "Config. Package"](../../../objects/table/8623.md)
- [Page 8615 "Config. Packages"](../../../objects/page/8615.md) · captioned "Configuration Packages" · on [Table 8623 "Config. Package"](../../../objects/table/8623.md)
- [Page 8620 "Config. Template List"](../../../objects/page/8620.md) · captioned "Configuration Templates" · on [Table 8618 "Config. Template Header"](../../../objects/table/8618.md)
- [Page 8632 "Config. Worksheet"](../../../objects/page/8632.md) · captioned "Configuration Worksheet" · on [Table 8622 "Config. Line"](../../../objects/table/8622.md)

Learn also names 1 object with no object page: page/2502.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
