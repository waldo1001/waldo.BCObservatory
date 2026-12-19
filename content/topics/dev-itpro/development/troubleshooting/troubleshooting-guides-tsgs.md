---
id: topic/dev-itpro/development/troubleshooting/troubleshooting-guides-tsgs
type: topic
title: Troubleshooting guides (TSGs)
summary: Troubleshooting guides (TSGs) for Business Central development and administration. They cover server startup stuck in StartPending, cloud migration problems, report errors and slow reports, and web service failures (OData, API, SOAP) with HTTP and OData error codes.
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-19T01:06:39.737Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 049a238111fe8052af1bc3470414b2c0eee0e966e77b537752e96a2e9e4d9bdd
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-slow-server-startup
    title: Business Central Server Startup Stuck in StartPending
    date: "2026-12-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-troubleshooting
    title: Troubleshooting Cloud Migration
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports-troubleshooting
    title: Troubleshooting reports
    date: "2025-01-28"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/webservices/dynamics-error-codes
    title: Troubleshooting REST API/OData calls
    date: "2024-02-06"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/webservices/web-service-troubleshooting
    title: Troubleshooting web service errors (OData, API, and SOAP)
    date: "2024-01-10"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-slow-server-startup
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-troubleshooting
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports-troubleshooting
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/troubleshooting
    - topic/dev-itpro/development/troubleshooting/troubleshooting-guides-tsgs/troubleshoot-web-services
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Development
  - Troubleshooting
  - Troubleshooting guides (TSGs)
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/troubleshooting
children:
  - topic/dev-itpro/development/troubleshooting/troubleshooting-guides-tsgs/troubleshoot-web-services
coverage:
  learn: 5
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: ff6fafdce7abf709ce67f25d103c009719b2f9cbac4c6a43f4ca837792ca7502
narrative: generated
---

# Troubleshooting guides (TSGs)

> Troubleshooting guides (TSGs) for Business Central development and administration. They cover server startup stuck in StartPending, cloud migration problems, report errors and slow reports, and web service failures (OData, API, SOAP) with HTTP and OData error codes.

Path: [Development](../../development.md) > [Troubleshooting](../troubleshooting.md) > Troubleshooting guides (TSGs) · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section collects step-by-step troubleshooting guides for common Business Central problems. Each guide starts from a symptom and lists what to check, in which order, and which tools or telemetry help find the cause.

Three guides sit directly in the section. One covers a Business Central Server that stays in StartPending. One covers cloud migration to Business Central online. One covers report errors and slow report performance. A subtopic, Troubleshoot web services, covers failed OData, API and SOAP calls.

Start with the guide that matches your symptom. For server startup, check configuration and SQL connectivity before looking at antivirus. For migration, verify SQL Server compatibility, permissions and change tracking first. For reports and web services, begin with telemetry.

## Key points

- Server stuck in StartPending: check server configuration and SQL connectivity first, using Get-NAVServerInstance, Get-NAVServerConfiguration and Get-NAVAppInfo.
- Antivirus scanning of assembly-cache folders can delay startup. Use the Microsoft Defender Antivirus performance analyzer and temporary diagnostic tests to confirm.
- Cloud migration guide (version 25.0) covers SQL Server compatibility level, change tracking, migration user permissions and integration runtime setup and diagnostics.
- Migration data checks include company name validation and monitoring the Tenant Media table.
- Report troubleshooting covers report telemetry, report limits, RDL and Excel/Word layouts, performance and debugging.
- Web services guides cover failed calls, HTTP status codes, OData error codes and how AL runtime exceptions map to OData errors.
- Web services guides also point to the telemetry and debugging tools that help find the cause.

## Subtopics

- [Troubleshoot web services](troubleshooting-guides-tsgs/troubleshoot-web-services.md) (2 pages)

## More Learn pages

- [Business Central Server Startup Stuck in StartPending](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-slow-server-startup): Troubleshoot Business Central Server stuck in StartPending on-premises. Check SQL settings and safely investigate antivirus-related startup delays.
  - Status: Generally available for Business Central on-premises.
  - Server stays in StartPending state when it cannot initialize properly, preventing user sign-in and generating connection refusal errors.
  - Step: Check DatabaseServer, DatabaseInstance, and DatabaseName settings to confirm they point to the correct SQL Server before investigating antivirus.
  - Antivirus software can slow startup while generating assemblies, especially after installation or updates, but StartPending alone does not confirm this cause.
  - Step: Test antivirus impact only on approved, isolated, nonproduction machines with security administrator approval, one setting change at a time.
  - Startup delays of 15 to 20 minutes indicate investigation is needed, but this is a troubleshooting clue, not an official timeout or expected duration.
- [Troubleshooting Cloud Migration](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/migration-troubleshooting): Learn how to troubleshoot problems that you might experience with the cloud migration to Business Central online from on-premises.
  - Prerequisite: SQL Server compatibility level on the on-premises database must be 130 or higher
  - Prerequisite: Change tracking must be enabled on the on-premises database, or migration will fail
  - Prerequisite: Users managing cloud migration require a Business Central license and the SUPER permission set
  - Prerequisite: On-premises deployment must run Business Central version 25.0 or later; version 24 or earlier cannot migrate directly
  - Simply uninstalling cloud migration apps does not properly disable migration and can cause permission errors
  - Limit: Records in Tenant Media table cannot be migrated if their size exceeds the maximum size in data handling limits
  - If table extension records are missing after successful migration, run the Repair Companion Table Records action
  - In the observatory: [Page 40063 "Cloud Migration Management"](../../../../objects/page/40063.md)
- [Troubleshooting reports](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports-troubleshooting): Learn about how to troubleshoot Business Central reports

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
