---
id: topic/dev-itpro/development/development-environment/compile-publish-and-debug
type: topic
title: Compile, publish, and debug
summary: Compiling, publishing, debugging and profiling AL extensions for Business Central in Visual Studio Code. It answers questions about breakpoints, attach and snapshot debugging, the AL Profiler, compilation scope, app signing, Entra authentication on-premises and RAD publishing.
tier: official
language: en
system: administration
review:
  state: reviewed
  by: opus
  at: "2027-01-02T00:33:12.257Z"
  flags: []
generated:
  at: "2027-01-02T00:33:12.258Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 9c6201ba9eefe26ba77ab4b13013eefcc255a1cbff588decb02ada3fe722c0ae
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-profiler-overview
    title: Analyze AL Performance with the AL Profiler
    date: "2026-10-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-attach-debug-next
    title: Attach and Debug Next in Business Central
    date: "2026-10-15"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-compilation-scope-overview
    title: Compilation scope overview
    date: "2025-05-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debugging
    title: Debug AL Code in Visual Studio Code
    date: "2026-10-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debug-upgrade-install-code
    title: Debug Upgrade and Install Code in AL
    date: "2026-10-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debugging-conditional-breakpoints
    title: Set Conditional Breakpoints in AL
    date: "2026-10-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sign-extension
    title: Sign an App Package File for Business Central
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-snapshot-debugging
    title: Snapshot debugging
    date: "2026-09-25"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-troubleshoot-vscode-webclient
    title: Troubleshoot in Visual Studio Code directly from the web client
    date: "2025-03-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debug-mcp-server
    title: Troubleshooting MCP Server for AL
    date: "2026-03-10"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-aad-auth-onprem
    title: Use Microsoft Entra authentication for Business Central on-premises installations
    date: "2024-01-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-rad-publishing
    title: Work with Rapid Application Development
    date: "2025-07-01"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-profiler-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-attach-debug-next
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-compilation-scope-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debugging
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debug-upgrade-install-code
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debugging-conditional-breakpoints
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sign-extension
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-snapshot-debugging
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-troubleshoot-vscode-webclient
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debug-mcp-server
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-aad-auth-onprem
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-rad-publishing
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/development-environment
  localizations: []
  videos:
    - video/QT3RKx9rGJA
    - video/tzeO0mc8RJo
  posts: []
  guidelines: []
  changes:
    - change/bcapps/10212
    - change/bcapps/12320
learn_toc_path:
  - Development
  - Development environment
  - Compile, publish, and debug
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/development-environment
children: []
coverage:
  learn: 12
  code: 0
  video: 2
  blog: 0
  guideline: 0
bc_forms: []
member_hash: ee453a3841cc13e047eb0ecef3884b62fea0ba28cf771b2964fcbe8fa81ddd66
narrative: generated
---

# Compile, publish, and debug

> Compiling, publishing, debugging and profiling AL extensions for Business Central in Visual Studio Code. It answers questions about breakpoints, attach and snapshot debugging, the AL Profiler, compilation scope, app signing, Entra authentication on-premises and RAD publishing.

Path: [Development](../../development.md) > [Development environment](../development-environment.md) > Compile, publish, and debug · tier official · system administration · narrative reviewed (checked by Opus)

## Overview

This section covers the daily build and troubleshoot loop for AL developers. It includes compile settings (compilation scope with OnPrem or Cloud target levels, and Rapid Application Development publishing with delta compilation), debugging tools, performance analysis, and packaging.

The debugging pages build on each other. Start with "Debug AL Code in Visual Studio Code" for breakpoints, break on errors and record changes. Then go to conditional breakpoints, attach and debug next (for sessions not launched from VS Code), debugging install and upgrade code, and snapshot debugging for recording on a server and inspecting offline. The MCP Server for AL page covers AI-assisted analysis of call stacks and variables with GitHub Copilot. Another page covers starting a VS Code debugging session directly from the web client.

Other pages cover the AL Profiler for finding performance hot spots, signing app package files with Azure Key Vault or PFX certificates, and using Microsoft Entra authentication for on-premises and container servers from VS Code.

