---
id: topic/dev-itpro/development/extension-lifecycle
type: topic
title: Extension lifecycle
summary: Extension lifecycle in Business Central covers the phases of an extension from development to deprovisioning, extension types and scopes (global, per-tenant, DEV), and moving apps between scopes. It answers questions about testing, translation, deployment, updates, hotfixes, migration and deprecating code.
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-07T00:55:30.305Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 78cd158d92973ff3efee4ef1c7a96ef001abee38f69695b0e80e050146c67e50
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-application-example-purchase-invoice-discounts
    title: Application Testing Example to Test Purchase Invoice Discounts
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-deprecation-guidelines
    title: Best Practices for Deprecation of AL Code
    date: "2024-04-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-test
    title: Business Central App Testing FAQ
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-creating-handler-methods
    title: Create Handler Methods for Automated Tests
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testrunner-codeunits
    title: Create Test Runner Codeunits in AL
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-deprecating-with-statements-overview
    title: Deprecating explicit and implicit with statements
    date: "2025-05-21"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-scenarios-moving-table-fields
    title: Development process for moving tables and fields between extensions
    date: "2026-12-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ext-dev-lifecycle-overview
    title: Extension Development Lifecycle Overview
    date: "2025-05-21"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-types-and-scope
    title: Extension types and scope
    date: "2026-08-10"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-update
    title: FAQ About Updating Your Business Central App
    date: "2026-12-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-generating-delta-files
    title: Generating Delta files
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-hotfixing-appsource-app
    title: Hotfix a Marketplace App in Business Central
    date: "2026-12-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-unpublish-and-uninstall-extension-v2
    title: How to Unpublish and Uninstall an Extension
    date: "2022-05-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-life-cycle
    title: Lifecycle of Apps and Extensions
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-update-app-life-cycle-faq
    title: Lifecycle of Apps and Extensions FAQ
    date: "2026-12-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-maintain
    title: Maintain Marketplace apps and per-tenant extensions
    date: "2026-10-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-offer
    title: Manage and Submit Business Central Offers FAQ
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-deprecation-timeline
    title: Microsoft Timeline for Deprecating Code in Business Central
    date: "2025-05-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migrate-table-fields
    title: Migrating Tables and Fields Between Extensions
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migration-json-file
    title: Migration JSON file
    date: "2025-05-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-moving-scope
    title: Moving between extension scopes
    date: "2025-05-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-move-table-fields-between-extensions
    title: Moving tables and fields between extensions
    date: "2025-03-31"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migrate-table-fields-down
    title: Moving Tables and Fields to Extensions Down the Dependency Graph
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migrate-table-fields-up
    title: Moving Tables and Fields to Extensions Up the Dependency Graph
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-performance-toolkit
    title: Performance Toolkit extension
    date: "2024-02-21"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-how-publish-and-install-an-extension-v2
    title: Publishing and Installing an Extension
    date: "2025-02-05"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-codeunits-and-test-methods
    title: Test Codeunits and Test Methods in AL
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-pages
    title: Test Pages for Automated Business Central Tests
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-application
    title: Testing the application overview
    date: "2025-09-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-translations-overview
    title: Translations Overview
    date: "2021-06-15"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-customization-update-lifecycle
    title: Update Lifecycle for Tenant Customizations
    date: "2026-11-05"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-upgrading-extensions
    title: Upgrading Extensions in Business Central
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-upgrade-appsource-app-in-prod
    title: Upgrading Marketplace Apps in Production
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-work-with-translation-files
    title: Work with XLIFF Translation Files
    date: "2026-08-25"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-install-code
    title: Writing Extension Installation Code
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ext-dev-lifecycle-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-types-and-scope
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-moving-scope
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development
    - topic/dev-itpro/development/extension-lifecycle/moving-tables-and-fields-between-extensi
    - topic/dev-itpro/development/extension-lifecycle/migration
    - topic/dev-itpro/development/extension-lifecycle/translation
    - topic/dev-itpro/development/extension-lifecycle/testing
    - topic/dev-itpro/development/extension-lifecycle/deploying-and-installing
    - topic/dev-itpro/development/extension-lifecycle/updating-and-hotfixing
    - topic/dev-itpro/development/extension-lifecycle/deprecating-code
  localizations: []
  videos:
    - video/dSPRY1_f1S0
    - video/Gjs00Wy0HlI
    - video/vDGrVHQHLA0
    - video/weDf53bJOL4
    - video/WU2fLjIQSuU
  posts:
    - post/demiliani-com/12116
    - post/demiliani-com/12123
    - post/demiliani-com/12422
  guidelines: []
  changes:
    - change/al-go/2441
    - change/bcapps/12671
    - change/bcapps/13720
    - change/bcapps/13739
    - change/bcapps/14616
    - change/bcapps/9601
    - change/bcquality/177
    - change/bcquality/93
