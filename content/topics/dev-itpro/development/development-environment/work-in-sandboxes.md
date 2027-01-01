---
id: topic/dev-itpro/development/development-environment/work-in-sandboxes
type: topic
title: Work in sandboxes
summary: "Sandbox environments for Business Central AL development: how online and container sandboxes differ, how to run a container-based environment with Docker and BCContainerHelper, and how to test extensions under different user plans and entitlements."
tier: official
language: en
system: administration
review:
  state: reviewed
  by: opus
  at: "2026-10-07T02:28:18.791Z"
  flags: []
generated:
  at: "2027-01-01T00:46:54.303Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 3a0d4efec8e24232bf748943a5ce8f797686c2018ee219e196db0aac053bc1c3
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-running-container-development
    title: Running a container-based development environment
    date: "2023-10-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sandbox-overview
    title: Sandbox environments for Dynamics 365 Business Central development
    date: "2024-03-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-work-sandbox-entitlements
    title: Working with sandboxes and entitlements
    date: "2024-01-04"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-running-container-development
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sandbox-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-work-sandbox-entitlements
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/development-environment
  localizations: []
  videos:
    - video/px1MOyXfmnQ
    - video/qYW5wo0fKgA
  posts:
    - post/aardvarklabs-blog/4257
    - post/demiliani-com/12482
    - post/demiliani-com/12613
    - post/demiliani-com/17552
    - post/kauffmann-nl/8459
    - post/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-4170283845656390088--fa392893b1
    - post/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-5842643051210707156--c6fa25205b
    - post/stefanmaron-com/https-stefanmaron-com-posts-bcdb-restore-write-a-cloud-export-into-a-container--0d94b20d91
    - post/thinkaboutit-be/7109
    - post/thinkaboutit-be/8111
    - post/thinkaboutit-be/8379
    - post/yzhums-com/67592
    - post/yzhums-com/68438
    - post/yzhums-com/74594
    - post/yzhums-com/77070
  guidelines: []
  changes:
    - change/bcapps/14480
    - change/bcapps/15348
    - change/bcapps/15399
learn_toc_path:
  - Development
  - Development environment
  - Work in sandboxes
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/development-environment
children: []
coverage:
  learn: 3
  code: 0
  video: 2
  blog: 15
  guideline: 0
bc_forms: []
member_hash: 3e24d310bec806f54df5e21b2fc846769d8a24f8f718551344701ccf8111fec0
narrative: generated
---

# Work in sandboxes

> Sandbox environments for Business Central AL development: how online and container sandboxes differ, how to run a container-based environment with Docker and BCContainerHelper, and how to test extensions under different user plans and entitlements.

Path: [Development](../../development.md) > [Development environment](../development-environment.md) > Work in sandboxes · tier official · system administration · narrative reviewed (checked by Opus)

## Overview

This section covers the sandbox options developers use to build and test Business Central extensions. It compares online sandboxes, managed by Microsoft, with container sandboxes hosted on an Azure VM or on-premises, and describes what each allows, such as production data upload, Designer, debugging, database access and tools like Visual Studio Code and C/SIDE.

For a local setup, one page walks through running a container-based development environment with Docker, Windows containers and the BCContainerHelper PowerShell module. It covers creating and managing sandbox containers and installing apps. It references 2026 release wave 1 and version 28.0.

A third page explains how to set up a development sandbox with different user plans and license types. This lets you check that an extension works across subscription tiers. Start with the comparison page to choose a sandbox type, then use the container or entitlement page as needed.

## Key points

- Two sandbox types are compared: online (managed by Microsoft) and container (Azure VM or on-premises).
- The comparison covers deployment options, production data upload, Designer, debugging and database access.
- Container sandboxes are set up with Docker, Windows containers and the BCContainerHelper PowerShell module.
- The container guide covers creating and managing sandbox containers and installing apps, and references 2026 release wave 1 and version 28.0.
- Entitlement testing uses user groups, permission sets, subscription plans and license assignment.
- Test users can be set up with different plans to verify extension behavior across subscription tiers.

## Learn pages