## Key points

- The AL Profiler records in instrumentation or sampling mode, set in launch.json, and shows call stacks, timings and SQL calls in VS Code, with CodeLens timings.
- Attach and debug next uses breakOnNext to attach to web client, web service, background or agent sessions, and can target a sessionId or userId.
- Conditional breakpoints pause only when a condition is true, with comparison and logical operators (version 26).
- Snapshot debugging records execution on the server using snappoints and replays it offline in VS Code. An AI agent can do this through the MCP server.
- Install and upgrade codeunits can be debugged with attach debugging and by publishing without building.
- Compilation scope is set with ExtensionAllowedTargetLevel on the server and the target property in the manifest (OnPrem or Cloud). It controls which APIs and .NET types are available.
- App packages are signed with Azure Key Vault or a PFX file, using managed identity or service principal authentication. Self-signed certificates are for testing only, and Marketplace submission has certificate requirements.
- RAD publishing uses delta compilation, a .rad file and rad.json to shorten build and publish times for large projects.

## Learn pages

- [Analyze AL Performance with the AL Profiler](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-profiler-overview): Use instrumentation or sampling with the AL Profiler to analyze AL execution, SQL activity, call stacks, and performance hot spots.
- [Attach and Debug Next in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-attach-debug-next): Attach the AL debugger to an existing or next session in Business Central. Configure web client, web service, background, and agent session debugging.
- [Compilation scope overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-compilation-scope-overview): This article explains the configuration and compilation scope for publishing the extension.
- [Debug AL Code in Visual Studio Code](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debugging): Debug AL code in Visual Studio Code by using breakpoints, attach sessions, record-write breaks, SQL statistics, and debugger settings.
- [Debug Upgrade and Install Code in AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debug-upgrade-install-code): Debug AL install and upgrade codeunits by attaching to Business Central before you publish an extension from Visual Studio Code.
- [Set Conditional Breakpoints in AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debugging-conditional-breakpoints): Set conditional breakpoints in Visual Studio Code to pause AL code only when variables, fields, or supported expressions meet a condition.
- [Sign an App Package File for Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-sign-extension): Sign Business Central AL app packages with Azure Key Vault or a PFX certificate, review signing prerequisites, and check package signatures.
- [Snapshot debugging](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-snapshot-debugging): Overview of how snapshot debugging allows recording running AL code for Business Central.
  - In the observatory: [Codeunit 80 "Sales-Post"](../../../../objects/codeunit/80.md)
- [Troubleshoot in Visual Studio Code directly from the web client](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-troubleshoot-vscode-webclient): Opening Visual Studio Code directly from the Business Central web client to perform troubleshooting.
  - In the observatory: [Page 2500 "Extension Management"](../../../../objects/page/2500.md), [Page 9631 "Page Inspection"](../../../../objects/page/9631.md)
- [Troubleshooting MCP Server for AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debug-mcp-server): Learn how to use the Troubleshooting MCP Server to analyze runtime state during debugging sessions with AI-powered insights in AL.
- [Use Microsoft Entra authentication for Business Central on-premises installations](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-aad-auth-onprem): Using Microsoft Entra ID as authentication on on-premises installations and containers for Business Central for debugging and other purposes
- [Work with Rapid Application Development](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-rad-publishing): Describes what Rapid Application Development is and how you publish using RAD.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10212 Add SetReferenceType method to SignedXml and SignedXmlImpl (#10139)](../../../../changes/bcapps/10212.md) (code change): "SetReferenceType method is added to the SignedXml codeunit"
- [#12320 Fix 409 conflict in APIV2 Company Info E2E description test](../../../../changes/bcapps/12320.md) (code change): "Fixed 409 conflict errors in APIV2 Company Info E2E tests"
- [AL Go for GitHub January Office Hour](../../../../videos/QT3RKx9rGJA.md) (video): "AL Go for GitHub January Office Hour. Topics: al-go; conditional settings; build modes"
- [What's New: Developer Tools (2024 release wave 1)](../../../../videos/tzeO0mc8RJo.md) (video): "Object extensions; al language; al tool; pipelines; co-pilot"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
