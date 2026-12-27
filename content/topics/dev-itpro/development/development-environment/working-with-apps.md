---
id: topic/dev-itpro/development/development-environment/working-with-apps
type: topic
title: Working with apps
summary: "Working with apps covers how to build and manage AL extensions for Business Central: app identity in app.json, runtime version choice, packaged resources, bundled data, and library or dependency apps. It answers questions about manifest settings, what to ship inside an extension, and how shared code apps behave."
tier: official
language: en
system: administration
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-27T00:45:54.706Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: cbc28cc2bbd220fa99695b6f0b15dd469ae8184958ec5b6e9eaf5adb520f97f6
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-resources
    title: Adding and Accessing Resources in Business Central extensions
    date: "2026-08-25"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-export-data-for-extension
    title: Adding Data for Business Central Extensions
    date: "2026-12-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-choosing-runtime
    title: Choose an AL Runtime Version for Business Central
    date: "2026-10-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-dependencies-libraries
    title: FAQ about Library & Dependency Apps in Business Central
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-identity
    title: Understand App Identity for AL Apps
    date: "2026-10-09"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-resources
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-export-data-for-extension
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-choosing-runtime
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-dependencies-libraries
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-identity
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/development-environment
  localizations: []
  videos:
    - video/8t3WaWh7K9Y
  posts: []
  guidelines: []
learn_toc_path:
  - Development
  - Development environment
  - Working with apps
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/development-environment
children: []
coverage:
  learn: 5
  code: 0
  video: 1
  blog: 0
  guideline: 0
bc_forms: []
member_hash: 80a2552c73aca59778fdb9e568092650f5d14f09ce0e7c5bb5b34b4b7e198dca
narrative: generated
---

# Working with apps

> Working with apps covers how to build and manage AL extensions for Business Central: app identity in app.json, runtime version choice, packaged resources, bundled data, and library or dependency apps. It answers questions about manifest settings, what to ship inside an extension, and how shared code apps behave.

Path: [Development](../../development.md) > [Development environment](../development-environment.md) > Working with apps · tier official · system administration · narrative **unreviewed** (model text not yet checked)

## Overview

This section collects practical topics for developers who package AL apps. The core file is app.json. It holds the app ID, version, name, publisher, runtime version and resource folder settings, so most pages come back to it.

Start with the app identity page to learn when to change the app ID, version, name or publisher. Then read the runtime version page to pick a runtime that every target environment supports, including Business Central online. After that, use the resources page and the data page to decide what to ship inside the extension: files other extensions can read, permission sets, web services, table data and report layouts.

If your app is shared code that other apps depend on, read the library and dependency apps FAQ. It covers packaging, installing, validating and updating such apps, plus marketplace offers and version requirements.

## Key points

- App identity is managed in app.json. The identity page explains when and how to change app ID, version, name and publisher.
- The AL runtime version is set in app.json and determines which AL capabilities are available. Choose one supported by all target environments, including Business Central online.
- The runtime version page covers compiler defaults, runtime version history and IntelliSense support, with releases from 2024 release wave 2 to 2026 release wave 2.
- Resources are packaged with resourceFolders in app.json. publicResourceFolders exposes resources to other extensions (runtime version 18.0).
- Resource limits: 16 MB per file, 128 MB per folder, 256 files.
- Extensions can include data such as permission sets, web services, starting table data and custom report layouts, exported with export commands and used during installation (version 18).
- The library and dependency apps FAQ covers dependency resolution, manifest settings, version requirements, marketplace offers, technical validation and update behavior.

## Learn pages

- [Adding and Accessing Resources in Business Central extensions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-resources): Describes how to package, share, and access resources, such as sample data, images, and schemas, across Business Central extensions.
- [Adding Data for Business Central Extensions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-export-data-for-extension): Add installation data to Business Central extensions. Define permission sets and package web services, data for shared tables, and legacy custom report layouts.
- [Choose an AL Runtime Version for Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-choosing-runtime): Choose an AL runtime version for Business Central extensions. Check compiler defaults, server compatibility, and runtime-to-product version mappings.
- [FAQ about Library & Dependency Apps in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-dependencies-libraries): Learn how Business Central library and dependency apps are installed, validated, and updated, including manifest requirements and Marketplace offers.
- [Understand App Identity for AL Apps](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-identity): Learn how app IDs, versions, names, publishers, and tenant scopes identify AL apps and affect upgrades, dependencies, and data continuity.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [What's New in AL: Easy Access to Source Code with Open In VS Code and GitHub Projects (2024)](../../../../videos/8t3WaWh7K9Y.md) (video): "Open In VS Code action on extension management page Source Control Details"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
