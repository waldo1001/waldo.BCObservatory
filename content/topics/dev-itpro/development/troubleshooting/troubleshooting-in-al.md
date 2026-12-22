---
id: topic/dev-itpro/development/troubleshooting/troubleshooting-in-al
type: topic
title: Troubleshooting in AL
summary: "Troubleshooting in AL covers tools and guidance for finding and fixing problems in Business Central extensions: the AL Profiler, VS Code debugging, snapshot debugging, Page Inspection, performance tuning for AL developers, and printing errors. It answers questions on diagnosing slow code, debugging errors, and inspecting pages."
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-22T00:52:55.120Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: b2cf50c5525c6d2407ce6a56f849448a359bc5c523dcd846e68cd6986f9260f0
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-profiler-overview
    title: Analyze AL Performance with the AL Profiler
    date: "2026-10-07"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-inspecting-pages
    title: Inspecting pages
    date: "2026-09-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/performance/performance-developer
    title: Performance Articles for AL Developers
    date: "2026-09-18"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports-troubleshoot-printing
    title: Troubleshooting Printing
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-profiler-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debugging
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-inspecting-pages
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/performance/performance-developer
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-snapshot-debugging
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports-troubleshoot-printing
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/troubleshooting
  localizations: []
  videos: []
  posts:
    - post/demiliani-com/12644
    - post/nataliekarolak-com/3628
    - post/waldo-be/318335
    - post/yzhums-com/64942
    - post/yzhums-com/68854
    - post/yzhums-com/70329
  guidelines: []
learn_toc_path:
  - Development
  - Troubleshooting
  - Troubleshooting in AL
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/troubleshooting
children: []
coverage:
  learn: 6
  code: 0
  video: 0
  blog: 6
  guideline: 0
bc_forms: []
member_hash: 9da1fe15b2f204fe13ee3995e8174dab30aa920160aa61853ce3b3395b01e924
narrative: generated
---

# Troubleshooting in AL

> Troubleshooting in AL covers tools and guidance for finding and fixing problems in Business Central extensions: the AL Profiler, VS Code debugging, snapshot debugging, Page Inspection, performance tuning for AL developers, and printing errors. It answers questions on diagnosing slow code, debugging errors, and inspecting pages.

Path: [Development](../../development.md) > [Troubleshooting](../troubleshooting.md) > Troubleshooting in AL · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section collects the tools an AL developer uses when something is slow, wrong, or not printing. Debugging in Visual Studio Code is the base skill. It covers breakpoints, conditional breakpoints, breaking on errors or record changes, and attaching to a session. Snapshot debugging builds on it by recording execution on the server and replaying it offline.

For performance, the AL Profiler records where time is spent, using instrumentation or sampling, and shows call stacks, timings and SQL activity. The performance articles give design guidance on pages, web services, AL patterns, data access and testing. Page Inspection is a web client pane that shows page structure, source table fields, extensions and filters without reading code. A separate page covers printing problems.

Start with debugging in VS Code for functional errors. Use the AL Profiler and the performance articles for slow code. Use Page Inspection to understand what a page is built from.

## Key points

- The AL Profiler offers instrumentation and sampling modes, set up in launch.json and viewed in VS Code. It has top-down and bottom-up call stack views, SQL call tracking, a Performance Profiler page and CodeLens inline timings.
- VS Code debugging supports breakpoints, conditional breakpoints, break on errors, break on record changes, and attach and debug next.
- Snapshot debugging records AL execution on a server and lets you debug the recording offline in VS Code using snappoints.
- Snapshot debugging can also be driven by an AI agent through the MCP server interface.
- Page Inspection in the web client shows page structure, source table and fields, extensions and filters.
- The performance articles cover page background tasks, partial records, set-based methods, columnstore indexes, SIFT indexes and Read Scale-Out.
- Troubleshooting Printing explains how to check printer payloads and read the Windows Event Log. It also explains how to test printer setups with the Printers system table.

## Learn pages

- [Analyze AL Performance with the AL Profiler](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-profiler-overview): Use instrumentation or sampling with the AL Profiler to analyze AL execution, SQL activity, call stacks, and performance hot spots.
- [Debug AL Code in Visual Studio Code](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-debugging): Debug AL code in Visual Studio Code by using breakpoints, attach sessions, record-write breaks, SQL statistics, and debugger settings.
- [Inspecting pages](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-inspecting-pages): Learn about the structure of a page and its' underlying data.
- [Performance Articles for AL Developers](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/performance/performance-developer): Learn how to write efficient AL code, pages, reports, and web services, and use tools like the AL Profiler to improve performance in Business Central.
  - In the observatory: [Page 2610 "Feature Management"](../../../../objects/page/2610.md), [Page 9511 "Database Locks"](../../../../objects/page/9511.md)
- [Snapshot debugging](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-snapshot-debugging): Overview of how snapshot debugging allows recording running AL code for Business Central.
  - In the observatory: [Codeunit 80 "Sales-Post"](../../../../objects/codeunit/80.md)
- [Troubleshooting Printing](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports-troubleshoot-printing): Dynamics 365 Business Central supports different types of events including BusinessEvent, IntegrationEvent, Global, and trigger events.
  - In the observatory: [Page 64 "Printer Selections"](../../../../objects/page/64.md)

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Dynamics 365 Business Central: debugging agent sessions.](../../../../posts/demiliani-com/12644.md) (community post): "Developers can attach to agent sessions running on cloud sandboxes or on-premise servers"
- [Help, I don’t get any AL warnings in the Output tab!](../../../../posts/nataliekarolak-com/3628.md) (community post): "AL warnings may appear missing from the Output tab in VS Code"
- [Troubleshooting Series – Ep4 – Event Recorder](../../../../posts/waldo-be/318335.md) (community post): "Event Recorder captures events in order of execution with event type"
- [Dynamics 365 Business Central: How to set a condition on a breakpoint in debugging (Conditional breakpoints)](../../../../posts/yzhums-com/64942.md) (community post): "Conditional breakpoints allow developers to pause code execution only when specified"
- [Dynamics 365 Business Central Blog Series: Debugging in AL](../../../../posts/yzhums-com/68854.md) (community post): "Debugger enhancements include IntelliSense for variables, SQL lock visibility"
- [Dynamics 365 Business Central: View the last known error](../../../../posts/yzhums-com/70329.md) (community post): "Access the last error via the Help & Support page from the question mark icon"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
