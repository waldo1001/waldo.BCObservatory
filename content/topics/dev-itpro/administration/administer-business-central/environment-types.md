---
id: topic/dev-itpro/administration/administer-business-central/environment-types
type: topic
title: Environment types
summary: "Business Central environment types: production, sandbox, preview, test and demo environments. It answers which type to use for a purpose, how quotas apply, how to try upcoming major updates, and how to set up trial or demo environments."
tier: official
language: en
system: administration
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2027-01-02T00:33:12.258Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 16f35db6f8c0ac975b5cc54e0a7cef7339316f10f51bb0448bdec2e188b0bb80
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment-extend-enhancements
    title: Add enhancements to Business Central demo environments
    date: "2026-06-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment
    title: Prepare demonstration environments for Business Central
    date: "2026-06-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/preview-environments
    title: Prepare for Major Updates with Preview Environments
    date: "2026-12-10"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/test-environment
    title: Preparing test environments of Business Central
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/environment-types
    title: Production and Sandbox Environments
    date: "2024-11-12"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment-mdx
    title: Set up Microsoft 365 and Business Central demo environments with MDX
    date: "2026-06-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment-trial
    title: Use trial and sandbox demo environments
    date: "2026-06-24"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/preview-environments
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/test-environment
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/environment-types
  objects:
    - object/page/2500
    - object/page/20350
  features: []
  topics:
    - topic/dev-itpro/administration/administer-business-central
    - topic/dev-itpro/administration/administer-business-central/environment-types/demo-environments
  localizations: []
  videos:
    - video/42adOzECiA0
    - video/HixajKEd-A4
    - video/q7ZokiKuhcw
    - video/qwEnuR0vgYo
    - video/TBBlYpwbAFk
  posts:
    - post/duiliotacconi-com/1748
    - post/yzhums-com/68813
    - post/yzhums-com/75718
    - post/yzhums-com/76863
  guidelines: []
learn_toc_path:
  - Administration
  - Administer Business Central
  - Environment types
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/administration/administer-business-central
children:
  - topic/dev-itpro/administration/administer-business-central/environment-types/demo-environments
coverage:
  learn: 7
  code: 2
  video: 5
  blog: 4
  guideline: 0
bc_forms:
  - 2500
  - 2502
  - 20350
member_hash: 77b8910ccbd9095c34727e3a0b5b16e9250215ba2facec88b923e08941cde388
narrative: generated
---

# Environment types

> Business Central environment types: production, sandbox, preview, test and demo environments. It answers which type to use for a purpose, how quotas apply, how to try upcoming major updates, and how to set up trial or demo environments.

Path: [Administration](../../administration.md) > [Administer Business Central](../administer-business-central.md) > Environment types · tier official · system administration · narrative **unreviewed** (model text not yet checked)

## Overview

Business Central online offers several environment types for different purposes. Production and sandbox environments are the base: partner sandboxes give a cost-effective option for nonproduction work, with full premium functionality, and environment and storage quotas depend on licenses.

Preview environments are sandbox environments on preview versions, marked (Preview) in the admin center. They let you review new features, validate extensions and prepare for major updates during the public preview (March/September) or early access preview periods. Test environments can be created as 30-day trials via Partner Center, or as dedicated environments for resellers and partners who test or demonstrate functionality.

Start with the Production and Sandbox Environments page to understand the basics and quotas. Then use the preview and test pages for update readiness and trials. The Demo environments subtopic covers choosing between MDX, prospect trial and sandbox setups, and enhancing them with Contoso Coffee data and connections.

## Key points

- Production and sandbox environments differ in use; partner sandboxes are a cost-effective option for nonproduction scenarios with full premium functionality.
- Environment quota and storage quota are based on licenses.
- Preview environments are sandboxes on preview versions, marked (Preview) in the admin center.
- Use preview environments to test new features, validate extensions and prepare for updates during public preview (March/September) or early access preview.
- Preview topics cover automatic updates, environment transfer and feedback submission.
- Test environments can be 30-day trials created via Partner Center, or dedicated partner or reseller environments.
- Demo environments subtopic compares MDX, prospect trial and sandbox setups and how to set up each.
- Demos can be enhanced with Contoso Coffee data, connectivity apps, and Dynamics 365 Sales, Field Service and Dataverse connections.

## Subtopics

- [Demo environments](environment-types/demo-environments.md) (4 pages)

## More Learn pages

