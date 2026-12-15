---
id: topic/dev-itpro/development/system-and-application-reference-documen
type: topic
title: System and application reference documentation
summary: System and application reference documentation explains how the Business Central application is organized into modular layers and how to contribute modules to the System Application through the BCApps repository. It answers questions about the System Application and Business Foundation layers, module architecture, and the contribution workflow.
tier: official
language: en
system: development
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
  input_hash: b60b5235561d8e719ec5c6920c8e1a32fc382290a6c14ffee490e8681803d4de
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-change-a-module
    title: Change a System Application Module in Business Central
    date: "2026-10-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-create-a-wrapper-module
    title: Create a .NET Wrapper Module
    date: "2025-06-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-create-data-migration-app
    title: Create a Data Migration App Using Facades
    date: "2026-12-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-new-module
    title: Create a new module in the System Application
    date: "2026-10-29"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-getting-started
    title: Get started with modules
    date: "2026-10-29"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-blueprint
    title: Module Architecture in the System Application
    date: "2026-10-29"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-system-application-overview
    title: Overview of the application
    date: "2024-08-29"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-set-up-an-environment
    title: Set up an environment for developing a module
    date: "2025-11-10"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-system-application-overview
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development
    - topic/dev-itpro/development/system-and-application-reference-documen/creating-new-modules
  localizations: []
  videos: []
  posts:
    - post/aardvarklabs-blog/2678
    - post/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-32-unit-of-measure-management-codeunit--bcda67d854
    - post/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-42-user-setup-management--0c395048ea
    - post/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-43-regex-codeunit--c80818b540
  guidelines: []
  changes:
    - change/al-go/2301
    - change/al-go/2334
learn_toc_path:
  - Development
  - System and application reference documentation
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development
children:
  - topic/dev-itpro/development/system-and-application-reference-documen/creating-new-modules
coverage:
  learn: 8
  code: 0
  video: 0
  blog: 4
  guideline: 0
bc_forms: []
member_hash: 23ce03a9e370ee7c69829ad0aefed3ab60ddd0fcb05357ae074535a6b105469c
narrative: generated
---

# System and application reference documentation

> System and application reference documentation explains how the Business Central application is organized into modular layers and how to contribute modules to the System Application through the BCApps repository. It answers questions about the System Application and Business Foundation layers, module architecture, and the contribution workflow.

Path: [Development](../development.md) > System and application reference documentation · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section describes the structure of the Business Central application. The application is being refactored into smaller modular layers to improve code organization and maintainability. The System Application layer holds ERP agnostic functionality, and the Business Foundation layer holds ERP related functionality.

The section has one overview page and one subtopic. The overview page explains the layering and is the place to start. The subtopic, Creating new modules, is the practical follow-up for developers who want to build, change or contribute modules in the System Application through the BCApps repository.

Creating new modules has seven pages. They cover environment setup, module architecture, facade and implementation codeunits, .NET wrapper modules, data migration apps and the pull request workflow. Read the overview first, then move to the subtopic when you are ready to work in the repository.

## Key points

- The application is being refactored into smaller modular layers to improve code organization and maintainability.
- The System Application layer contains ERP agnostic functionality.
- The Business Foundation layer contains ERP related functionality.
- Creating new modules explains how to build, change and contribute modules through the BCApps repository.
- The subtopic covers environment setup and module architecture.
- It also covers facade and implementation codeunits, and .NET wrapper modules.
- It includes data migration apps and the pull request workflow for contributions.

## Subtopics

- [Creating new modules](system-and-application-reference-documen/creating-new-modules.md) (7 pages)

## More Learn pages

- [Overview of the application](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-system-application-overview): This article provides an overview of the modules in the Business Central application, and information about how you can use them.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#2301 Provide package cache to aldoc when building reference documentation](../../../changes/al-go/2301.md) (code change): "aldoc when building reference documentation for artifact-based apps"
- [#2334 Handle app names with underscores correctly for reference documentation](../../../changes/al-go/2334.md) (code change): "Handle app names with underscores correctly for reference documentation"
- [Understanding AL Development: The Type Helper Code Unit](../../../posts/aardvarklabs-blog/2678.md) (community post): "Type Helper sits in the System.Reflection namespace and has 74 active procedures"
- [BC Friday Tips #32 Unit of Measure Management Codeunit](../../../posts/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-32-unit-of-measure-management-codeunit--bcda67d854.md) (community post): "built-in functions for handling unit of measure conversions"
- [BC Friday Tips #42 User Setup Management](../../../posts/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-42-user-setup-management--0c395048ea.md) (community post): "The User Setup Management codeunit provides built-in functions for checking posting dates"
- [BC Friday Tips #43 Regex Codeunit](../../../posts/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-43-regex-codeunit--c80818b540.md) (community post): "Business Central includes a Regex codeunit that enables pattern matching in text"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
