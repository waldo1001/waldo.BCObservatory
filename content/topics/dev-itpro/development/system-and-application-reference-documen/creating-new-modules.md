---
id: topic/dev-itpro/development/system-and-application-reference-documen/creating-new-modules
type: topic
title: Creating new modules
summary: Creating new modules covers how to build, change and contribute modules in the Business Central System Application through the BCApps repository. It answers questions about environment setup, module architecture, facade and implementation codeunits, .NET wrapper modules, data migration apps and the pull request workflow.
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
  input_hash: 816de1fd525e435787449cbd45ee34bed367155c4b2de9165d8342badedcd4ae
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-set-up-an-environment
    title: Set up an environment for developing a module
    date: "2025-11-10"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-change-a-module
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-create-a-wrapper-module
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-create-data-migration-app
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-new-module
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-getting-started
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-blueprint
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-set-up-an-environment
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/system-and-application-reference-documen
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Development
  - System and application reference documentation
  - Creating new modules
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/system-and-application-reference-documen
children: []
coverage:
  learn: 7
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: 11a86dd917b7904172314446f1ce8b3bb1eb6033da64b5cf86c59d3a5c6f6915
narrative: generated
---

# Creating new modules

> Creating new modules covers how to build, change and contribute modules in the Business Central System Application through the BCApps repository. It answers questions about environment setup, module architecture, facade and implementation codeunits, .NET wrapper modules, data migration apps and the pull request workflow.

Path: [Development](../../development.md) > [System and application reference documentation](../system-and-application-reference-documen.md) > Creating new modules · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section is for developers who want to add or modify modules in the System Application. It starts with general requirements and getting-started steps (AL development, Git, environment setup), then moves to setting up a local environment with GitHub, Docker, BcContainerHelper and Visual Studio Code.

The architecture page gives design recommendations for API design, packaging, dependencies, object accessibility and testing. The task pages build on it: create a new module (app.json, facade and implementation codeunits, tests, pull request), change an existing module, create a .NET wrapper module (Regex is the example), and create a data migration app using facades.

Start with "Get started with modules", then set up the environment and read the architecture page before following the create or change guides.

## Key points

- Get started with modules lists the requirements: AL development, Git, environment setup, and contribution guidelines.
- Environment setup uses the BCApps repository from GitHub, a Docker container, BcContainerHelper and Visual Studio Code.
- Architecture guidance covers public facade design, the internal access modifier, the Access property for table fields, SingleInstance, Extensible and internalsVisibleTo configuration.
- Creating a new module involves an app.json file, a facade codeunit, an implementation codeunit, tests and a GitHub pull request (version 17.0.0.0 is mentioned).
- Changing a module means updating the implementation, exposing functionality through the public API, adding tests, and following the Git and pull request workflow.
- A .NET wrapper module exposes .NET functionality in AL using codeunits and temporary tables, with the facade and argument-table patterns, and Regex as the example.
- A data migration app registers a migrator, stages source data, maps records through entity facades, and tracks status and errors using the framework's event-driven design.

## Learn pages

- [Change a System Application Module in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-change-a-module): Learn how to update an existing Business Central System Application module, preserve its public API, add tests, and contribute your changes to BCApps.
  - In the observatory: [Codeunit 4110 "Base64 Convert"](../../../../objects/codeunit/4110.md), [Codeunit 4111 "Base64 Convert Impl."](../../../../objects/codeunit/4111.md)
- [Create a .NET Wrapper Module](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-create-a-wrapper-module): This article provides a description of how to contribute a .NET wrapper module.
  - In the observatory: [Codeunit 3960 "Regex"](../../../../objects/codeunit/3960.md), [Codeunit 3961 "Regex Impl."](../../../../objects/codeunit/3961.md), [Table 3965 "Matches"](../../../../objects/table/3965.md), [Table 3966 "Regex Options"](../../../../objects/table/3966.md)
- [Create a Data Migration App Using Facades](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-create-data-migration-app): Learn how to create a Business Central data migration app using facades, staging tables, and events, with C5 and QuickBooks source examples.
  - In the observatory: [Codeunit 6100 "Data Migration Facade"](../../../../objects/codeunit/6100.md), [Codeunit 6101 "Data Migration Status Facade"](../../../../objects/codeunit/6101.md), [Codeunit 6112 "Customer Data Migration Facade"](../../../../objects/codeunit/6112.md), [Table 1800 "Data Migrator Registration"](../../../../objects/table/1800.md), [Table 1801 "Data Migration Entity"](../../../../objects/table/1801.md)
- [Create a new module in the System Application](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-new-module): Learn how to create a new module in the System Application.
  - In the observatory: [Codeunit 1483 "XmlWriter"](../../../../objects/codeunit/1483.md)
- [Get started with modules](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-getting-started): Provides an overview of what you need to work with modules in the System Application.
- [Module Architecture in the System Application](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-blueprint): Design System Application modules with clear public APIs, internal implementations, separate tests, and XML documentation that fit BCApps conventions.
- [Set up an environment for developing a module](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-set-up-an-environment): Learn how to set up the tools you need to build a module in the System Application.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