- [Prepare for Major Updates with Preview Environments](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/preview-environments): Learn how to use Business Central preview sandboxes to test upcoming features and prepare for major updates, including early access update risks.
  - Status: Public preview runs in March and September each year, the months before a major update release.
  - Preview environments are sandbox environments running a preview version of Business Central before general availability.
  - Step: To create a new preview environment, use the admin center, select sandbox type, choose a version marked (Preview), and confirm.
  - Step: To update an existing sandbox to preview, schedule an update on a sandbox and select a version marked (Preview) as target.
  - Prerequisite: Only Partner Sandbox license tenants can create environments during early access preview periods.
  - Limit: Early access preview only supports DE, GB, and US localizations.
  - Early access preview environments auto-update every Sunday with the latest build; you cannot manage or reschedule this.
  - Export any data, setup, and customizations before the preview period ends, as preview environments are deleted 30 days after general availability.
- [Preparing test environments of Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/test-environment): Get an overview of your options for deploying test environments for Dynamics 365 Business Central for performance testing.
  - Partners can create test environments for testing or pre-sales demonstrations.
  - Test environments based on free 30-day trials require CSP access in Partner Center.
  - Step: In Partner Center, create new test customer with test domain like contoso.onmicrosoft.com.
  - Step: Subscribe to Dynamics 365 Business Central Premium Trial providing 25 licenses for 30 days.
  - Step: Create test user and assign 1 Premium license; may take 10 minutes for licenses to display.
  - Environment created automatically when first logging in with user credentials to Business Central.
- [Production and Sandbox Environments](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/environment-types): Learn about the differences between production and sandbox environments for Dynamics 365 Business Central.
  - Production environments managed via admin center or Administration Center API.
  - Partner Sandbox license available to partners with valid MPN ID for nonproduction scenarios.
  - Limit: Partner Sandbox license strictly for partner nonproduction use; cannot be used for customers or production.
  - Five Partner Sandbox licenses grant one production plus three sandbox environments with 105 GB storage.
  - Each five additional Partner Sandbox licenses add three sandbox environments and 25 GB storage.
  - Partner Sandbox licenses available via experience.dynamics.com; payment by credit card or invoice for over 500 dollars.
  - Sandbox environments can have production data copied in for testing and demonstration purposes.
  - In the observatory: [Codeunit 1886 "Environment Cleanup"](../../../../objects/codeunit/1886.md), [Codeunit 8912 "Environment Cleanup Subs"](../../../../objects/codeunit/8912.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Cloud Customer Management System (CCMS): to avoid reinventing the wheel](../../../../posts/duiliotacconi-com/1748.md) (community post): "environment lists, rescheduling updates, installed apps and available updates"
- [Dynamics 365 Business Central: How to determine whether the current environment is Sandbox or Production](../../../../posts/yzhums-com/68813.md) (community post): "Determining whether a Business Central environment is Sandbox or Production"
- [The public preview for Dynamics 365 Business Central 2026 release wave 2 (BC29) is available](../../../../posts/yzhums-com/75718.md) (community post): "preview sandboxes are created from the Business Central admin center"
- [The Early Access Preview for Dynamics 365 Business Central 2027 release wave 1 (BC30) is available](../../../../posts/yzhums-com/76863.md) (community post): "Sandboxes can be created in US, DE, or GB regions from the Business Central admin center"
- [What's New: Upgrade to Preview (2025 release wave 2)](../../../../videos/42adOzECiA0.md) (video): "preview upgrade; sandbox environment; admin center; version management"
- [What's new: Match Production Database Configuration (2026 release wave 2)](../../../../videos/HixajKEd-A4.md) (video): "sandbox configuration; production database matching; environment management"
- [Use Company Badges to Identify the Company](../../../../videos/q7ZokiKuhcw.md) (video): "sandbox environments; production environments; company information"
- [Business Central 29.0 Is GA: New Environment](../../../../videos/qwEnuR0vgYo.md) (video): "environment creation; sandbox production setup; localization; upgrade scheduling"
- [What's New: Environment-Level Access Controls for Delegated Administrators (2024 release wave 2)](../../../../videos/TBBlYpwbAFk.md) (video): "environment-level security; Environment details page partner access setting"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 2500 "Extension Management"](../../../../objects/page/2500.md) · via [Demo environments](environment-types/demo-environments.md)
- [Page 20350 "Connectivity Apps"](../../../../objects/page/20350.md) · on [Table 20350 "Connectivity App"](../../../../objects/table/20350.md) · via [Demo environments](environment-types/demo-environments.md)

Learn also names 1 object with no object page: page/2502.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
