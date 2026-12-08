---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-dynamics-nav
type: topic
title: Migrate from Dynamics NAV
summary: Migration from Dynamics NAV on-premises to Business Central online. It covers the overall migration path through BC14 and the conversion of C/AL customizations to AL extensions. It answers questions about route choice, data preparation and code conversion.
tier: official
language: en
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-08T01:06:00.792Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: bc47801209c4613462f7eeea5acad7fba8ed3eaed657462079fdf95ee03de3c7
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-nav-customization-playbook
    title: Customization Migration Guide - Dynamics NAV to Business Central Online
    date: "2026-05-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-nav
    title: Migrate Dynamics NAV to Business Central online
    date: "2026-05-23"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-nav-customization-playbook
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-nav
  objects: []
  features: []
  topics:
    - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Implement Business Central online
  - Migrate to Business Central online
  - Migrate from Dynamics NAV
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online
children: []
coverage:
  learn: 2
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: 03dfb8de0fc286d415d19882f489e5658576fb1e000fdda85d5fc028f5610df5
narrative: generated
---

# Migrate from Dynamics NAV

> Migration from Dynamics NAV on-premises to Business Central online. It covers the overall migration path through BC14 and the conversion of C/AL customizations to AL extensions. It answers questions about route choice, data preparation and code conversion.

Path: [Implement Business Central online](../../implement-business-central-online.md) > [Migrate to Business Central online](../migrate-to-business-central-online.md) > Migrate from Dynamics NAV · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section describes how to move a Dynamics NAV on-premises solution to Business Central online. It has two pages and no subtopics. One covers the overall migration path, and the other covers how to convert customizations.

The migration page describes the main route: upgrade to BC14 first, then move to Business Central online. Customizations written in C/AL are converted to AL extensions. As an alternative, the BC14 reimplementation tool can be used. The page also mentions data preparation and localization support.

The customization guide covers the code side. It explains the conversion workflow from C/AL to AL, the Txt2Al tool, and how different object types are handled, including page extensions, table extensions, codeunit refactoring and event subscribers. Start with the migration page to pick a route, then use the customization guide when you plan the code conversion.

## Key points

- Standard path: upgrade Dynamics NAV on-premises to BC14, then migrate to Business Central online.
- C/AL customizations must be converted to AL extensions.
- The BC14 reimplementation tool is an alternative to the full upgrade route.
- The Txt2Al tool is part of the C/AL to AL conversion workflow.
- The customization guide covers page extensions, table extensions, codeunit refactoring and event subscribers.
- The pages mention data preparation and localization support as part of the migration.
- The pages reference version 14 and version 20 for the customization guide, and version 14 and version 25 for the migration overview.

## Learn pages

- [Customization Migration Guide - Dynamics NAV to Business Central Online](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-nav-customization-playbook): Learn how to convert C/AL customizations to AL extensions when migrating from Dynamics NAV to Business Central online.
  - Status: Generally available.
  - Prerequisite: All C/AL code customizations must be converted to AL extensions before migration.
  - Limit: Data from tables with code customizations cannot be carried forward unless handled by extensions on both systems.
  - Limit: Breaking schema changes like removing or renaming fields prevent extension synchronization.
  - Step: Export C/AL objects using Export-NAVApplicationObject with ExportToNewSyntax flag.
  - Step: Use Txt2Al conversion tool from version 14 to generate initial AL files.
  - .NET add-ins not available in online; use control add-ins, Azure Functions, or external APIs instead.
- [Migrate Dynamics NAV to Business Central online](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migrate-nav): Learn how to migrate from Dynamics NAV on-premises to Business Central online, including supported upgrade paths and key considerations.
  - Status: Generally available.
  - Prerequisite: First upgrade from Dynamics NAV to Business Central version 14 on-premises.
  - Limit: Data from tables with code customizations cannot be carried forward unless converted to AL extensions.
  - Full migration path requires converting C/AL customizations to AL extensions and upgrading to latest version.
  - Reimplementation path migrates only essential business data without extension conversion beyond version 14.
  - Business Central online tenant and appropriate licenses required before beginning migration.
  - Step: Phase 1: Assess current state, plan scope, validate prerequisites, clean data.
  - Step: Phase 2: Upgrade Dynamics NAV to supported Business Central on-premises version.

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
