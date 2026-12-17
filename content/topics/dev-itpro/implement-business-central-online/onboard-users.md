---
id: topic/dev-itpro/implement-business-central-online/onboard-users
type: topic
title: Onboard users
summary: "Onboarding of new Business Central users: tools partners use to help customers become productive, including the Welcome banner, checklist, teaching tips, in-app tours, SignupContext trials, onboarding telemetry, and recommended apps. It answers how to build and customize these experiences."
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
  input_hash: faf8fa4d0475142ef5e037f1351979de0d944e12776a0fd213446b0c4f190495
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-signupcontext
    title: Create customer-centric onboarding experiences with the SignupContext parameter.
    date: "2025-01-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-checklist
    title: Get Users Started with the Checklist
    date: "2025-01-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-telemetry
    title: Measure Onboarding Progress Using Telemetry
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-welcome-banner
    title: Onboard new users with the Welcome banner
    date: "2025-01-30"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/recommend-apps
    title: Recommend Apps
    date: "2021-07-05"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-teaching-tips-tours
    title: Teaching tips and in-app tours for onboarding users
    date: "2025-01-30"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-signupcontext
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-checklist
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-telemetry
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-welcome-banner
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-experiences
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/recommend-apps
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-teaching-tips-tours
  objects:
    - object/page/4750
    - object/page/4751
  features: []
  topics:
    - topic/dev-itpro/implement-business-central-online
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Implement Business Central online
  - Onboard users
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online
children: []
coverage:
  learn: 7
  code: 2
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 4750
  - 4751
member_hash: c807159a2db057eed2bb708f11e263a6274eaf5b8945d81f1ed9b637b384c216
narrative: generated
---

# Onboard users

> Onboarding of new Business Central users: tools partners use to help customers become productive, including the Welcome banner, checklist, teaching tips, in-app tours, SignupContext trials, onboarding telemetry, and recommended apps. It answers how to build and customize these experiences.

Path: [Implement Business Central online](../implement-business-central-online.md) > Onboard users · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section describes the frameworks partners can use to help customers learn Business Central and reach productive use faster. The "Onboarding experiences" page gives the overview of the options: welcome banner, onboarding checklist, teaching tips, in-app tours and signup context.

The other pages each cover one tool. The Welcome banner page explains what new users see in CRONUS evaluation companies and in non-evaluation companies such as My Company. The checklist page covers guided experience items, assisted setup, manual setup and tours. Teaching tips and tours are written with AL properties such as AboutTitle and AboutText. The SignupContext page shows how to tailor unmanaged trials using prospect information from partner websites. Telemetry and Recommended Apps cover measuring progress and curating marketplace apps.

Start with the "Onboarding experiences" overview, then pick the page for the tool you want to build. Use the SignupContext page if you are shaping trials, and the telemetry page when you want to measure whether companies complete key processes.

## Key points

- The SignupContext parameter tailors trial onboarding to prospect information from partner websites, and applies to unmanaged trials, trial provisioning, EULA acceptance and checklist customization.
- The Welcome banner appears for new users in CRONUS evaluation companies and in non-evaluation companies like My Company, with different purposes and customization options.
- The checklist (2021 release wave 1) is built from guided experience items: assisted setup wizards, manual setup, tours and learning resources.
- Page and control teaching tips use AL properties such as AboutTitle and AboutText (2022 release wave 1); guidance covers tours, FactBox tips, report tips and rich text formatting.
- Onboarding telemetry signals automatically when companies complete sales invoices, purchase invoices, customer payments and vendor payments.
- Partners can extend onboarding telemetry with custom signals based on their own criteria.
- The Recommended Apps extension lets partners curate marketplace app lists per customer or business type with methods InsertApp, GetApp, UpdateApp, RefreshImage, DeleteApp and DeleteAllApps.

## Learn pages

- [Create customer-centric onboarding experiences with the SignupContext parameter.](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-signupcontext): Learn how you can use the SignupContext parameter to create customer-centric evaluation and onboarding experiences.
  - SignupContext parameter enables partners to create unmanaged trials without manual steps for all customers
  - Parameter passes prospect information from partner website to Business Central to tailor evaluation experience
  - Required keys are name identifying partner, appid for app to install, countrycode matching prospect tenant, eulaaccept set true
  - SignupContext is double-encoded before passing through sign-up process for proper URL redirect handling
  - When provisioned, trial environment installs app specified by appid if eulaaccept is true and countries match
  - Partner app must subscribe to OnSetSignupContext event to read values and set signup context enum field
  - Prerequisite: Partners must present EULA to users on their website and receive consent before setting eulaaccept to true
  - Limit: SignupContext not intended for test-driving apps; only for evaluation and onboarding to become paying customers
  - In the observatory: [Codeunit 150 "System Initialization"](../../../objects/codeunit/150.md), [Table 150 "Signup Context Values"](../../../objects/table/150.md)
