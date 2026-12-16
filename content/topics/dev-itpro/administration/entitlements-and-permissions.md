---
id: topic/dev-itpro/administration/entitlements-and-permissions
type: topic
title: Entitlements and permissions
summary: "Entitlements and permissions in Business Central: how license-based entitlements, permissions and permission sets differ, how the license plans are structured, and what the special permission sets (SUPER, D365 BASIC, SYSTEM APP) provide. It answers questions about access control and licensing."
tier: official
language: en
system: administration
review:
  state: reviewed
  by: opus
  at: "2026-10-07T02:27:55.273Z"
  flags: []
generated:
  at: "2026-12-16T01:07:55.971Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 8cb0c77812fa15a7503e3f80ba3dbf9ed845e46b41b074eff8e36ede0276aa5a
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-signupcontext
    title: Create customer-centric onboarding experiences with the SignupContext parameter.
    date: "2025-01-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlements-and-permissionsets-overview
    title: Entitlements and permission sets overview
    date: "2024-11-18"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/licensing
    title: Licensing in Business Central
    date: "2024-08-08"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-special-permission-sets
    title: Special permission sets
    date: "2024-11-13"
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
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlements-and-permissionsets-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-checklist
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/licensing
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-telemetry
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-welcome-banner
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-experiences
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/recommend-apps
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-special-permission-sets
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-teaching-tips-tours
  objects:
    - object/page/4750
    - object/page/4751
  features: []
  topics:
    - topic/dev-itpro/administration
  localizations: []
  videos: []
  posts:
    - post/thedynamicsexplorer-com/37042
    - post/yzhums-com/16503
    - post/yzhums-com/77046
  guidelines: []
learn_toc_path:
  - Administration
  - Entitlements and permissions
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/administration
children: []
coverage:
  learn: 10
  code: 2
  video: 0
  blog: 3
  guideline: 0
bc_forms:
  - 4750
  - 4751
member_hash: 56da8cf58ea13fa4514fbd6f4f91d899f7437a8a00da169e9b9555a41f6ac6b4
narrative: generated
---

# Entitlements and permissions

> Entitlements and permissions in Business Central: how license-based entitlements, permissions and permission sets differ, how the license plans are structured, and what the special permission sets (SUPER, D365 BASIC, SYSTEM APP) provide. It answers questions about access control and licensing.

Path: [Administration](../administration.md) > Entitlements and permissions · tier official · system administration · narrative reviewed (checked by Opus)

## Overview

This section covers how access to Business Central is controlled. Entitlements come from the license, permissions are assigned by an administrator, and permission sets are logical groups of permissions. The overview page explains these terms and includes upgrade considerations from versions prior to 18.0.

The licensing page describes the plans: Essentials, Premium, Team Member and External Accountant, along with entitlements, user groups and device licenses. The special permission sets page defines sets such as SUPER, SECURITY, LOGIN, D365 BASIC, SYSTEM APP - BASIC and SYSTEM APP - ADMIN, and the access each gives.

Start with the overview to learn the concepts, then read the licensing page to see which plan grants which entitlements. Use the special permission sets page as a reference when assigning or troubleshooting access.

## Key points

- Entitlements are license-based access, permissions are assigned by administrators, and permission sets are logical groups of permissions.
- Permission sets have scopes, and include system permission sets and user-defined permission sets; AL object permissions are also covered.
- The overview includes upgrade considerations from versions prior to 18.0.
- License plans covered: Essentials, Premium, Team Member and External Accountant.
- Licensing also covers user groups and device licenses.
- Licensing page references 2020 release wave 2, 2022 release wave 1, version 17.0 and version 25.0.
- Special permission sets include SUPER, SECURITY, LOGIN, D365 BASIC, SYSTEM APP - BASIC and SYSTEM APP - ADMIN.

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
- [Entitlements and permission sets overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlements-and-permissionsets-overview): Learn about the different built-in methods to control which users can do what so that you can design the Business Central permission sets more precisely.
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
- [Licensing in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/licensing): Provides an overview of the licensing in Business Central
  - In the observatory: [Page 9852 "Effective Permissions"](../../../objects/page/9852.md), [Table 9007 "User Group Plan"](../../../objects/table/9007.md)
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
- [Special permission sets](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-special-permission-sets): Learn about built-in permissions sets that carry special meaning in Business Central.
  - SUPER permission set allows read, use, update, and delete of all data and application objects.
  - Business Central requires at least one user assigned SUPER permission set in each database.
  - First user created is automatically assigned SUPER permission set; cannot be modified.
  - SUPER (DATA) permission set allows data operations but not system changes; for accounting managers.
  - SECURITY permission set manages other permission sets; users can assign perms only matching their own.
  - Intelligent Cloud permission set grants read access to all data during migration.
  - LOGIN permission set grants minimum permissions needed to sign in without role center access.
  - Status: USERGROUP permission set is deprecated in Business Central online; use SECURITY instead.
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

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Dynamics 365 Business Central – Why when I create new users do they get full access by default](../../../posts/thedynamicsexplorer-com/37042.md) (community post): "edit the licence, turn on Customise Permissions and delete permission sets"
- [Dynamics 365 Business Central Cloud (SaaS): Find out when your license expires (expiration date)](../../../posts/yzhums-com/16503.md) (community post): "Checking Business Central license expiration dates in the Microsoft 365 admin center"
- [Dynamics 365 Business Central: How to easily check users and their licenses (User Details)](../../../posts/yzhums-com/77046.md) (community post): "centralized view of user licensing information in one convenient location"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 4750 "Recommended Apps List"](../../../objects/page/4750.md) · captioned "Recommended Apps" · on [Table 4750 "Recommended Apps"](../../../objects/table/4750.md)
- [Page 4751 "Recommended App Card"](../../../objects/page/4751.md) · on [Table 4750 "Recommended Apps"](../../../objects/table/4750.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
