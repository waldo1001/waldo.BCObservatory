---
id: topic/dev-itpro/business-central-on-premises/upgrade/business-central-2025-release-wave-1-v26
type: topic
title: Business Central 2025 release wave 1 (v26)
summary: Upgrading on-premises Business Central to 2025 release wave 1 (version 26). It answers questions about upgrade paths, pre-upgrade considerations, and the step-by-step procedures for installing a version 26 update or upgrading the System and Base Application from earlier versions.
tier: official
language: en
system: platform
review:
  state: reviewed
  by: opus
  at: "2026-10-07T02:26:42.546Z"
  flags: []
generated:
  at: "2026-12-15T01:01:40.444Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 88536bd8b69d105d65662ec2cf66b94a1ae2af33096fd052fb1d050707bb63a7
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-considerations-v26
    title: Considerations before upgrading to Business Central version 26 and later
    date: "2026-08-31"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrading-cumulative-update-v26
    title: Install a Business Central 2025 Release Wave 1 (Version 26) Update
    date: "2025-09-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-unmodified-application-to-v26
    title: Upgrade Microsoft System and Base Application to Version 26
    date: "2026-01-06"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-overview-v26
    title: Upgrade to Dynamics 365 Business Central 2025 release wave 1
    date: "2025-02-07"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-considerations-v26
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrading-cumulative-update-v26
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-unmodified-application-to-v26
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-overview-v26
  objects: []
  features: []
  topics:
    - topic/dev-itpro/business-central-on-premises/upgrade
  localizations: []
  videos: []
  posts:
    - post/demiliani-com/17480
    - post/dvlprlife-com/https-www-dvlprlife-com-2026-11-november-2026-cumulative-updates-for-dynamics-365-business-central--702bed97e1
    - post/dvlprlife-com/https-www-dvlprlife-com-2026-12-december-2026-cumulative-updates-for-dynamics-365-business-central--b77399cd82
    - post/gerardorenteria-blog/11452
    - post/yzhums-com/65710
    - post/yzhums-com/66403
    - post/yzhums-com/69394
    - post/yzhums-com/70491
    - post/yzhums-com/71227
    - post/yzhums-com/75794
  guidelines: []
learn_toc_path:
  - Business Central on-premises
  - Upgrade
  - Business Central 2025 release wave 1 (v26)
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/business-central-on-premises/upgrade
children: []
coverage:
  learn: 4
  code: 0
  video: 0
  blog: 10
  guideline: 0
bc_forms: []
member_hash: 2c3b64706f9cd9e4b6ab10fed6093bacfe91675fd52b5b1bf621225f22552777
narrative: generated
---

# Business Central 2025 release wave 1 (v26)

> Upgrading on-premises Business Central to 2025 release wave 1 (version 26). It answers questions about upgrade paths, pre-upgrade considerations, and the step-by-step procedures for installing a version 26 update or upgrading the System and Base Application from earlier versions.

Path: [Business Central on-premises](../../business-central-on-premises.md) > [Upgrade](../upgrade.md) > Business Central 2025 release wave 1 (v26) · tier official · system platform · narrative reviewed (checked by Opus)

## Overview

This section covers moving an on-premises Business Central deployment to 2025 release wave 1 (version 26). It has four pages: an overview of upgrade paths and architecture, a pre-upgrade considerations page, and two procedure pages. The procedures cover installing a version 26 update and upgrading the Microsoft System and Base Application from version 25 or earlier.

Start with the overview page. It explains the architecture changes, including extension-based development, the System Application, and the Business Foundation extension dependencies. Then read the considerations page for deprecated functionality, deleted objects, schema changes, and extension performance effects. Finally, follow the procedure that matches your starting point: the update page for installing a version 26 update, or the upgrade page for moving from an earlier version.

Both procedures follow the same broad flow: convert the database, publish extensions, synchronize the tenant, and run the data upgrade.

## Key points

