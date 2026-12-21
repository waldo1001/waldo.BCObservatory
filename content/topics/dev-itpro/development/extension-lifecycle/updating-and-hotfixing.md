---
id: topic/dev-itpro/development/extension-lifecycle/updating-and-hotfixing
type: topic
title: Updating and hotfixing
summary: "Updating and hotfixing covers how Business Central apps and extensions are maintained after release: lifecycle behavior, upgrade code, Marketplace update submission, and hotfixes. It answers questions about versioning, validation, breaking changes, and data migration during upgrades."
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-21T00:47:53.246Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: d0ef0483ed3cf142d6889270191a9717dedc1c2bd9dd584cd0b44f9f5fb821da
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-update
    title: FAQ About Updating Your Business Central App
    date: "2026-12-01"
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
    - post/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-4170283845656390088--fa392893b1
    - post/yzhums-com/67809
    - post/yzhums-com/69918
  guidelines: []
  changes:
    - change/al-go/2327
    - change/bcapps/13558
    - change/bcapps/14616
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
  blog: 3
  guideline: 0
bc_forms: []
member_hash: f3e7286da03b9ac244c0a2da0047e0e967fb5517a08c592a5e38bde95aa4b2a9
narrative: generated
---

# Updating and hotfixing

> Updating and hotfixing covers how Business Central apps and extensions are maintained after release: lifecycle behavior, upgrade code, Marketplace update submission, and hotfixes. It answers questions about versioning, validation, breaking changes, and data migration during upgrades.

Path: [Development](../../development.md) > [Extension lifecycle](../extension-lifecycle.md) > Updating and hotfixing · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section explains what happens to apps and extensions over time and what partners must do to keep them working. It starts with the lifecycle of apps and extensions: how apps behave through service updates, app updates, bug fixes and breaking changes, which maintenance duties fall to partners, and how Microsoft tests compatibility.

For the technical side of moving to a new version, the upgrade page describes upgrade codeunits, their triggers, extension version data and upgrade tags that stop code from running twice. For Marketplace apps, two FAQ pages cover submitting updates, validation, previews, update cadence and customer availability. A separate page covers hotfixing a non-latest version and the breaking change rules that apply.

Start with the lifecycle page for the overall model. Then read the upgrade page if you write upgrade code, or the FAQs and the hotfix page if you publish and maintain Marketplace apps.

## Key points

- The lifecycle page covers app behavior through service updates, app updates, bug fixes, critical bugs and breaking changes, plus extension data retention.
- Partners are responsible for maintaining their apps, and Microsoft runs compatibility testing.
- Upgrade code lives in upgrade codeunits with the triggers OnCheckPreconditionsPerCompany, OnUpgradePerCompany and OnValidateUpgradePerCompany.
- Upgrade tags are optional and prevent upgrade code from running more than once. ExecutionContext can be checked for sensitive code.
- Extension version data (AppVersion, DataVersion) and the Publish-NAVApp and Sync-NAVApp cmdlets are part of the upgrade process.
- A Marketplace hotfix is a submission of a non-latest version. The service validates it against existing versions and enforces breaking change restrictions, including public API constraints and obsolete marking.
- The FAQs cover automated technical validation, Marketplace app previews and preview installation URLs, the Apps Update Cadence, publisher signoff, Schema Sync Mode and AppSourceCop checks.
- The FAQs also cover app versioning, app identity management and how updates reach customers.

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

- [#2327 Add doNotPerformUpgrade setting and enhance upgrade warning messages](../../../../changes/al-go/2327.md) (code change): "New doNotPerformUpgrade boolean setting allows users to bypass the upgrade phase"
- [#13558 Add logging table management during installation and upgrade processes](../../../../changes/bcapps/13558.md) (code change): "The install and upgrade codeunits were changed to set this up"
- [#14616 [MCP] Repair orphaned configuration tools during upgrade](../../../../changes/bcapps/14616.md) (code change): "Repair orphaned configuration tools during upgrade"
- [#210 knowledge(upgrade): upgrade code must not use ChangeCompany](../../../../changes/bcquality/210.md) (code change): "upgrade code must not use ChangeCompany. New quality rule and knowledge article prevent upgrade code from using ChangeCompany"
- [Extension Management Gets Two Practical Upgrades in Business Central](../../../../posts/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-4170283845656390088--fa392893b1.md) (community post): "application hotfixes now appear as available updates in the Admin Center"
- [Business Central 2025 wave 2 (BC27): UpdateAuditFields Method on DataTransfer is now in Cloud scope](../../../../posts/yzhums-com/67809.md) (community post): "UpdateAuditFields method on DataTransfer was previously OnPrem-only, now available in Cloud scope"
- [Dynamics 365 Business Central: Cancelling a scheduled PTE update install (Next Major/Next Minor)](../../../../posts/yzhums-com/69918.md) (community post): "Re-uploading the same app version overwrites the original schedule"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
