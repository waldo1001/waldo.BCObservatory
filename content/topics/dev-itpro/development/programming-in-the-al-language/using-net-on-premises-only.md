---
id: topic/dev-itpro/development/programming-in-the-al-language/using-net-on-premises-only
type: topic
title: Using .NET (on-premises only)
summary: .NET interoperability from AL in Business Central on-premises. It answers questions about declaring and calling .NET types from AL, subscribing to .NET events, using .NET control add-ins, migrating to .NET Standard, and the legacy serialization guidance.
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-09T01:05:00.590Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: bcca392086fff1b70acd0add1c5cc93cbc73829b52351382ef726974c99b4f91
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dotnet-controladdins
    title: .NET control add-ins
    date: "2025-01-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-get-started-call-dotnet-from-al
    title: Get started with Microsoft .NET Interoperability from AL
    date: "2024-03-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migrate-from-dotnet-framework-to-dotnet-standard
    title: Migrating from .NET Framework to .NET Standard
    date: "2024-04-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dotnet-serializing-dotnetframework-types
    title: Serialize .NET Framework Types for Legacy Clients
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dotnet-subscribe-to-events
    title: Subscribe to .NET Events from AL On-Premises
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dotnet-controladdins
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-get-started-call-dotnet-from-al
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migrate-from-dotnet-framework-to-dotnet-standard
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dotnet-serializing-dotnetframework-types
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dotnet-subscribe-to-events
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language
  localizations: []
  videos: []
  posts:
    - post/demiliani-com/12123
    - post/dvlprlife-com/https-www-dvlprlife-com-2026-10-business-central-is-transitioning-to-dotnet-10--d3cb2afda2
    - post/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-8858724149942666914--7e2682363b
  guidelines: []
  changes:
    - change/bcapps/11013
learn_toc_path:
  - Development
  - Programming in the AL language
  - Using .NET (on-premises only)
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language
children: []
coverage:
  learn: 5
  code: 0
  video: 0
  blog: 3
  guideline: 0
bc_forms: []
member_hash: 16dba0894e31dd8da50949e6bdb1b79cc36fb092cdfcd340100f81445702d57a
narrative: generated
---

# Using .NET (on-premises only)

> .NET interoperability from AL in Business Central on-premises. It answers questions about declaring and calling .NET types from AL, subscribing to .NET events, using .NET control add-ins, migrating to .NET Standard, and the legacy serialization guidance.

Path: [Development](../../development.md) > [Programming in the AL language](../programming-in-the-al-language.md) > Using .NET (on-premises only) · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers how AL code in on-premises Business Central uses .NET. It is not available for cloud. The core page explains how to declare dotnet packages, reference assemblies and types, set type aliases and assembly probing paths, and call methods, properties and constructors from AL extensions.

Two pages build on that base. One shows how to subscribe to events published by .NET types, using global DotNet variables with the WithEvents attribute and AL triggers as handlers. The other covers .NET control add-ins, which let existing .NET and JavaScript add-ins run on-premises through AL interoperability. Converting them to native AL control add-ins is recommended if you want cloud support.

The remaining pages deal with platform change. The migration page explains moving add-ins from .NET Framework to .NET Standard for server version 21 and later, with the server moving to .NET 6.0 in v22. The serialization page is historical, because the legacy Windows client it served was removed in version 15.0. Start with the getting started page, then read the migration page if you maintain older add-ins.

## Key points

- Use .NET interoperability from AL only in on-premises deployments. It runs server-side.
- Getting started: declare dotnet packages, reference assemblies and types, and optionally set type aliases and assembly probing paths.
- AL code can call .NET methods, properties and constructors.
- Subscribe to .NET events with a global DotNet variable that has the WithEvents attribute, and handle them in AL triggers.
- .NET control add-ins (and JavaScript add-ins) work on-premises through AL interoperability. Convert them to native AL control add-ins for cloud support.
- Control add-in pages cover the declaration, the ApplicationVisible and ControlAddInExport attributes, and assembly probing paths.
- The server supports the .NET Standard runtime from v21, and the server executable moves to .NET 6.0 in v22. A .NET Framework compatibility mode exists, and the Visual Studio .NET Portability Analyzer and ApiPort help check migration.
- Serialization guidance (SerializableAttribute, ISerializable, GetObjectData) applied to the legacy Windows client, which was removed in version 15.0.

## Learn pages

- [.NET control add-ins](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dotnet-controladdins): Description of the process of declaring the usage of a .NET or JavaScript add-ins in AL.
- [Get started with Microsoft .NET Interoperability from AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-get-started-call-dotnet-from-al): Description of the process of referencing and using .NET types
- [Migrating from .NET Framework to .NET Standard](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-migrate-from-dotnet-framework-to-dotnet-standard): Describes of the process of migrating DLLs used from AL from .NET Framework to .NET Standard.
- [Serialize .NET Framework Types for Legacy Clients](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dotnet-serializing-dotnetframework-types): Review historical .NET Framework serialization for the Windows client, including serializable types, custom serialization, and server-side assignment.
- [Subscribe to .NET Events from AL On-Premises](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dotnet-subscribe-to-events): Learn how to subscribe to .NET events from AL in Business Central on-premises by using global DotNet variables, WithEvents, and an asynchronous timer.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#11013 Remove 43 unused DotNet alias declarations](../../../../changes/bcapps/11013.md) (code change): "Removed 43 unused DotNet alias declarations from the DotNet Aliases app"
- [Dynamics 365 Business Central on-prem: be careful when referencing .NET assemblies across versions.](../../../../posts/demiliani-com/12123.md) (community post): "ensure assemblies are compiled for .NET Standard if targeting version 21 or later"
- [Business Central Is Transitioning to .NET 10, and Here's What You Should Check](../../../../posts/dvlprlife-com/https-www-dvlprlife-com-2026-10-business-central-is-transitioning-to-dotnet-10--d3cb2afda2.md) (community post): "Business Central is transitioning from .NET 8 to .NET 10"
- [Business Central is transitioning to .NET 10](../../../../posts/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-8858724149942666914--7e2682363b.md) (community post): "on-premises solutions with DotNet interop need assembly compatibility verification"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