- The overview page describes the upgrade paths and architecture changes: extension-based development, System Application, Business Foundation extension dependencies, and cloud migration.
- The considerations page applies to versions 26 to 29. It covers deprecated or redesigned functionality, deleted objects (v24 and earlier), and the performance impact of installed extensions.
- Schema changes in the Subscription Billing extension (v25 to v26 and later) are covered, including the use of force sync for schema migration.
- Deployment changes from v23 are noted: port 7085 and SPN delegation configuration.
- Microsoft recommends transitioning to AL-based permissions.
- The install page covers platform upgrade, application upgrade, extension publishing, database synchronization, data upgrade, and license import.
- The upgrade page covers upgrading the System and Base Application to v26 from version 25 or earlier (back to version 16). It includes database conversion, tenant synchronization, permission sets, and encryption management.

## Learn pages

- [Considerations before upgrading to Business Central version 26 and later](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-considerations-v26): This article provides tips and considerations to prepare a solution when you're planning to upgrade to Business Central 2025 release wave 1 and later.
- [Install a Business Central 2025 Release Wave 1 (Version 26) Update](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrading-cumulative-update-v26): This article describes the tasks required for getting the monthly version 26 update applied to your Dynamics 365 Business Central on-premises.
- [Upgrade Microsoft System and Base Application to Version 26](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-unmodified-application-to-v26): Learn how to upgrade an unmodified Business Central version 15 through 25 to version 26.
- [Upgrade to Dynamics 365 Business Central 2025 release wave 1](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-overview-v26): Provides an overview of the upgrade process for Business Central 2025 release wave 1.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [End of .NET 8 support and what it means for Dynamics 365 Business Central on-prem.](../../../../posts/demiliani-com/17480.md) (community post): "BC 29 natively supports .NET 10 for both Business Central Server and web server"
- [November 2026 Cumulative Updates for Dynamics 365 Business Central](../../../../posts/dvlprlife-com/https-www-dvlprlife-com-2026-11-november-2026-cumulative-updates-for-dynamics-365-business-central--702bed97e1.md) (community post): "November 2026 cumulative updates for Business Central on-premises: 29.1 (2026 wave 2), 28.7 (2026 wave 1)"
- [December 2026 Cumulative Updates for Dynamics 365 Business Central](../../../../posts/dvlprlife-com/https-www-dvlprlife-com-2026-12-december-2026-cumulative-updates-for-dynamics-365-business-central--b77399cd82.md) (community post): "version 29.2 (Wave 2 2026), 28.8 (Wave 1 2026), and 27.14"
- [(2025 JUL) Cumulative Updates for Business Central](../../../../posts/gerardorenteria-blog/11452.md) (community post): "Cumulative updates for Business Central replace previous updates and fix vulnerabilities"
- [Cumulative Update Summary for Microsoft Dynamics 365 Business Central (July, 2025)](../../../../posts/yzhums-com/65710.md) (community post): "cumulative updates for Microsoft Dynamics 365 Business Central across multiple versions"
- [Cumulative Update Summary for Microsoft Dynamics 365 Business Central (August, 2025)](../../../../posts/yzhums-com/66403.md) (community post): "BC26 CU04 (version 26.4) is listed for cloud and on-premises"
- [Cumulative Update Summary for Microsoft Dynamics 365 Business Central (December, 2025)](../../../../posts/yzhums-com/69394.md) (community post): "December 2025 cumulative updates for Business Central"
- [Cumulative Update Summary for Microsoft Dynamics 365 Business Central (February, 2026)](../../../../posts/yzhums-com/70491.md) (community post): "BC27 (Oct 2025-Apr 2027), BC26 (Apr 2025-Oct 2026), BC25 (Oct 2024-Apr 2026)"
- [Cumulative Update Summary for Microsoft Dynamics 365 Business Central (March, 2026)](../../../../posts/yzhums-com/71227.md) (community post): "BC28 (2026 release wave 1) is available as public preview"
- [Cumulative Update Summary for Microsoft Dynamics 365 Business Central (September, 2026)](../../../../posts/yzhums-com/75794.md) (community post): "BC28 CU05 (28.5), BC27 CU11 (27.11) are released"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