learn_toc_path:
  - Development
  - Extension lifecycle
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development
children:
  - topic/dev-itpro/development/extension-lifecycle/moving-tables-and-fields-between-extensi
  - topic/dev-itpro/development/extension-lifecycle/migration
  - topic/dev-itpro/development/extension-lifecycle/translation
  - topic/dev-itpro/development/extension-lifecycle/testing
  - topic/dev-itpro/development/extension-lifecycle/deploying-and-installing
  - topic/dev-itpro/development/extension-lifecycle/updating-and-hotfixing
  - topic/dev-itpro/development/extension-lifecycle/deprecating-code
coverage:
  learn: 35
  code: 0
  video: 5
  blog: 3
  guideline: 0
bc_forms:
  - 149000
  - 149001
  - 149003
  - 149004
  - 149005
  - 149006
  - 149007
  - 149008
  - 149009
member_hash: c0d4866c16084204cf993cc5fa286033b6acd8eb67519ff6500f2079239ede22
narrative: generated
---

# Extension lifecycle

> Extension lifecycle in Business Central covers the phases of an extension from development to deprovisioning, extension types and scopes (global, per-tenant, DEV), and moving apps between scopes. It answers questions about testing, translation, deployment, updates, hotfixes, migration and deprecating code.

Path: [Development](../development.md) > Extension lifecycle · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

The extension lifecycle section describes the full path of a Business Central extension: planning, development, testing, deployment, operations and monitoring, through to deprovisioning. The overview page gives the big picture. Start there, then read the pages on extension types and scope.

Extension types define where an app can run. Global apps are installed from Marketplace, per-tenant extensions (PTE) go to specific environments, and DEV extensions are for sandbox development only. A further page explains how to move an app between PTE, DEV and Marketplace scopes, including identity, naming and ID range requirements.

The subtopics cover each stage in more detail: testing, translation with XLIFF, deploying and installing, updating and hotfixing, and deprecating code. Two more cover migration: generating .delta files for conversion to extensions, and moving tables and fields between extensions on-premises.

## Key points

- Extension types: global apps from Marketplace, per-tenant extensions for specific environments, and DEV extensions for sandbox development only.
- Moving between scopes (PTE, DEV, Marketplace) has identity, naming and ID range requirements for each transition. The page lists 2023 release wave 2.
- Testing uses AL test codeunits, test methods, test pages, handler methods and test runners. It also covers the Performance Toolkit and Marketplace testing expectations.
- Deploying and installing covers publish, sync, install, upgrade, unpublish and uninstall, install code, and submitting offers in Partner Center.
- Updating and hotfixing covers versioning, validation, breaking changes, upgrade code, data migration during upgrades, and Marketplace update submission.
- Deprecating code uses preprocessor directives and Obsolete properties. It covers CLEAN symbols, warnings AL0604 and AL0606, the removal timeline, and deprecation of 'with' statements.
- Translation uses XLIFF files. Layered sources override each other by language priority and app dependencies.
- On-premises migration covers Compare-NAVApplicationObject for .delta files, and moving tables and fields with MovedTo and MovedFrom (move-down, move-up and lateral moves).

## Subtopics

