---
id: topic/dev-itpro/development/development-environment/working-with-apps
type: topic
title: Working with apps
summary: "Working with apps covers how to build and manage Business Central AL extensions: app identity in app.json, runtime version choice, packaging resources, adding data to install, and library and dependency apps. It answers questions about manifest settings, versioning, and what ships with an extension."
tier: official
language: en
system: administration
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
  input_hash: 0dabae7321bc09be58f4953cfb345f7f56436159c84785bb47af80f317b72fcc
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
    title: Adding data for Extensions
    date: "2021-04-01"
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
  videos: []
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
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: 80a2552c73aca59778fdb9e568092650f5d14f09ce0e7c5bb5b34b4b7e198dca
narrative: generated
---

# Working with apps

> Working with apps covers how to build and manage Business Central AL extensions: app identity in app.json, runtime version choice, packaging resources, adding data to install, and library and dependency apps. It answers questions about manifest settings, versioning, and what ships with an extension.

Path: [Development](../../development.md) > [Development environment](../development-environment.md) > Working with apps · tier official · system administration · narrative **unreviewed** (model text not yet checked)

## Overview

This section collects practical topics for developers who manage AL apps beyond writing code. Most of them revolve around the app.json manifest: the app's identity (ID, version, name, publisher, scope), the AL runtime version, and the resource folders an extension packages or exposes.

Start with the app identity page to learn when the app ID, version, name and publisher can be changed. Then read the runtime version page to pick a runtime that all your target environments, including Business Central online, support. The resources page and the page on adding data cover what an extension can carry and read at run time or import at install. The library and dependency apps FAQ covers shared code apps that other apps depend on, including packaging, installing, validating and updating them.

## Key points

- App identity is managed in app.json. The identity page explains when and how to change app ID, version, name, publisher and scope.
- The AL runtime version is set in app.json and determines which AL capabilities you can use. Choose one supported by all target environments, including Business Central online.
- The runtime version page lists the version history and the compiler defaults, and mentions IntelliSense support.
- Resources are packaged with resourceFolders in app.json. publicResourceFolders exposes resources so other extensions can read them. This is documented for runtime version 18.0.
- Resource limits are 16 MB per file, 128 MB per folder and 256 files.
- Extensions can include permission sets, web services, table data and custom report layouts, which are imported during installation. The NavApp.LoadPackageData procedure is mentioned for the table data.
- The library and dependency apps FAQ covers distribution, dependency resolution, marketplace offers, version requirements, technical validation and update behavior.

## Learn pages

- [Adding and Accessing Resources in Business Central extensions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-resources): Describes how to package, share, and access resources, such as sample data, images, and schemas, across Business Central extensions.
- [Adding data for Extensions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-export-data-for-extension): How you can add data such as permisisons, web services, and table data for an extension.
- [Choose an AL Runtime Version for Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-choosing-runtime): Choose an AL runtime version for Business Central extensions. Check compiler defaults, server compatibility, and runtime-to-product version mappings.
- [FAQ about Library & Dependency Apps in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-dependencies-libraries): Learn how Business Central library and dependency apps are installed, validated, and updated, including manifest requirements and Marketplace offers.
- [Understand App Identity for AL Apps](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-identity): Learn how app IDs, versions, names, publishers, and tenant scopes identify AL apps and affect upgrades, dependencies, and data continuity.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
