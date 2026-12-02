---
id: topic/dev-itpro/development/extension-lifecycle/updating-and-hotfixing
type: topic
title: Updating and hotfixing
summary: Updating and hotfixing covers how Business Central apps and extensions are updated, hotfixed and upgraded over their lifecycle. It answers questions on Marketplace app submissions, validation, versioning, breaking changes, upgrade code and partner maintenance duties.
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-02T01:09:01.079Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 1dace4ec07d49e7968238a8361051ec910b8661b4acb57cc3f99cba5a2ae4ca7
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-update
    title: FAQ About Updating Your Business Central App
    date: "2026-11-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-hotfixing-appsource-app
    title: Hotfix a Marketplace App in Business Central
    date: "2023-11-14"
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
    date: "2026-11-27"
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
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-update
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-hotfixing-appsource-app
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-life-cycle
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-update-app-life-cycle-faq
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-customization-update-lifecycle
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-upgrading-extensions
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/extension-lifecycle
  localizations: []
  videos: []
  posts:
    - post/yzhums-com/67809
  guidelines: []
  changes:
    - change/bcapps/13558
    - change/bcquality/210
learn_toc_path:
  - Development
  - Extension lifecycle
  - Updating and hotfixing
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/extension-lifecycle
children: []
coverage:
  learn: 6
  code: 0
  video: 0
  blog: 1
  guideline: 0
bc_forms: []
member_hash: f3e7286da03b9ac244c0a2da0047e0e967fb5517a08c592a5e38bde95aa4b2a9
narrative: generated
---

# Updating and hotfixing

> Updating and hotfixing covers how Business Central apps and extensions are updated, hotfixed and upgraded over their lifecycle. It answers questions on Marketplace app submissions, validation, versioning, breaking changes, upgrade code and partner maintenance duties.

Path: [Development](../../development.md) > [Extension lifecycle](../extension-lifecycle.md) > Updating and hotfixing · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section explains what happens to an app or extension after its first release. It covers how apps behave through Business Central service updates, app updates, bug fixes and breaking changes, and what partners must do to maintain them. Microsoft's compatibility testing process is also described.

Two pages deal with Marketplace apps in practice: one on submitting and validating hotfix versions, and two FAQs on updating apps, covering validation, versioning, availability, dependencies and update cadence. A separate page covers upgrade code, meaning the codeunits and triggers that move data from a previous version of an extension.

Start with Lifecycle of Apps and Extensions for the overall model. Then use the FAQs for Marketplace submission questions, the hotfix page when you must ship a fix, and Upgrading Extensions when you need to write upgrade code.

## Key points

- Lifecycle of Apps and Extensions explains service updates, app updates, bug fixes, critical bugs, breaking changes and extension data retention.
- Partners are responsible for maintaining their apps. Microsoft runs compatibility testing.
- The hotfix page covers submitting and validating hotfix versions of Marketplace apps. It lists rules for breaking changes, new objects, object accessibility, obsolete pending markers and public API constraints. It references versions 21.0, 22.0 and 23.0.
- The FAQs cover technical validation, preview installation, app identity, dependency versioning and update cadence.
- The lifecycle FAQ also covers Partner Center submissions, automated app updates, Schema Sync Mode, AppSourceCop checks and handling critical bugs.
- Upgrading extensions uses upgrade codeunits with the triggers OnCheckPreconditionsPerCompany, OnUpgradePerCompany and OnValidateUpgradePerCompany.
- Upgrade tags prevent duplicate execution of upgrade code. ExecutionContext checks guard sensitive code.
- Extension version data (AppVersion, DataVersion) and the Publish-NAVApp and Sync-NAVApp cmdlets are part of the upgrade process.

## Learn pages

- [FAQ About Updating Your Business Central App](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-update): Find answers about updating Business Central apps, including validation, version compatibility, environment updates, dependencies, and critical hotfixes.
- [Hotfix a Marketplace App in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-hotfixing-appsource-app): Understand hotfix submissions for Business Central Marketplace apps, including version selection, compatibility validation, and public API changes.
- [Lifecycle of Apps and Extensions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-life-cycle): Learn how Marketplace apps behave during service and app updates, how administrators install updates, and how extension data is retained.
- [Lifecycle of Apps and Extensions FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-update-app-life-cycle-faq): Learn how to submit Marketplace app updates for Business Central, manage compatible versions, test upgrades, and handle critical customer hotfixes.
- [Update Lifecycle for Tenant Customizations](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-customization-update-lifecycle): Learn how to keep per-tenant extensions compatible with Business Central online updates, receive validation notifications, and resolve update failures.
- [Upgrading Extensions in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-upgrading-extensions): Write Business Central extension upgrade code, use version checks and upgrade tags, and run data upgrades for an on-premises deployment.
  - In the observatory: [Codeunit 9999 "Upgrade Tag"](../../../../objects/codeunit/9999.md), [Table 9999 "Upgrade Tags"](../../../../objects/table/9999.md)

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#13558 Add logging table management during installation and upgrade processes](../../../../changes/bcapps/13558.md) (code change): "The install and upgrade codeunits were changed to set this up"
- [#210 knowledge(upgrade): upgrade code must not use ChangeCompany](../../../../changes/bcquality/210.md) (code change): "upgrade code must not use ChangeCompany. New quality rule and knowledge article prevent upgrade code from using ChangeCompany"
- [Business Central 2025 wave 2 (BC27): UpdateAuditFields Method on DataTransfer is now in Cloud scope](../../../../posts/yzhums-com/67809.md) (community post): "UpdateAuditFields method on DataTransfer was previously OnPrem-only, now available in Cloud scope"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
