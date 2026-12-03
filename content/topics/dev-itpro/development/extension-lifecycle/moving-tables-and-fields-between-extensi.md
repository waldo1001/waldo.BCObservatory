---
id: topic/dev-itpro/development/extension-lifecycle/moving-tables-and-fields-between-extensi
type: topic
title: Moving tables and fields between extensions (on-premises)
summary: "Moving tables and fields between extensions in on-premises Business Central: how ownership transfers using MovedTo and MovedFrom, and the development process for move-down, move-up and lateral moves. It answers questions about staging, versioning, publishing order and avoiding breaking changes."
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-03T01:09:30.345Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 52ff13ccd1067b5777609c3fdd43c7d2e54894f7e5e24beadd9f7a4e7c91d513
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-scenarios-moving-table-fields
    title: Development process for moving tables and fields between extensions
    date: "2026-12-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-move-table-fields-between-extensions
    title: Moving tables and fields between extensions
    date: "2025-03-31"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-scenarios-moving-table-fields
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-move-table-fields-between-extensions
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/extension-lifecycle
  localizations: []
  videos:
    - video/vQU-oYfDn88
  posts: []
  guidelines: []
learn_toc_path:
  - Development
  - Extension lifecycle
  - Moving tables and fields between extensions (on-premises)
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/extension-lifecycle
children: []
coverage:
  learn: 2
  code: 0
  video: 1
  blog: 0
  guideline: 0
bc_forms: []
member_hash: e781925b2d2638cc9a288286f1fa2795dd0863ec87a16728691c77f30ba7b959
narrative: generated
---

# Moving tables and fields between extensions (on-premises)

> Moving tables and fields between extensions in on-premises Business Central: how ownership transfers using MovedTo and MovedFrom, and the development process for move-down, move-up and lateral moves. It answers questions about staging, versioning, publishing order and avoiding breaking changes.

Path: [Development](../../development.md) > [Extension lifecycle](../extension-lifecycle.md) > Moving tables and fields between extensions (on-premises) · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section explains how to transfer ownership of a table or field from one extension to another in a controlled way. It relies on the MovedTo and MovedFrom properties together with ObsoleteState, and it supports staged moves so that breaking changes and data migration are handled. The concept page notes data migration starting from 2025 release wave 1.

Two pages make up the section. The overview page, "Moving tables and fields between extensions", describes the concepts: the properties, the PropagateDependency setting, staged moves and synthetic relations. The development process page gives step-by-step guidance for the three scenarios (move-down, move-up and lateral move), including how to version extensions and in what order to publish them.

Start with the concept page to understand the properties and staging. Then follow the process page for the scenario that matches your case before you change or publish any extension.

## Key points

- Ownership of a table or field moves between extensions using the MovedTo and MovedFrom properties.
- ObsoleteState is part of the process for retiring the item in the source extension.
- Three scenarios are covered: move-down, move-up and lateral move.
- Correct versioning and publishing order is needed to avoid breaking changes.
- Moves can be staged to handle breaking changes and data migration.
- The PropagateDependency setting and synthetic relations are covered in the concept page.
- The concept page refers to 2025 release wave 1 for data migration support.
- This section applies to on-premises deployments.

## Learn pages

- [Development process for moving tables and fields between extensions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-scenarios-moving-table-fields): A step-by-step guide on how to implement different scenarios for moving tables or fields
- [Moving tables and fields between extensions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-move-table-fields-between-extensions): Learn how to move tables and fields between extensions in Business Central.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [What's New: Moving Tables and Fields Between AppSource Extensions (2025 release wave 1)](../../../../videos/vQU-oYfDn88.md) (video): "Move Tables and Fields Between Extensions; Obsolation Property; MoveTo and MoveFrom Properties"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
