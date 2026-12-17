---
id: topic/dev-itpro/development/extension-lifecycle/deploying-and-installing
type: topic
title: Deploying and installing
summary: Deploying and installing covers how Business Central extensions are published, synchronized, installed, upgraded, unpublished and uninstalled, and how to write install code. It also covers keeping Marketplace apps and per-tenant extensions current and submitting offers in Partner Center. Use it for extension lifecycle and deployment questions.
tier: official
language: en
system: development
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
  input_hash: 02743105586d2443f1379c2eb99c15c8735c0294d38e790728bd2401d8ffe6a9
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-unpublish-and-uninstall-extension-v2
    title: How to Unpublish and Uninstall an Extension
    date: "2022-05-23"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-how-publish-and-install-an-extension-v2
    title: Publishing and Installing an Extension
    date: "2025-02-05"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-install-code
    title: Writing Extension Installation Code
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-unpublish-and-uninstall-extension-v2
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-maintain
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-offer
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-how-publish-and-install-an-extension-v2
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-upgrade-appsource-app-in-prod
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-install-code
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/extension-lifecycle
  localizations: []
  videos:
    - video/gGgIx5EOXTE
    - video/JKsLjwSh0SQ
    - video/xr8C3c6WhOI
  posts:
    - post/aardvarklabs-blog/4023
    - post/demiliani-com/12116
    - post/demiliani-com/12123
    - post/demiliani-com/12422
    - post/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-1170961607735589786--c4e7aa9368
    - post/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-2501623073598492643--ce507d65a8
    - post/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-4170283845656390088--fa392893b1
    - post/thatnavguy-com/https-thatnavguy-com-blog-2026-bc-friday-tips-85-schedule-pte-extension-updates--b3aee1ab46
    - post/thatnavguy-com/https-thatnavguy-com-blog-2026-introducing-bc-mission-control--6418abfaea
    - post/thinkaboutit-be/8313
    - post/yzhums-com/69809
    - post/yzhums-com/69918
    - post/yzhums-com/74541
    - post/yzhums-com/76570
  guidelines: []
  changes:
    - change/al-go/2376
    - change/al-go/2407
    - change/al-go/2465
    - change/bcapps/10046
    - change/bcapps/11065
    - change/bcapps/12626
    - change/bcapps/13558
    - change/bcapps/14619
learn_toc_path:
  - Development
  - Extension lifecycle
  - Deploying and installing
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/extension-lifecycle
children: []
coverage:
  learn: 6
  code: 0
  video: 3
  blog: 14
  guideline: 0
bc_forms: []
member_hash: 659e40a27cf83dd47d095cf06e5ddc91324a34d494c1df16216ce90809e92d5d
narrative: generated
---

# Deploying and installing

> Deploying and installing covers how Business Central extensions are published, synchronized, installed, upgraded, unpublished and uninstalled, and how to write install code. It also covers keeping Marketplace apps and per-tenant extensions current and submitting offers in Partner Center. Use it for extension lifecycle and deployment questions.

Path: [Development](../../development.md) > [Extension lifecycle](../extension-lifecycle.md) > Deploying and installing · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers the practical steps of moving an extension through its lifecycle on a Business Central server. The core flow is to publish the package to the server, synchronize it with the tenant database, and install it for users. The pages describe this with the publish-navapp, sync-navapp and install-navapp cmdlets and the extension management page.

Related pages cover what happens around install. One explains how to write install code with install codeunits. Others explain upgrading Marketplace apps in production by uninstalling and reinstalling, and the three levels of removal: uninstall, unpublish and clean-mode synchronization.

For publishers and resellers, one page covers maintaining Marketplace apps and per-tenant extensions across major and minor releases, and an FAQ covers submitting and publishing offers in Partner Center. Start with Publishing and Installing an Extension for the basic flow, then go to the page that fits your task.

## Key points

- Deploying an extension means publishing the package to the server (publish-navapp), synchronizing it with the tenant database (sync-navapp), and installing it (install-navapp) or using the extension management page.
- Install code uses an install codeunit with the OnInstallAppPerCompany and OnInstallAppPerDatabase triggers for company-related and database-related operations.
- Install code can populate data, call services, send telemetry and check versions, using the ModuleInfo data type, DataVersion property and NAVApp.GetCurrentModuleInfo method.
- Removal has three levels: uninstall disables the extension on tenants, unpublish removes it from the server instance, and clean-mode synchronization deletes the database schema and orphaned data.
- Upgrading Marketplace apps in production uses an uninstall and reinstall workflow, with attention to dependencies and data retention options.
- Publishers and resellers must keep Marketplace apps and per-tenant extensions compatible with major and minor releases, using preview versions, enforcement periods, automated validation and the AppSourceCop analyzer.
- The Partner Center FAQ covers the Go Live button, publisher signoff, Review and publish, technical validation, preview version publication and marketing changes.

## Learn pages

