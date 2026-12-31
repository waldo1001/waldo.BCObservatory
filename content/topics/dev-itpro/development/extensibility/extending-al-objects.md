---
id: topic/dev-itpro/development/extensibility/extending-al-objects
type: topic
title: Extending AL objects
summary: "Extending AL objects covers how Business Central extensions add to existing objects without changing base code: table, page, report, enum and permission set extensions, application areas, and event types. It answers questions about extension syntax, keywords, and events."
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-31T00:47:23.193Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: e5e9f1b97b3aab752be7e5edda5ce9889b55972649f6bc922044181e33b409a0
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-event-types
    title: Event types
    date: "2025-05-21"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extending-application-areas
    title: Extending Application Areas
    date: "2025-01-10"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extensible-enums
    title: Extensible Enums
    date: "2025-05-21"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-ext-object
    title: Page extension object
    date: "2024-11-13"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-ext-object
    title: Report extension object
    date: "2024-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-table-ext-object
    title: Table extension object
    date: "2024-04-17"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-event-types
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extending-application-areas
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extensible-enums
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-ext-object
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-ext-object
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-ext-object
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-table-ext-object
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/extensibility
  localizations: []
  videos: []
  posts:
    - post/dvlprlife-com/https-www-dvlprlife-com-2026-07-weekly-review-business-central-al-development-june-28-july-4-2026--3ba0f69570
    - post/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-5876765753602227342--dc85fd75c1
    - post/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-6265805346314332006--6288317504
    - post/yzhums-com/61818
    - post/yzhums-com/67949
    - post/yzhums-com/72539
    - post/yzhums-com/77505
  guidelines: []
  changes:
    - change/bcapps/10067
    - change/bcapps/10352
    - change/bcapps/10370
    - change/bcapps/10382
    - change/bcapps/10438
    - change/bcapps/9217
learn_toc_path:
  - Development
  - Extensibility
  - Extending AL objects
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/extensibility
children: []
coverage:
  learn: 7
  code: 0
  video: 0
  blog: 7
  guideline: 0
bc_forms: []
member_hash: 9ebfd0c8a95564cad3895173960c88fe73af3e7b6e4de945b95a59be2bfcd58c
narrative: generated
---

# Extending AL objects

> Extending AL objects covers how Business Central extensions add to existing objects without changing base code: table, page, report, enum and permission set extensions, application areas, and event types. It answers questions about extension syntax, keywords, and events.

Path: [Development](../../development.md) > [Extensibility](../extensibility.md) > Extending AL objects · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section describes the AL object types and mechanisms used to extend the base application. Each extension object page covers one object type: table extensions add fields, keys and trigger code, page extensions add or move controls and actions, report extensions add columns, data items, request page elements and layouts, and permission set extensions add permissions to existing sets. Extensible enums let other extensions add values through enumextension objects.

Two pages cover wider mechanisms. Event types explain business, integration, global and trigger events and how to publish, raise and subscribe to them. Extending Application Areas explains how to add features that show or hide controls for different experience tiers.

Start with Event types to understand how extensions react to application behavior. Then read the page for the object you want to extend. The Extensible property appears in several pages, so check it when you want your own objects to be extended.

## Key points

- Event types include business events, integration events, global events, and database and page trigger events. The page explains how to publish, raise and subscribe to them.
- Table extensions add fields, keys and trigger code without modifying the base table. The page also covers field tooltips and the Extensible property.
- Page extensions use addfirst, addlast, addafter, addbefore, modify, movefirst, movelast, moveafter and movebefore to change layout and actions.
- Report extensions add columns, data items, triggers, request page elements and multiple report layouts. The page is tied to 2022 release wave 1.
- Extensible enums use the Extensible property and enumextension objects to add values. The page covers ordinal values, caption formatting, enum conversion and assignment compatibility.
- Permission set extensions add permissions to existing sets. Permissions are assigned when the extension is installed and removed when it is uninstalled.
- Application areas are extended by adding fields to the Application Area Setup table and subscribing to the OnGetExperienceAppArea and OnValidateApplicationAreas events.

## Learn pages

