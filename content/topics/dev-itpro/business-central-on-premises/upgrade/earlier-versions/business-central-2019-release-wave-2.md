---
id: topic/dev-itpro/business-central-on-premises/upgrade/earlier-versions/business-central-2019-release-wave-2
type: topic
title: Business Central 2019 release wave 2
summary: Business Central 2019 release wave 2 (version 15) on-premises upgrade documentation. It covers upgrade paths from version 14, unmodified and technical (C/AL to AL) upgrades, installing version 15 updates, and the upgrade compatibility matrix.
tier: official
language: en
system: platform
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
  input_hash: 911f30b5b52469cf0d100df5e1268dda5c93c4a21805e04ed3300a7fc01e9ade
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-v14-v15-compatibility
    title: Business Central Upgrade Compatibility Matrix
    date: "2026-12-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrading-cumulative-update-v15
    title: Install a version 15 update
    date: "2024-04-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-technical-upgrade-v14-v15
    title: Technical Upgrade
    date: "2024-04-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-unmodified-application
    title: Upgrade an unmodified application
    date: "2024-04-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-overview-v15
    title: Upgrade to Business Central 2019 Wave 2
    date: "2024-04-18"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-v14-v15-compatibility
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrading-cumulative-update-v15
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-technical-upgrade-v14-v15
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-unmodified-application
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-overview-v15
  objects: []
  features: []
  topics:
    - topic/dev-itpro/business-central-on-premises/upgrade/earlier-versions
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Business Central on-premises
  - Upgrade
  - Earlier versions
  - Business Central 2019 release wave 2
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/business-central-on-premises/upgrade/earlier-versions
children: []
coverage:
  learn: 5
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: abd04a692c0ceab6b40f2825f6e5b55983d759b3e0c7af4d62c83367e944d18d
narrative: generated
---

# Business Central 2019 release wave 2

> Business Central 2019 release wave 2 (version 15) on-premises upgrade documentation. It covers upgrade paths from version 14, unmodified and technical (C/AL to AL) upgrades, installing version 15 updates, and the upgrade compatibility matrix.

Path: [Business Central on-premises](../../../business-central-on-premises.md) > [Upgrade](../../upgrade.md) > [Earlier versions](../earlier-versions.md) > Business Central 2019 release wave 2 · tier official · system platform · narrative **unreviewed** (model text not yet checked)

## Overview

This section is for administrators moving an on-premises Business Central installation from Spring 2019 (version 14) to 2019 release wave 2 (version 15), and for applying cumulative updates to version 15. It has no subtopics, only five pages.

Start with "Upgrade to Business Central 2019 Wave 2". It describes the strategies: full uptake of the base and system applications, or a minimal customized application upgrade. From there, choose "Upgrade an unmodified application" if you have no code changes. Choose "Technical Upgrade" if you have customizations that need C/AL to AL code conversion.

"Install a version 15 update" covers cumulative updates within version 15. The "Business Central Upgrade Compatibility Matrix" shows which upgrade paths are supported across versions 14 to 29, so use it to plan later upgrades.

## Key points

- Upgrade paths to version 15 start from version 14 (Spring 2019).
- Strategies include full uptake of base and system applications, or a minimal customized application upgrade.
- Unmodified application upgrade converts the database to the new platform, publishes and synchronizes extensions, and runs data upgrade for single-tenant and multitenant setups.
- Technical upgrade covers C/AL to AL code conversion, database preparation, platform conversion, and extension migration, including task scheduler, encryption management, and control add-ins.
- Installing a version 15 update involves platform conversion, application update, extension uninstallation, server instance configuration, and license import.
- The compatibility matrix lists supported upgrade paths between versions 14-29 and their minor updates.
- Per the matrix, version 24 or earlier cannot upgrade directly to version 26 or later.

## Learn pages

- [Business Central Upgrade Compatibility Matrix](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-v14-v15-compatibility): Provides an overview of the Business Central versions and their compatibility
- [Install a version 15 update](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrading-cumulative-update-v15): This article describes the tasks required for getting the monthly version 15 update applied to your Dynamics 365 Business Central on-premises.
- [Technical Upgrade](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-technical-upgrade-v14-v15): The article explains how to upgrade the application code and how to merge code from different versions of the application.
- [Upgrade an unmodified application](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-unmodified-application): The article explains how to upgrade an application that has no custom code to Business Central 2019 release wave 2.
- [Upgrade to Business Central 2019 Wave 2](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-overview-v15): The article explains how to upgrade the application code and how to merge code from different versions of the application.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
