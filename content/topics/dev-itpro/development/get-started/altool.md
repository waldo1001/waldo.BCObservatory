---
id: topic/dev-itpro/development/get-started/altool
type: topic
title: ALTool
summary: ALTool is the command-line tool for compiling, packaging, and testing AL extensions for Business Central. This section answers questions about the AL Development Tools package, what ALTool can do, and how to use it in CI/CD pipelines.
tier: official
language: en
system: development
review:
  state: reviewed
  by: opus
  at: "2026-10-24T00:57:09.736Z"
  flags: []
generated:
  at: "2027-01-02T00:33:12.258Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: c762b952aa1fc7a656745af0c228091478b5515ec91e825184cea1517ee3e6d4
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-tool-package
    title: AL Development Tools package
    date: "2026-01-15"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-tool
    title: ALTool Command-Line Reference for AL Development
    date: "2026-09-25"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-tool-package
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-tool
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/get-started
  localizations: []
  videos:
    - video/4mD9R50V134
    - video/weDf53bJOL4
  posts:
    - post/demiliani-com/13882
    - post/gerardorenteria-blog/1940
    - post/sshadows-dk/https-sshadows-dk-blog-bc-toolbox-vs-microsoft-mcp--e9364890ee
    - post/sshadows-dk/https-sshadows-dk-blog-one-parser-six-tools--f379bfadfe
    - post/sshadows-dk/https-sshadows-dk-blog-other-peoples-code-in-my-repos--fefcc34300
    - post/sshadows-dk/https-sshadows-dk-blog-tree-sitter-al-v2-rewrite--18455b4f15
    - post/stefanmaron-com/https-stefanmaron-com-posts-bcdb-read-business-central-backups-without-sql-server--d242a45ab1
    - post/stefanmaron-com/https-stefanmaron-com-posts-fixing-al-debugger-linux-wayland--13617af244
    - post/yzhums-com/76037
  guidelines: []
  changes:
    - change/al-go/2304
    - change/al-go/2334
    - change/al-go/2367
    - change/al-go/2376
    - change/al-go/2382
    - change/al-go/2451
    - change/al-go/2460
learn_toc_path:
  - Development
  - Get started
  - ALTool
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/get-started
children: []
coverage:
  learn: 2
  code: 0
  video: 2
  blog: 9
  guideline: 0
bc_forms: []
member_hash: 280951ab58ff0d16566c5b5922b1480da263f6efcf002cab84ac99778cd40934
narrative: generated
---

# ALTool

> ALTool is the command-line tool for compiling, packaging, and testing AL extensions for Business Central. This section answers questions about the AL Development Tools package, what ALTool can do, and how to use it in CI/CD pipelines.

Path: [Development](../../development.md) > [Get started](../get-started.md) > ALTool · tier official · system development · narrative reviewed (checked by Opus)

## Overview

ALTool is a cross-platform command-line utility for working with AL extensions outside the editor. It is delivered through the AL Development Tools package, which is also available as a NuGet package and supports build automation and CI/CD scenarios.

The section has two pages. The package page explains what is delivered: utilities for compiling, packaging, and managing AL extensions, including manifest retrieval. The command-line reference describes the ALTool commands in more detail, covering compilation, packaging, workspace commands, test execution, static call graph analysis, and AI agent integration through MCP servers.

Start with the package page to see how to get the tools, then use the command-line reference to find the command you need. The reference lists 2026 release wave 2.

## Key points

- ALTool compiles, packages, and tests AL extensions from the command line.
- It ships in the AL Development Tools package, which is cross-platform and available as a NuGet package.
- It supports CI/CD integration for automated builds.
- The package can retrieve app manifests.
- Workspace commands help manage AL workspaces.
- Test execution is available through ALTool.
- Static call graph analysis is supported.
- AI agent integration is available via MCP servers.

## Learn pages

