---
id: topic/dev-itpro/development/programming-in-the-al-language/handling-security/permission-sets-and-entitlements-overvie
type: topic
title: Permission sets and entitlements overview
summary: "Permission sets and entitlements in Business Central AL development: defining permission set and entitlement objects, composing and extending permission sets, setting object permissions, inherent permissions, exporting to XML, upgrading to AL-based permissions, and monitoring permission telemetry. It answers how-to and troubleshooting questions on access control."
tier: official
language: en
system: administration
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-25T00:47:23.464Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: ab41fdfc8f56d677bc434fdf0d9a3740b6d99bd32a438d05288099e5fbfdcbd8
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/api/dynamics_permissionset_get
    title: (automation API) Get permissionSet
    date: "2024-05-31"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-permission-changes-trace
    title: Analyzing Permission Changes Trace Telemetry
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-permission-dependency-cycle-trace
    title: Analyzing Permission Dependency Cycle Trace Telemetry
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-permission-error-trace
    title: Analyzing Permission Error Trace Telemetry
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-composing
    title: Composing Permission Sets from Other Permission Sets
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlement-object
    title: Entitlement object
    date: "2025-03-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlements-and-permissionsets-overview
    title: Entitlements and permission sets overview
    date: "2024-11-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-export-permission-sets
    title: Export Permission Sets to XML Files
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-inherent-permissions
    title: Inherent Permissions
    date: "2023-02-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-ext-object
    title: Permission Set Extension Object
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-object
    title: Permission set object
    date: "2025-06-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissions-on-database-objects
    title: Permissions on Objects
    date: "2025-06-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/resources/dynamics_permissionset
    title: permissionSet resource type
    date: "2024-05-31"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-permissions
    title: Upgrading Permission Sets and Permissions
    date: "2026-01-08"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/api/dynamics_permissionset_get
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-permission-changes-trace
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-permission-dependency-cycle-trace
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-permission-error-trace
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-composing
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlement-object
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlements-and-permissionsets-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-export-permission-sets
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-inherent-permissions
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-ext-object
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-object
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissions-on-database-objects
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/resources/dynamics_permissionset
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-permissions
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language/handling-security
  localizations: []
  videos:
    - video/asSSBl8Cj34
    - video/W_gve2ty7VM
  posts:
    - post/aardvarklabs-blog/3348
    - post/yzhums-com/22035
    - post/yzhums-com/64474
    - post/yzhums-com/65999
    - post/yzhums-com/69809
    - post/yzhums-com/72087
  guidelines: []
  changes:
    - change/bcapps/10449
    - change/bcapps/10579
    - change/bcapps/11561
    - change/bcapps/11961
    - change/bcapps/12255
    - change/bcapps/13435
    - change/bcapps/14890
    - change/bcapps/15649
    - change/bcapps/8947
    - change/bcapps/9281
    - change/bcapps/9599
    - change/bcapps/9692
    - change/bcquality/199
    - change/bcquality/310
    - change/bcquality/321
    - change/bcquality/325
learn_toc_path:
  - Development
  - Programming in the AL language
  - Handling security
  - Permission sets and entitlements overview
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language/handling-security
children: []
coverage:
  learn: 14
  code: 0
  video: 2
  blog: 6
  guideline: 0
bc_forms: []
member_hash: f33e0b05969bd241cd9a1772129a10fa1fed0a52c873f9fef18f928c6cfd523a
narrative: generated
---

# Permission sets and entitlements overview

> Permission sets and entitlements in Business Central AL development: defining permission set and entitlement objects, composing and extending permission sets, setting object permissions, inherent permissions, exporting to XML, upgrading to AL-based permissions, and monitoring permission telemetry. It answers how-to and troubleshooting questions on access control.

Path: [Development](../../../development.md) > [Programming in the AL language](../../programming-in-the-al-language.md) > [Handling security](../handling-security.md) > Permission sets and entitlements overview · tier official · system administration · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers how access is controlled in Business Central from the AL developer's side. Entitlements give access based on purchased licenses or Microsoft Entra roles. Permissions are assigned by administrators. Permission sets group permissions logically. The "Entitlements and permission sets overview" page explains these terms and is the best starting point.

Next come the building blocks. The Permission set object and the page on composing permission sets cover the Permissions, Assignable, IncludedPermissionSets and ExcludedPermissionSets properties. The Permission Set Extension object adds permissions to existing sets from an extension. The Permissions on Objects page explains direct and indirect permissions and the abbreviations. The Entitlement object page covers entitlements for licensing and Marketplace apps. Inherent Permissions lets specific AL methods run with temporary elevated rights.