- [Moving tables and fields between extensions (on-premises)](extension-lifecycle/moving-tables-and-fields-between-extensi.md) (2 pages)
- [Migration](extension-lifecycle/migration.md) (5 pages)
- [Translation](extension-lifecycle/translation.md) (2 pages)
- [Testing](extension-lifecycle/testing.md) (8 pages)
- [Deploying and installing](extension-lifecycle/deploying-and-installing.md) (6 pages)
- [Updating and hotfixing](extension-lifecycle/updating-and-hotfixing.md) (6 pages)
- [Deprecating code](extension-lifecycle/deprecating-code.md) (3 pages)

## More Learn pages

- [Extension Development Lifecycle Overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ext-dev-lifecycle-overview): Explains the phases involved in the lifecycle of developing an extension.
- [Extension types and scope](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-types-and-scope): Extension types for Business Central explained: global apps, per-tenant extensions, and DEV extensions. Learn how scope and environment affect each type.
- [Moving between extension scopes](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-moving-scope): Describes how an extension in one scope can be moved into another scope in Business Central.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#2441 Skip test projects when determining release artifacts](../../../changes/al-go/2441.md) (code change): "Skip test projects when determining release artifacts. The DetermineArtifactsForRelease action"
- [#12671 Fix extension settings actions and repeated marketplace installation](../../../changes/bcapps/12671.md) (code change): "extension lifecycle actions like Uninstall, and prevents repeated marketplace installation prompts"
- [#13720 Split the MS-STD configuration package into functional-area packages](../../../changes/bcapps/13720.md) (code change): "MS-STD configuration package is split into nine functional-area packages"
- [#13739 [Master]-Sales/Purchase Price List activation allows Duplicate Lines when the Price List is Inactive.](../../../changes/bcapps/13739.md) (code change): "Price list activation no longer allows duplicate lines when the list was inactive"
- [#14616 [MCP] Repair orphaned configuration tools during upgrade](../../../changes/bcapps/14616.md) (code change): "An upgrade cleanup removes orphaned MCP Configuration Tool records"
- [#9601 Reset workflow templates no longer removes steps from active workflows](../../../changes/bcapps/9601.md) (code change): "Reset workflow templates no longer removes steps from active workflows"
- [#177 Add retention policy knowledge to the privacy domain](../../../changes/bcquality/177.md) (code change): "Added guidance to the privacy domain in BCQuality about registering extension-owned tables"
- [#93 Fix lifecycle compatibility guidance](../../../changes/bcquality/93.md) (code change): "Knowledge articles and samples on error handling, events, interfaces, upgrade, testing, web services"
- [Dynamics 365 Business Central: automatic PTE unpublishing after update.](../../../posts/demiliani-com/12116.md) (community post): "automatically unpublishes PTE versions that are no longer installed"
- [Dynamics 365 Business Central on-prem: be careful when referencing .NET assemblies across versions.](../../../posts/demiliani-com/12123.md) (community post): "extensions must be compiled with .NET Standard assemblies when published to service tiers"
- [Dynamics 365 Business Central on-premises: accessing embedded in-app resources from runtime packages.](../../../posts/demiliani-com/12422.md) (community post): "Extensions can declare resource folders using the resourceFolders property"
- [AL Go for GitHub February Office Hour](../../../videos/dSPRY1_f1S0.md) (video): "Private repository support in AL-Go"
- [What's New: AL-Go for GitHub on Build and Performance (2025 release wave 1)](../../../videos/Gjs00Wy0HlI.md) (video): "What's New: AL-Go for GitHub on Build and Performance"
- [AL-Go for Github May Office Hour](../../../videos/vDGrVHQHLA0.md) (video): "AL-Go for Github May Office Hour"
- [What's New in AL: Go for GitHub (2024 release wave 2)](../../../videos/weDf53bJOL4.md) (video): "What's New in AL: Go for GitHub (2024 release wave 2)"
- [What's New: AL Go for GitHub (2023 release wave 2)](../../../videos/WU2fLjIQSuU.md) (video): "Update AL Go system files workflow"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

Learn also names 9 objects with no object page: page/149000, page/149001, page/149003, page/149004, page/149005, page/149006, page/149007, page/149008, page/149009.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