- [AL Development Tools package](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-tool-package): Streamline AL extension development with the AL Development Tools package. Access powerful command-line utilities for compiling, packaging, and automating workflows.
- [ALTool Command-Line Reference for AL Development](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-tool): Simplify AL extension development with ALTool. Validate code, package extensions, and integrate into CI/CD pipelines for seamless deployment.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#2304 Support framework-dependent (flat) AL Language extension layout](../../../../changes/al-go/2304.md) (code change): "AL-Go now supports framework-dependent AL Language extensions with flat internal layout"
- [#2334 Handle app names with underscores correctly for reference documentation](../../../../changes/al-go/2334.md) (code change): "AL-Go now handles underscores in app names consistently with AlDoc"
- [#2367 Enhance NuGet feed selection to support pre-release packages](../../../../changes/al-go/2367.md) (code change): "AL-Go now supports pre-release NuGet packages by adding an `-allowPrerelease` suffix"
- [#2376 fix: modified files with umlauts](../../../../changes/al-go/2376.md) (code change): "Incremental build detection now finds project and app paths that contain umlauts"
- [#2382 Fix dependency artifact pattern for branch names with glob-special characters](../../../../changes/al-go/2382.md) (code change): "dependency artifact downloads failed silently when branch names contained special characters"
- [#2451 Add missing settings to JSON schema](../../../../changes/al-go/2451.md) (code change): "AL-Go settings JSON schema now defines settings that were documented"
- [#2460 Fix non-ASCII characters in generated release notes](../../../../changes/al-go/2460.md) (code change): "Release notes generation now preserves non-ASCII characters like umlauts"
- [Dynamics 365 Business Central: using AL MCP Server from GitHub Copilot CLI.](../../../../posts/demiliani-com/13882.md) (community post): "Install via dotnet tool install global microsoft.dynamics.businesscentral.development.tools"
- [BcContainerHelper – versions](../../../../posts/gerardorenteria-blog/1940.md) (community post): "BcContainerHelper is a PowerShell module for managing Business Central containers"
- [Microsoft Ships an AL MCP Server. So Why Did I Build My Own?](../../../../posts/sshadows-dk/https-sshadows-dk-blog-bc-toolbox-vs-microsoft-mcp--e9364890ee.md) (community post): "Microsoft's AL MCP Server covers the writing half build, compile, publish, symbols"
- [One Parser, Six Tools](../../../../posts/sshadows-dk/https-sshadows-dk-blog-one-parser-six-tools--f379bfadfe.md) (community post): "tree-sitter-al parses AL with zero errors on all tested production files"
- [Other People's Code in My Repos, and Mine in Theirs](../../../../posts/sshadows-dk/https-sshadows-dk-blog-other-peoples-code-in-my-repos--fefcc34300.md) (community post): "standardization of AL file support across developer tools"
- [I Rewrote My Tree-Sitter Grammar From Scratch. It Got 10x Smaller.](../../../../posts/sshadows-dk/https-sshadows-dk-blog-tree-sitter-al-v2-rewrite--18455b4f15.md) (community post): "tree-sitter-al grammar reduced parser.c from 106 MB to 10.6 MB"
- [Introducing bcdb: Read a Business Central Backup Without SQL Server](../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-bcdb-read-business-central-backups-without-sql-server--d242a45ab1.md) (community post): "Ships as a .NET global tool, a NuGet library"
- [Fixing AL Language Extension Debugger on Linux with Wayland/Hyprland](../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-fixing-al-debugger-linux-wayland--13617af244.md) (community post): "run the AL extension in an Ubuntu Dev Container while the VS Code UI stays on the host"
- [Business Central 2026 release wave 2 (BC29): Restrict global symbol downloads to a specific minor version](../../../../posts/yzhums-com/76037.md) (community post): "Global Sources Enforce Minor Version setting that lets developers restrict global symbol downloads"
- [What's New: Smarter Pipelines (2025 release wave 2)](../../../../videos/4mD9R50V134.md) (video): "AL command line tool via dotnet tools"
- [What's New in AL: Go for GitHub (2024 release wave 2)](../../../../videos/weDf53bJOL4.md) (video): "GitHub actions referenced by commit SHA; Pre-commit for file consistency; Federated credentials"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