- [Running a container-based development environment](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-running-container-development): Overview of how to run a container-based development.
- [Sandbox environments for Dynamics 365 Business Central development](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sandbox-overview): Overview of the differences between the offered sandbox environments for Dynamics 365 Business Central.
- [Working with sandboxes and entitlements](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-work-sandbox-entitlements): Learn about development sandboxes and entitlements.
  - In the observatory: [Page 1 "Company Information"](../../../../objects/page/1.md), [Table 9005 "User Plan"](../../../../objects/table/9005.md)

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#14480 Show release versions and getting-started steps in the EAP cockpit](../../../../changes/bcapps/14480.md) (code change): "Early Access Preview cockpit now displays release versions"
- [#15348 List financial report row and column definition preview in EAP](../../../../changes/bcapps/15348.md) (code change): "preview financial report definitions feature to Early Access Preview"
- [#15399 Play direct EAP MP4 videos inside Business Central](../../../../changes/bcapps/15399.md) (code change): "embedded video player that plays MP4 feature videos directly inside Business Central"
- [Business Central’s New Match Production Configuration Feature Explained](../../../../posts/aardvarklabs-blog/4257.md) (community post): "sandbox environments temporarily adopt the same database performance characteristics as production"
- [Dynamics 365 Business Central: update sandbox environments to preview versions.](../../../../posts/demiliani-com/12482.md) (community post): "Partners can now update existing sandbox environments to preview versions"
- [Dynamics 365 Business Central: accessing Early Access Preview in online sandboxes.](../../../../posts/demiliani-com/12613.md) (community post): "early access preview sandboxes for partners to test the next major release"
- [Dynamics 365 Business Central: matching Production database configuration for Sandboxes.](../../../../posts/demiliani-com/17552.md) (community post): "sandbox environment's database configuration to production-level performance for 72 hours"
- [Install Agent Designer if it is missing](../../../../posts/kauffmann-nl/8459.md) (community post): "Agent Designer is included in the 27.4 monthly update and automatically installs in upgraded sandboxes"
- [Extension Management Gets Two Practical Upgrades in Business Central](../../../../posts/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-4170283845656390088--fa392893b1.md) (community post): "developer extensions now persist through sandbox updates and internal moves"
- [Public Preview for Business Central 29.0 (2026 Release Wave 2) Is Here](../../../../posts/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-5842643051210707156--c6fa25205b.md) (community post): "Preview environments let you test extensions, integrations, and customizations against version 29.0"
- [bcdb restore: Write a Cloud Export Into a Container](../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-bcdb-restore-write-a-cloud-export-into-a-container--0d94b20d91.md) (community post): "writes cloud exports directly into a running Docker container"
- [Quick Tip: Public preview for Business Central 2025 release wave 2 is available.](../../../../posts/thinkaboutit-be/7109.md) (community post): "Business Central version 27 is available in public preview"
- [Quick Tip: You Can Now Create a Business Central 29.0 (Preview) Sandbox](../../../../posts/thinkaboutit-be/8111.md) (community post): "Preview sandboxes are automatically deleted 30 days after general availability"
- [Business Central 29: Match Production Database Configuration in Sandbox Environments](../../../../posts/thinkaboutit-be/8379.md) (community post): "Match Production Configuration, an Admin Center action that temporarily adjusts a sandbox database"
- [Business Central 2025 wave 2 (BC27): Update sandbox environments to preview versions](../../../../posts/yzhums-com/67592.md) (community post): "Sandbox environments can now be updated to the public preview"
- [Business Central 2025 wave 2 (BC27): Get early access preview versions as a partner – Early Access Preview (Next Major) environment in Cloud/SaaS](../../../../posts/yzhums-com/68438.md) (community post): "early testing of new features with an additional sandbox environment quota"
- [Dynamics 365 Business Central Cloud: Production vs. Sandbox Environments – Key Differences](../../../../posts/yzhums-com/74594.md) (community post): "Production environments are deployed on dedicated Azure performance tiers ensuring high availability"
- [Business Central 2026 release wave 2 (BC29): Match Production Database Configuration](../../../../posts/yzhums-com/77070.md) (community post): "Match Production Database Configuration, a feature that temporarily aligns a sandbox environment's database settings"
- [What's New: AL-Go for GitHub on Delivery and Deployment (2025 release wave 1)](../../../../videos/px1MOyXfmnQ.md) (video): "Incremental Builds with PR Artifacts; Automatic Test App Exclusion"
- [What's Cooking in Business Central: Early Access Preview](../../../../videos/qYW5wo0fKgA.md) (video): "Early Access Preview Sandbox Environments; EAP Environment Notification"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