- [Get Users Started with the Checklist](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-checklist): Learn how to customize the checklist that users can launch from the Welcome banner.
  - Checklist serves as onboarding platform where users access tasks by hitting Get started on Home page, revealing guided activities at their own pace.
  - Checklist content comprises setup tasks and learning material with progress indication that changes title and status to nudge users toward completion.
  - Checklist tasks point to pages, objects or external URLs in Business Central, enabling context-aware learning and gradual product exploration.
  - Checklist items reference Guided Experience Item records with types: Assisted Setup, Manual Setup, Learn, Tour, Spotlight Tour, Video, Application Feature.
  - Use Guided Experience codeunit facade functions to insert records: InsertManualSetup, InsertAssistedSetup, InsertLearnLink, InsertTour, InsertSpotlightTour, InsertVideo, InsertApplicationFeature.
  - Spotlight tours suppress other teaching tips and shine bright spotlight on core capabilities like Open in Excel or Share to Teams in sales scenarios.
  - Video type enables users to watch custom URL videos within Business Central window for feature explanation or training purposes.
  - Best practice: keep list to six items or less to avoid scrollbar, keep titles and descriptions short and include task benefits in descriptions.
  - In the observatory: [Table 1990 "Guided Experience Item"](../../../objects/table/1990.md), [Table 1991 "Checklist Item"](../../../objects/table/1991.md), [Table 1992 "Checklist Item Role"](../../../objects/table/1992.md), [Table 1993 "Checklist Item User"](../../../objects/table/1993.md)
- [Measure Onboarding Progress Using Telemetry](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-telemetry): Learn how you can use onboarding telemetry to measure customers' progress with onboarding to Dynamics 365 Business Central.
  - Sales signal emits when five posted sales invoices exist in the company
  - Purchase signal emits when five posted purchase invoices exist in the company
  - Customer payment signal emits when five posted customer payments exist
  - Vendor payment signal emits when five posted vendor payments exist
  - Completion signals emit once for each registered process when its criteria are met
  - Partners can extend Onboarding Signals framework by extending enum 7580 Onboarding Signal Type
  - Onboarding signal event IDs: AL0000EIW for started, AL0000EIV for completed
  - Limit: Onboarding criteria do not apply to evaluation companies and sandboxes
  - In the observatory: [Codeunit 7580 "Onboarding Signal"](../../../objects/codeunit/7580.md), [Enum 7580 "Onboarding Signal Type"](../../../objects/enum/7580.md), [Interface "Onboarding Signal"](../../../objects/interface/onboarding-signal.md), [Table 112 "Sales Invoice Header"](../../../objects/table/112.md), [Table 122 "Purch. Inv. Header"](../../../objects/table/122.md), [Table 17 "G/L Entry"](../../../objects/table/17.md)
- [Onboard new users with the Welcome banner](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-welcome-banner): Learn about the banner that displays when a user signs into a new company for the first time.
  - Welcome banner shown to users signing in to new company for first time with clear call to action
  - In CRONUS evaluation companies, banner highlights core capabilities to make prospects excited about subscribing
  - Business Manager Evaluation role receives banner in CRONUS; switching to Business Manager role hides banner
  - In My Company and non-evaluation companies, banner guides customer self-serve last-mile setup
  - Banner texts can be modified dynamically by subscribing to OnBeforeUpdateBannerLabels event
  - Limit: Business Manager Evaluation role experience may change across releases unlike code-related breaking changes
- [Onboarding experiences](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-experiences): As a partner, you can get your customers up to speed in a hurry with the right onboarding story. Learn about checklists and teaching tips in the onboarding framework.
  - Onboarding framework provides consistent experience for introducing users to the product itself across all users
  - Framework includes four components: welcome banner, checklist, teaching tips and tours, and signup context parameter
  - Welcome banner helps new users by presenting consistent onboarding without blocking product exploration
  - Teaching tips and tours educate users about pages and concepts in a sequential manner
  - Signup context enables partners to create customer-centric onboarding by passing profile information to Business Central
- [Recommend Apps](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/recommend-apps): Curate a collection of Dynamics 365 apps that your customers can choose from with the Recommended Apps extension.
  - Recommended Apps extension is per-tenant extension that curates list of apps for specific customers or business types.
  - Prerequisite: Only apps available on Marketplace can be added to the recommended collection.
  - Prerequisite: Update app.json file with dependency on Recommended Apps per-tenant extension.
  - Use Recommended Apps codeunit methods to insert, get, update, delete apps and refresh app logos.
  - Step: Deploy collection to customer tenants to display Recommended Apps page with install links.
  - In the observatory: [Codeunit 4750 "Recommended Apps"](../../../objects/codeunit/4750.md), [Table 4750 "Recommended Apps"](../../../objects/table/4750.md)
- [Teaching tips and in-app tours for onboarding users](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-teaching-tips-tours): Learn about the teaching tips that you can apply to your Business Central to help users get started.
  - Teaching tips are defined using AboutTitle and AboutText AL properties at page level or control level
  - Page teaching tip answers what page is about and what user can do, titles typically use plural form for lists
  - Tours are sequential teaching tips guiding users around page and showing where to find things
  - Control teaching tips point to input fields or actions, explaining meaning or timing rather than instructing steps
  - Teaching tips support rich text formatting including bold for page names and keyboard shortcuts
  - FactBox teaching tips supported on all page types in factboxes; hosting page must have page teaching tip
  - Report request pages can have teaching tips using AboutTitle and AboutText properties
  - Limit: Cannot add teaching tips to actions or control add-ins in factboxes

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 4750 "Recommended Apps List"](../../../objects/page/4750.md) · captioned "Recommended Apps" · on [Table 4750 "Recommended Apps"](../../../objects/table/4750.md)
- [Page 4751 "Recommended App Card"](../../../objects/page/4751.md) · on [Table 4750 "Recommended Apps"](../../../objects/table/4750.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