Operational pages cover moving and monitoring permissions. These are exporting permission sets to XML, upgrading from legacy data-based permissions to AL object-based permissions, and three telemetry pages. The telemetry pages cover permission changes, permission errors (RT0031) and dependency cycles (RT0032).

## Key points

- Entitlements are license-based access, permissions are assigned by administrators, and permission sets are logical groups of permissions.
- AL permission sets can be composed with IncludedPermissionSets and ExcludedPermissionSets, with the Assignable property controlling whether they can be assigned.
- Permission set extension objects add permissions to existing sets and apply automatically on install and removal on uninstall.
- Permissions on objects use read, insert, modify, delete and execute levels, with direct and indirect permissions and wildcard support.
- The inherentpermissions attribute grants temporary permissions to specific AL methods or events without changing user permission sets.
- Entitlement objects (2023 release wave 2) support role-based, per-user plan, unlicensed, Entra group and application scope entitlements, and Marketplace app monetization.
- Permission sets can be exported to XML from the Permission Sets page or with the VS Code command AL: Generate permission set as XML file.
- Upgrading from versions before 18.0 means moving legacy data-based permissions to AL object-based permission set and extension objects.

## Learn pages

- [(automation API) Get permissionSet](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/api/dynamics_permissionset_get): Gets a permission set object in Dynamics 365 Business Central.
- [Analyzing Permission Changes Trace Telemetry](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-permission-changes-trace): Analyze Business Central permission change telemetry to track permission sets, user assignments, and changes made by extensions during installation or updates.
  - Status: Permission changes telemetry applies to Business Central 2020 release wave 2, version 17.2, and later.
  - Permission telemetry tracks user-defined permission set additions, removals, links to system sets, and assignments to users or groups.
  - Limit: AL permission events are emitted only in Business Central online; LC0058 event emitted during extension installation or updates.
  - Permission set assignment events capture permission set ID, app ID, and scope of the assigned permission set.
  - Permission set link events track links between user-defined and system permission sets with total count of links.
  - In the observatory: [Codeunit 1351 "Telemetry Subscribers"](../../../../../objects/codeunit/1351.md)
- [Analyzing Permission Dependency Cycle Trace Telemetry](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-permission-dependency-cycle-trace): Analyze permission dependency cycle telemetry in Business Central to identify circular permission set references and investigate the dependency path.
  - Permission dependency cycles occur when permission sets reference themselves; system prevents circular references.
  - Dependency cycle event logs the full cycle path showing how sets reference each other; long paths are truncated at middle.
  - Cycle discovery telemetry includes AL object ID and type, stack trace, and cyclic permission set dependency path.
  - Severity level 3 for dependency cycle event indicates an error that blocks permission operations.
- [Analyzing Permission Error Trace Telemetry](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-permission-error-trace): Analyze permission error telemetry in Business Central to identify missing permissions, inspect affected objects, and investigate errors reported to users.
  - Permission error telemetry is emitted when users get permission-related error dialogs in Business Central.
  - Permission error events capture object ID and name, permission area (System, Entitlement, Company, Object), and permission type required.
  - Error messages include affected AL object type (page, table, etc.), client type, and AL stack trace for investigation.
  - Permission error dimension permissionArea indicates whether error is related to system, entitlement, company, or specific object.
