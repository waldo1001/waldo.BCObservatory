---
id: topic/dev-itpro/administration/understand-business-central-online/environment-types
type: topic
title: Environment types
summary: "Environment types in Business Central online: production, sandbox, preview, test and demo environments. It answers questions about which environment to use, how to prepare for major updates, how to create trial or partner test environments, and how quotas apply."
tier: official
language: en
system: administration
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-14T00:44:21.067Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 951c897ed0d44aec8c568fdfa35921281c250905e02ffe7c494d3bd772209d8d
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
    - topic/dev-itpro/administration/understand-business-central-online
    - topic/dev-itpro/administration/understand-business-central-online/environment-types/demo-environments
  localizations: []
  videos:
    - video/_6bYqpKzL8s
    - video/42adOzECiA0
  posts:
    - post/aardvarklabs-blog/4257
    - post/yzhums-com/74594
  guidelines: []
learn_toc_path:
  - Administration
  - Understand Business Central online
  - Environment types
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/administration/understand-business-central-online
children:
  - topic/dev-itpro/administration/understand-business-central-online/environment-types/demo-environments
coverage:
  learn: 7
  code: 2
  video: 2
  blog: 2
  guideline: 0
bc_forms:
  - 2500
  - 2502
  - 20350
member_hash: 77b8910ccbd9095c34727e3a0b5b16e9250215ba2facec88b923e08941cde388
narrative: generated
---

# Environment types

> Environment types in Business Central online: production, sandbox, preview, test and demo environments. It answers questions about which environment to use, how to prepare for major updates, how to create trial or partner test environments, and how quotas apply.

Path: [Administration](../../administration.md) > [Understand Business Central online](../understand-business-central-online.md) > Environment types · tier official · system administration · narrative **unreviewed** (model text not yet checked)

## Overview

Business Central online offers several kinds of environments for different purposes. Production and sandbox environments are the core types. Partner sandboxes give a cost-effective option for nonproduction scenarios and include full premium functionality. Environment and storage quotas depend on the licenses.

Preview environments are sandbox environments on preview versions, marked (Preview) in the admin center. They let you review new features, validate extensions and prepare for major updates during the public preview (March/September) or early access preview periods. Test environments can be created as 30-day trials through Partner Center, or as dedicated environments for resellers and partners who test or demonstrate functionality.

Start with the Production and Sandbox Environments page to understand the basic types and quotas. Then use the preview and test environment pages for update readiness and trials. The Demo environments subtopic helps you choose between an MDX demo environment, a prospect trial and a sandbox, and covers setup and enhancements.

## Key points

- Production and sandbox are the main online environment types, with environment and storage quotas based on licenses.
- Partner sandboxes offer a cost-effective option for nonproduction scenarios with full premium functionality.
- Preview environments are sandboxes on preview versions, marked (Preview) in the admin center.
- Preview periods include public preview (March/September) and early access preview, used to test new features and validate extensions before the April and October major versions.
- Preview environments support automatic updates, environment transfer and feedback submission.
- Test environments can be 30-day trials created via Partner Center, or dedicated partner environments for testing and demos.
- The Demo environments subtopic compares MDX demo environments, prospect trials and sandboxes, and covers Contoso Coffee demo data, connectivity apps, and Sales and Field Service integrations.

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

- [Business Central’s New Match Production Configuration Feature Explained](../../../../posts/aardvarklabs-blog/4257.md) (community post): "sandbox environments temporarily adopt the same database performance characteristics"
- [Dynamics 365 Business Central Cloud: Production vs. Sandbox Environments – Key Differences](../../../../posts/yzhums-com/74594.md) (community post): "Production environments are deployed on dedicated Azure performance tiers"
- [Upgrade Business Central Sandbox to Preview Version](../../../../videos/_6bYqpKzL8s.md) (video): "Update existing sandbox to preview version"
- [What's New: Upgrade to Preview (2025 release wave 2)](../../../../videos/42adOzECiA0.md) (video): "Upgrade to Preview sandbox environment admin center version management"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 2500 "Extension Management"](../../../../objects/page/2500.md) · via [Demo environments](environment-types/demo-environments.md)
- [Page 20350 "Connectivity Apps"](../../../../objects/page/20350.md) · on [Table 20350 "Connectivity App"](../../../../objects/table/20350.md) · via [Demo environments](environment-types/demo-environments.md)

Learn also names 1 object with no object page: page/2502.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
