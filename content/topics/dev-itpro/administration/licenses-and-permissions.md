---
id: topic/dev-itpro/administration/licenses-and-permissions
type: topic
title: Licenses and permissions
summary: "Licenses and permissions in Business Central: license plans (Essentials, Premium, Team Member, External Accountant, device), entitlements, permission sets, and special permission sets such as SUPER and D365 BASIC. It answers questions about which license grants what access and how permissions are structured."
tier: official
language: en
system: administration
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-30T09:04:08.828Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 8cb0c77812fa15a7503e3f80ba3dbf9ed845e46b41b074eff8e36ede0276aa5a
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlements-and-permissionsets-overview
    title: Entitlements and permission sets overview
    date: "2024-11-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/licensing
    title: Licensing in Business Central
    date: "2024-08-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-special-permission-sets
    title: Special permission sets
    date: "2024-11-13"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlements-and-permissionsets-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/licensing
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-special-permission-sets
  objects: []
  features: []
  topics:
    - topic/dev-itpro/administration
  localizations: []
  videos:
    - video/y4yexz_hWPc
  posts:
    - post/demiliani-com/17470
    - post/thedynamicsexplorer-com/9364
    - post/yzhums-com/16503
    - post/yzhums-com/63897
    - post/yzhums-com/70491
    - post/yzhums-com/77046
    - post/yzhums-com/77267
  guidelines: []
learn_toc_path:
  - Administration
  - Licenses and permissions
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/administration
children: []
coverage:
  learn: 3
  code: 0
  video: 1
  blog: 7
  guideline: 0
bc_forms: []
member_hash: 92a2c846413dc9b61a9d662da08d828d1f735dc798d654dafdffd2807dfd21bc
narrative: generated
---

# Licenses and permissions

> Licenses and permissions in Business Central: license plans (Essentials, Premium, Team Member, External Accountant, device), entitlements, permission sets, and special permission sets such as SUPER and D365 BASIC. It answers questions about which license grants what access and how permissions are structured.

Path: [Administration](../administration.md) > Licenses and permissions · tier official · system administration · narrative **unreviewed** (model text not yet checked)

## Overview

This section explains how access to Business Central is controlled. Licenses define what a user is entitled to do, while permissions and permission sets are assigned by administrators to refine that access.

The three pages fit together as follows. The licensing page describes the plans and how entitlements, user groups and device licenses work. The entitlements and permission sets overview explains how entitlements, permissions and permission sets differ, including upgrade considerations from versions prior to 18.0. The special permission sets page lists the built-in sets with their definitions and access levels.

Start with the licensing page to understand the plans, then read the overview for the permission model, and use the special permission sets page as a reference when assigning or troubleshooting access.

## Key points

- Licensing plans covered: Essentials, Premium, Team Member and External Accountant, plus device licenses.
- Entitlements are license-based access; permissions are assigned by administrators; permission sets are logical groups of permissions.
- Permission sets come in system and user-defined kinds and have scopes; AL object permissions are included in the overview.
- The overview includes upgrade considerations from versions prior to 18.0.
- Special permission sets documented: SUPER, SECURITY, LOGIN, D365 BASIC, SYSTEM APP - BASIC and SYSTEM APP - ADMIN.
- The licensing page references changes in 2020 release wave 2, 2022 release wave 1, and versions 17.0 and 25.0.

## Learn pages

- [Entitlements and permission sets overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlements-and-permissionsets-overview): Learn about the different built-in methods to control which users can do what so that you can design the Business Central permission sets more precisely.
- [Licensing in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/licensing): Provides an overview of the licensing in Business Central
  - In the observatory: [Page 9852 "Effective Permissions"](../../../objects/page/9852.md), [Table 9007 "User Group Plan"](../../../objects/table/9007.md)
- [Special permission sets](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-special-permission-sets): Learn about built-in permissions sets that carry special meaning in Business Central.
  - SUPER permission set allows read, use, update, and delete of all data and application objects.
  - Business Central requires at least one user assigned SUPER permission set in each database.
  - First user created is automatically assigned SUPER permission set; cannot be modified.
  - SUPER (DATA) permission set allows data operations but not system changes; for accounting managers.
  - SECURITY permission set manages other permission sets; users can assign perms only matching their own.
  - Intelligent Cloud permission set grants read access to all data during migration.
  - LOGIN permission set grants minimum permissions needed to sign in without role center access.
  - Status: USERGROUP permission set is deprecated in Business Central online; use SECURITY instead.

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Dynamics 365 Business Central license keys: what changes from version 28.](../../../posts/demiliani-com/17470.md) (community post): "version-specific keys. Instead, a single '28+' key family applies to all versions"
- [Dynamics 365 Business Central – A Closer look at the Free “Internal Administrator” and “Dynamics 365 Administrator” Licences](../../../posts/thedynamicsexplorer-com/9364.md) (community post): "Business Central offers free administrative licenses to Microsoft 365 tenant administrators"
- [Dynamics 365 Business Central Cloud (SaaS): Find out when your license expires (expiration date)](../../../posts/yzhums-com/16503.md) (community post): "Users can find subscription renewal or expiration dates on the Billing > Your products page"
- [New Microsoft Dynamics 365 Business Central pricing effective October 2025 (First price increase)](../../../posts/yzhums-com/63897.md) (community post): "first Dynamics 365 Business Central price increase in over five years"
- [Cumulative Update Summary for Microsoft Dynamics 365 Business Central (February, 2026)](../../../posts/yzhums-com/70491.md) (community post): "New customers automatically receive BC27.4, while existing customers get email notifications"
- [Dynamics 365 Business Central: How to easily check users and their licenses (User Details)](../../../posts/yzhums-com/77046.md) (community post): "view all users and their assigned licenses in Business Central"
- [Dynamics 365 Business Central: New 28+ License Key for On-Premises (license key version update)](../../../posts/yzhums-com/77267.md) (community post): "Business Central On-Premises licensing changed effective October 1, 2026"
- [#BCTalent in APAC: Bridging the Talent Gap Together](../../../videos/y4yexz_hWPc.md) (video): "talent acquisition; team scaling; consultant training; enablement strategy"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