- [Composing Permission Sets from Other Permission Sets](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-composing): Compose AL permission sets in Business Central, include or exclude existing permission sets, and understand how direct and indirect permissions combine.
- [Entitlement object](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlement-object): Discover how to define and use entitlement objects in AL for Business Central.
- [Entitlements and permission sets overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlements-and-permissionsets-overview): Learn about the different built-in methods to control which users can do what so that you can design the Business Central permission sets more precisely.
- [Export Permission Sets to XML Files](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-export-permission-sets): Export Business Central permission sets from the client or generate XML in Visual Studio Code, and understand permission values and object type mappings.
- [Inherent Permissions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-inherent-permissions): Description of how inherent permissions work and the InherentPermissions attribute in AL for Business Central.
- [Permission Set Extension Object](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-ext-object): Use AL permission set extension objects in Business Central to add permissions to existing sets and design targeted changes that avoid excess access.
- [Permission set object](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-object): Describes the permission set object, which sets permissions on objects in AL for Business Central.
- [Permissions on Objects](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissions-on-database-objects): This article provides an overview of permissions on objects in Business Central.
- [permissionSet resource type](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/resources/dynamics_permissionset): A permission set object in Dynamics 365 Business Central.
- [Upgrading Permission Sets and Permissions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/upgrade/upgrade-permissions): Describes how to upgrade permissions and permission sets

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10449 Remove permission set ref and move the Page Inspector changes to BCApps](../../../../../changes/bcapps/10449.md) (code change): "Removes references to the soon-to-be-obsoleted table Extension Execution Info from permission sets"
- [#10579 [Bug 638696] Add teaching tip to Effective Permissions page 9852](../../../../../changes/bcapps/10579.md) (code change): "teaching tip to explain what effective permissions are"
- [#11561 [Permissions] Fix read-only error in obsolete permission cleanup](../../../../../changes/bcapps/11561.md) (code change): "Remove Obsolete Permissions action now deletes only from the Tenant Permission table"
- [#11961 Cache security group resolution in Effective Permissions](../../../../../changes/bcapps/11961.md) (code change): "Cache security group resolution in Effective Permissions"
- [#12255 Fix overwrite import of exported system permission sets](../../../../../changes/bcapps/12255.md) (code change): "System permission set imports with overwrite option now correctly delete permissions"
- [#13435 Adding Work Type read permissions](../../../../../changes/bcapps/13435.md) (code change): "Work Type read permissions were added to the Time Sheets Edit permission set"
- [#14890 Manufacturing: Open Subcontracting Worksheet without extension permissions](../../../../../changes/bcapps/14890.md) (code change): "without extension management permissions can now open"
- [#15649 Bug 662999: [SOA] Allow session-close time registration through inherent permissions](../../../../../changes/bcapps/15649.md) (code change): "LogInManagement now has inherent permissions to create and modify User Time Register entries"
- [#8947 [Permissions] Add Where-Used and Permissions Overview navigation actions](../../../../../changes/bcapps/8947.md) (code change): "Navigation actions have been added to Permission Sets, Permission Set cards, Table Information"
- [#9281 Add read isolation support to Isolated Storage Management](../../../../../changes/bcapps/9281.md) (code change): "Isolated Storage Management codeunit now provides Get method overloads that accept an IsolationLevel parameter"
- [#9599 Add event subscriber for OpenPermissionSetPage](../../../../../changes/bcapps/9599.md) (code change): "enables programmatic opening of the permission set details card"
- [#9692 Fix effective permission filtering](../../../../../changes/bcapps/9692.md) (code change): "The Effective Permissions page now displays specific object permissions correctly"
- [#199 Fix indirect permission letters: `ri` is indirect read plus insert](../../../../../changes/bcquality/199.md) (code change): "permission letters r, i, m, d each represent one permission"
- [#310 Correct inherent permissions least-privilege guidance](../../../../../changes/bcquality/310.md) (code change): "inherent permissions least-privilege by using extension-owned setup tables"
- [#321 Clarify DataClassification inheritance and AS0016 in privacy reviews](../../../../../changes/bcquality/321.md) (code change): "DataClassification inheritance and AS0016 in privacy reviews"
- [#325 Clarify company selection after Reset and test intentional remote reads](../../../../../changes/bcquality/325.md) (code change): "clarify how to distinguish legitimate cross-company lookups from unauthorized data exposure"
- [Step-by-Step Guide to Secure Business Central Agent Implementations in AL](../../../../../posts/aardvarklabs-blog/3348.md) (community post): "implementing restrictive profiles, page customizations, and permission sets"
- [Dynamics 365 Business Central: Do users really need permissions for Temporary Tables? (Permissions and temporary tables)](../../../../../posts/yzhums-com/22035.md) (community post): "Temporary tables in Dynamics 365 Business Central do not require Table Data permissions"
- [Dynamics 365 Business Central: How to check whether the current user has only the Microsoft 365 Plan in AL](../../../../../posts/yzhums-com/64474.md) (community post): "Check if the user's Plan ID matches the Microsoft 365 Plan ID from the Plan Ids codeunit"
- [Dynamics 365 Business Central: Remove obsolete permissions from all permission sets](../../../../../posts/yzhums-com/65999.md) (community post): "Permission sets contain permissions for specific database objects and must be assigned to users"
- [Dynamics 365 Business Central: Make sure to generate the permission set file before installing your extension](../../../../../posts/yzhums-com/69809.md) (community post): "Permission set files must be generated for AL extensions so non-Super users can access customized pages"
- [Dynamics 365 Business Central: How to easily prevent users from adding or modifying Links and Notes (Making Links and Notes Read-Only)](../../../../../posts/yzhums-com/72087.md) (community post): "Excluding Insert, Modify, and Delete permissions on RecordLinks makes Links and Notes read-only"
- [What's Cooking in Business Central: Replace Permission Sets Upon Import](../../../../../videos/asSSBl8Cj34.md) (video): "Replace permission sets upon import; Import permission sets action"
- [What's New: AL-Go for GitHub on Security (2025 release wave 1)](../../../../../videos/W_gve2ty7VM.md) (video): "al-go; github; azure trusted signing; github app authentication; security"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