- [Event types](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-event-types): Business Central supports different types of events including BusinessEvent, IntegrationEvent, Global, and trigger events.
  - In the observatory: [Codeunit 40 "LogInManagement"](../../../../objects/codeunit/40.md), [Codeunit 42 "Caption Class"](../../../../objects/codeunit/42.md), [Codeunit 44 "ReportManagement"](../../../../objects/codeunit/44.md), [Codeunit 49 "GlobalTriggerManagement"](../../../../objects/codeunit/49.md)
- [Extending Application Areas](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extending-application-areas): Learn about extending application areas in Business Central.
  - In the observatory: [Table 9178 "Application Area Setup"](../../../../objects/table/9178.md)
- [Extensible Enums](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extensible-enums): Overview of the enumeration type and the concept of extending them.
- [Page extension object](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-ext-object): Extend page objects with page extension objects in AL for Business Central.
- [Permission Set Extension Object](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-ext-object): Use AL permission set extension objects in Business Central to add permissions to existing sets and design targeted changes that avoid excess access.
- [Report extension object](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-ext-object): The report extension object in AL for Business Central allows you to create an extension of an existing report.
  - In the observatory: [Report 111 "Customer - Top 10 List"](../../../../objects/report/111.md)
- [Table extension object](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-table-ext-object): This article describes the table extension object in AL for Business Central.
  - In the observatory: [Table 18 "Customer"](../../../../objects/table/18.md)

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10067 [Quality Management] Enable Bin code selection for transfer disposition in workflow response](../../../../changes/bcapps/10067.md) (code change): "Bin code selection is now available for transfer disposition in workflow responses"
- [#10352 [Master]-Bug 646964: Withholding Tax Prod. Posting Group is missing o…](../../../../changes/bcapps/10352.md) (code change): "New page extension adds the withholding tax product posting group"
- [#10370 [Master]-Bug 647018: Withholding tax for Employees and GL Accounts](../../../../changes/bcapps/10370.md) (code change): "WHT product posting group is inherited from the G/L balance account"
- [#10382 [Expense Agent] Fix administrative recall history access](../../../../changes/bcapps/10382.md) (code change): "Recalls by someone other than the submitter are logged as BC User activity"
- [#10438 [Master] - Bug 647272: [Expense Agent] Unwanted caption in expense report FactBox](../../../../changes/bcapps/10438.md) (code change): "Expense Report FactBox caption changed to Expense Report"
- [#9217 [Extensibility][SubscriptionBilling]: Make IsLineAttachedToBillingLine accessible from external apps in Sales Line and Purchase Line](../../../../changes/bcapps/9217.md) (code change): "IsLineAttachedToBillingLine procedure visibility changed from internal to public"
- [Weekly Review: Business Central AL Development – June 28–July 4, 2026](../../../../posts/dvlprlife-com/https-www-dvlprlife-com-2026-07-weekly-review-business-central-al-development-june-28-july-4-2026--3ba0f69570.md) (community post): "Item Attributes Factbox can be added to Item Ledger Entries through a page extension"
- [Business Central 29.0: Major Change to Table Extensions and SQL Storage.](../../../../posts/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-5876765753602227342--dc85fd75c1.md) (community post): "table extension fields are stored in the database, moving from a companion-table"
- [Business Central 29: How Many Fields Can a Table Really Have?](../../../../posts/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-6265805346314332006--6288317504.md) (community post): "stores table-extension fields in the same database table as the base"
- [Dynamics 365 Business Central: How to substitute a page for another page via AL](../../../../posts/yzhums-com/61818.md) (community post): "Page substitution in Dynamics 365 Business Central allows developers to redirect users to a different page"
- [Business Central 2025 wave 2 (BC27): Editable fields in page customizations](../../../../posts/yzhums-com/67949.md) (community post): "page fields defined in page customizations can be made editable"
- [Dynamics 365 Business Central: How to display/add “Sent To” on the Sent Emails (8883, List) page?](../../../../posts/yzhums-com/72539.md) (community post): "page extension that reads the Message Id with RecordRef, loads the message through the public Email Message codeunit"
- [Business Central 2027 wave 1 (BC30): Remove ability to expose a Microsoft page as an OData endpoint (Disable OData web services on Microsoft UI pages)](../../../../posts/yzhums-com/77505.md) (community post): "copy the page source code into their own extensions before upgrading"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
