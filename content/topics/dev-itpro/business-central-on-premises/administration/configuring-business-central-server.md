---
id: topic/dev-itpro/business-central-on-premises/administration/configuring-business-central-server
type: topic
title: Configuring Business Central server
summary: Configuring Business Central Server covers how to change settings on an on-premises server instance and a reference of every instance setting. It answers questions about how to apply configuration changes (Setup, PowerShell, config file) and what individual settings such as authentication, security, web services, timeouts, caching and telemetry do.
tier: official
language: en
system: administration
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-10T01:08:29.588Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 89c2810dc51ae1029463f325548f23015f66b3692b3e83ee3966fe6c7d53bcab
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/server-instance-settings
    title: Business Central Server instance settings
    date: "2026-09-18"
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
  learn: 2
  code: 0
  video: 1
  blog: 2
  guideline: 0
bc_forms: []
member_hash: 562d262036f23f1c41c9fd17b1595b2f0acb2021cbd277e2e407bf0a38887b1e
narrative: generated
---

# Configuring Business Central server

> Configuring Business Central Server covers how to change settings on an on-premises server instance and a reference of every instance setting. It answers questions about how to apply configuration changes (Setup, PowerShell, config file) and what individual settings such as authentication, security, web services, timeouts, caching and telemetry do.

Path: [Business Central on-premises](../../business-central-on-premises.md) > [Administration](../administration.md) > Configuring Business Central server · tier official · system administration · narrative **unreviewed** (model text not yet checked)

## Overview

This section is for administrators of on-premises Business Central. It has two pages: one explains how to change server configuration, and the other is a reference of the settings you can change.

Start with "Configure Business Central Server". It describes the three ways to set parameters after installation: the Setup tool, PowerShell cmdlets such as Set-NAVServerConfiguration, and direct edits to the CustomSettings.config file. It also explains when a server instance must be restarted and which settings update dynamically.

Then use "Business Central Server instance settings" to look up a specific setting. The reference is organized by administrative task, including sign-in, security, file access, web service endpoints, extension deployment, debugging, background sessions, database connectivity, reporting, and upgrade preparation. It notes the versions in which settings apply.

## Key points

- Server instances can be configured after installation through Setup, PowerShell cmdlets, or by editing configuration files.
- Set-NAVServerConfiguration and the CustomSettings.config file are the main tools for changing parameters.
- Some settings are dynamically updatable, while others need a server instance restart.
- The settings reference is grouped by task: sign-in, security, file access, web service endpoints, extension deployment and debugging.
- It also covers operations settings: scheduled tasks, background sessions, NAS automation, event delivery, server capacity, timeouts, caching and deadlock monitoring.
- Further settings cover telemetry, AL tracing, report execution and rendering, printing, data exports and upgrade preparation.
- Specific features include client authentication, multitenant deployment, SSL/TLS, file upload restrictions, malware scanning and OData services.
- The settings reference mentions versions from 20 through 27, so check the version listed for a given setting.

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
- [How to Install Business Central 29 On-Premises \| Full Setup](../../../../videos/KA1vHd1hITY.md) (video): "on-premises installation; setup wizard; component selection; service configuration"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
