---
id: topic/dev-itpro/business-central-on-premises/administration/configuring-business-central-server
type: topic
title: Configuring Business Central server
summary: Configuring Business Central Server (on-premises) covers how to change server instance settings, a reference of all instance settings by task, and troubleshooting a server stuck in StartPending. It answers questions about where and how to set parameters, what each setting does, and why startup is slow.
tier: official
language: en
system: administration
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
  input_hash: 62adc96c2b157ce5e9aa89910215cbe065bb2741858f9c81a99ca6415026c034
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/server-instance-settings
    title: Business Central Server instance settings
    date: "2026-09-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-slow-server-startup
    title: Business Central Server Startup Stuck in StartPending
    date: "2026-12-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configure-server-instance
    title: Configure Business Central Server
    date: "2026-08-04"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/server-instance-settings
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-slow-server-startup
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configure-server-instance
  objects: []
  features: []
  topics:
    - topic/dev-itpro/business-central-on-premises/administration
  localizations: []
  videos:
    - video/KA1vHd1hITY
  posts:
    - post/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-8858724149942666914--7e2682363b
    - post/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-4709432878034654173--026fc9bd1f
  guidelines: []
learn_toc_path:
  - Business Central on-premises
  - Administration
  - Configuring Business Central server
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/business-central-on-premises/administration
children: []
coverage:
  learn: 3
  code: 0
  video: 1
  blog: 2
  guideline: 0
bc_forms: []
member_hash: d9c42c7571a4e3f231f492ad1012624741ce20710049028a6e144230c4309e13
narrative: generated
---

# Configuring Business Central server

> Configuring Business Central Server (on-premises) covers how to change server instance settings, a reference of all instance settings by task, and troubleshooting a server stuck in StartPending. It answers questions about where and how to set parameters, what each setting does, and why startup is slow.

Path: [Business Central on-premises](../../business-central-on-premises.md) > [Administration](../administration.md) > Configuring Business Central server · tier official · system administration · narrative **unreviewed** (model text not yet checked)

## Overview

This section is about configuring Business Central Server instances for on-premises deployments. It has no subtopics, only three pages that fit together as how-to, reference, and troubleshooting.

Start with "Configure Business Central Server". It explains how to change settings after installation: through Setup, with PowerShell cmdlets such as Set-NAVServerConfiguration, or by editing the CustomSettings.config file. It also covers restarting the instance and which settings can be updated dynamically.

Then use "Business Central Server instance settings" to look up a specific setting. It is organized by administrative task, from sign-in and security to background sessions, timeouts, telemetry and upgrade preparation. If the server hangs in StartPending, the troubleshooting page walks through checking configuration and SQL connectivity, then antivirus scanning of assembly-cache folders.

## Key points

- Settings can be changed in three ways: Setup, PowerShell cmdlets (Set-NAVServerConfiguration), or editing CustomSettings.config.
- Some settings are dynamically updatable. Others need a server instance restart.
- The configuration guide mentions 2022 release wave 2 (version 21) and later.
- The instance settings reference is grouped by task: sign-in, security, file access, web service endpoints, extension deployment and debugging.
- It also covers scheduled tasks, background sessions, NAS automation, server capacity, database connectivity, timeouts, caching, telemetry, AL tracing, deadlock monitoring, reports and printing.
- Highlighted features include client authentication, multitenant deployment, SSL/TLS, file upload restrictions, malware scanning and OData services.
- For a server stuck in StartPending, check Get-NAVServerInstance, Get-NAVServerConfiguration and SQL connectivity first.
- If the cause is still unclear, check antivirus scanning of assembly-cache folders. The page suggests the Microsoft Defender Antivirus performance analyzer and temporary diagnostic tests.

## Learn pages

- [Business Central Server instance settings](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/server-instance-settings): Configure Business Central Server instance settings for security, extensions, APIs, and performance. Find keys fast and apply changes with PowerShell.
  - Settings control client build restrictions, database connections, language and regional defaults, session management, authentication, certificates, encryption, file access, and web service endpoints.
  - ClientBuildRestriction can warn users, block connections, or allow connections when client and server build versions differ.
  - Multitenant setting must be enabled before tenant databases can be mounted on the server instance.
  - SessionEventTable stores session records for 90 days by default before automatic deletion.
  - Prerequisite: To change settings, use Set-NAVServerConfiguration cmdlet or edit the server instance's CustomSettings.config file.
  - ClientServicesCredentialType options are Windows, Username, NavUserPassword, AccessControlService, and None for authentication mechanisms.
  - Many settings like DefaultLanguage, DatabaseName, and SecurityProtocol cannot be updated dynamically and require server restart.
  - Limit: Some file types are prohibited by default via ClientServicesProhibitedFileTypes including exe, bat, cmd, and other executable formats.
- [Business Central Server Startup Stuck in StartPending](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-slow-server-startup): Troubleshoot Business Central Server stuck in StartPending on-premises. Check SQL settings and safely investigate antivirus-related startup delays.
  - Status: Generally available for Business Central on-premises.
  - Server stays in StartPending state when it cannot initialize properly, preventing user sign-in and generating connection refusal errors.
  - Step: Check DatabaseServer, DatabaseInstance, and DatabaseName settings to confirm they point to the correct SQL Server before investigating antivirus.
  - Antivirus software can slow startup while generating assemblies, especially after installation or updates, but StartPending alone does not confirm this cause.
  - Step: Test antivirus impact only on approved, isolated, nonproduction machines with security administrator approval, one setting change at a time.
  - Startup delays of 15 to 20 minutes indicate investigation is needed, but this is a troubleshooting clue, not an official timeout or expected duration.
- [Configure Business Central Server](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configure-server-instance): Configure and modify settings in the Setup or Installed Business Central Server using PowerShell Cmdlets.
  - Status: Available from Business Central 2022 release wave 2 (version 21) and later
  - Configuration is stored in CustomSettings.config file located at the service directory
  - Step: Use Set-NAVServerConfiguration cmdlet to change settings with ServerInstance, KeyName, and KeyValue parameters
  - Step: Restart the server instance using Services console or Restart-NAVServerInstance cmdlet for changes to take effect
  - Dynamically updatable settings can use ApplyTo parameter with options: ConfigFile, Memory, or All
  - Changes applied to Memory take effect immediately without restart but revert on server restart
  - Limit: Direct editing of CustomSettings.config is not recommended due to risk of typing errors

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Business Central is transitioning to .NET 10](../../../../posts/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-8858724149942666914--7e2682363b.md) (community post): "Business Central is transitioning from .NET 8 to .NET 10 across online and on-premises deployments"
- [How to Install Microsoft Dynamics 365 Business Central 29 On-Premises](../../../../posts/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-4709432878034654173--026fc9bd1f.md) (community post): "configuring SQL Server and server instance, setting service ports"
- [How to Install Business Central 29 On-Premises \| Full Setup](../../../../videos/KA1vHd1hITY.md) (video): "on-premises installation; setup wizard; service tier; web server"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