- [How to Unpublish and Uninstall an Extension](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-unpublish-and-uninstall-extension-v2): Description of the process of upublishing and uninstalling an extension
- [Maintain Marketplace apps and per-tenant extensions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-maintain): Learn about resources available to you as the publisher of an app or per-tenant extension for keeping your code in compliance with the base product.
- [Manage and Submit Business Central Offers FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-offer): Learn how to submit and publish Business Central offers in Partner Center, update Marketplace listings, and monitor technical validation results.
- [Publishing and Installing an Extension](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-how-publish-and-install-an-extension-v2): Description of the process of publishing and installing an extension.
- [Upgrading Marketplace Apps in Production](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-upgrade-appsource-app-in-prod): Review options for updating Marketplace apps installed in Business Central production environments and find the administration center guidance.
- [Writing Extension Installation Code](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-install-code): Write extension install code in AL to initialize Business Central data, distinguish first installation from reinstallation, and use install triggers.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#2376 fix: modified files with umlauts](../../../../changes/al-go/2376.md) (code change): "Incremental build detection now finds project and app paths that contain umlauts"
- [#2407 Enable AL-Go for GitHub on GitHub Enterprise Cloud with data residency](../../../../changes/al-go/2407.md) (code change): "AL-Go for GitHub now supports GitHub Enterprise Cloud with dynamic host resolution"
- [#2465 De-duplicate library app dependencies when delivering app source apps.](../../../../changes/al-go/2465.md) (code change): "AL-Go now removes duplicate library app dependencies when delivering app source apps"
- [#10046 Obsolete objects and add deprecation notices for PTE upload/install in Extension Management](../../../../changes/bcapps/10046.md) (code change): "Legacy SaaS PTE upload actions, pages, public codeunit methods are marked pending obsolete"
- [#11065 Open installation status after AppSource install failure](../../../../changes/bcapps/11065.md) (code change): "Failed AppSource installations now display a prompt to open installation status"
- [#12626 Fix AppSource product details opening in write transactions](../../../../changes/bcapps/12626.md) (code change): "Changed from Page.RunModal() to Page.Run() to avoid write transaction conflicts"
- [#13558 Add logging table management during installation and upgrade processes](../../../../changes/bcapps/13558.md) (code change): "Add logging table management during installation and upgrade processes"
- [#14619 [Fabric] Fix installation with an existing upgrade tag](../../../../changes/bcapps/14619.md) (code change): "Fabric installation now guards the database upgrade tag insert to prevent duplicate-key errors"
- [Automate Business Central Extension Deployment with PowerShell and the Admin API](../../../../posts/aardvarklabs-blog/4023.md) (community post): "script handles dependency resolution by extracting metadata from .app files"
- [Dynamics 365 Business Central: automatic PTE unpublishing after update.](../../../../posts/demiliani-com/12116.md) (community post): "automatically unpublishes PTE versions that are no longer installed"
- [Dynamics 365 Business Central on-prem: be careful when referencing .NET assemblies across versions.](../../../../posts/demiliani-com/12123.md) (community post): "Extensions must be compiled with .NET Standard assemblies when published to service tiers"
- [Dynamics 365 Business Central on-premises: accessing embedded in-app resources from runtime packages.](../../../../posts/demiliani-com/12422.md) (community post): "Extensions can declare resource folders using the resourceFolders property in app.json"
- [Managing Apps in the Business Central Admin Center](../../../../posts/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-1170961607735589786--c4e7aa9368.md) (community post): "Installing a PTE means choosing a deployment schedule and a sync mode"
- [How I Recreated the Extension Upload Experience in Business Central](../../../../posts/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-2501623073598492643--ce507d65a8.md) (community post): "In-product extension upload and the extensionUpload API are deprecated and will be removed"
- [Extension Management Gets Two Practical Upgrades in Business Central](../../../../posts/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-4170283845656390088--fa392893b1.md) (community post): "application hotfixes now appear as available updates in the Admin Center"
- [BC Friday Tips #85 Schedule PTE Extension Updates from the Admin Centre](../../../../posts/thatnavguy-com/https-thatnavguy-com-blog-2026-bc-friday-tips-85-schedule-pte-extension-updates--b3aee1ab46.md) (community post): "Business Central automatically deploys extensions during the scheduled window"
- [Introducing BC Mission Control](../../../../posts/thatnavguy-com/https-thatnavguy-com-blog-2026-introducing-bc-mission-control--6418abfaea.md) (community post): "extension deployment, and app updates"
- [Business Central 29: Manage Per-Tenant Extensions from the Admin Center](../../../../posts/thinkaboutit-be/8313.md) (community post): "allowing administrators to upload, install, update, schedule, and monitor PTE deployments"
- [Dynamics 365 Business Central: Make sure to generate the permission set file before installing your extension](../../../../posts/yzhums-com/69809.md) (community post): "production deployments will fail validation if permissions are missing"
- [Dynamics 365 Business Central: Cancelling a scheduled PTE update install (Next Major/Next Minor)](../../../../posts/yzhums-com/69918.md) (community post): "cancelling a scheduled app update when deploying to the next version"
- [Dynamics 365 Business Central: Upload, install, and manage PTEs in the admin center (Remove ability to upload and install PTEs from Extension Management page)](../../../../posts/yzhums-com/74541.md) (community post): "Administrators can now upload and manage PTEs directly from the Business Central Admin Center or via Admin Center API"
- [Business Central 2026 release wave 2 (BC29): Retained DEV extensions (DEV extensions remain installed during environment update)](../../../../posts/yzhums-com/76570.md) (community post): "DEV extensions published from VS Code are no longer uninstalled"
- [How I reduced my on-prem pipeline from 138 to 17 builds of Business Central](../../../../videos/gGgIx5EOXTE.md) (video): "on-prem; runtime apps; emit version; pipeline optimization"
- [What's New in AL: Dependency Publishing (2024 release wave 2)](../../../../videos/JKsLjwSh0SQ.md) (video): "Dependency Publishing Options - Default"
- [What's New : AL-Go for GitHub on Quality and Testability (2025 release wave 1)](../../../../videos/xr8C3c6WhOI.md) (video): "Exclude Apps by ID During Deployment"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
