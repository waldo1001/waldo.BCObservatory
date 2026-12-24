---
id: topic/dev-itpro/business-central-on-premises/administration
type: topic
title: Administration
summary: "Administration of Business Central on-premises: the Administration Shell and Administration Center tool, server, web server and database configuration, authentication, encryption, session timeout, monitoring, and setup of Entra ID, Key Vault, Excel and Outlook add-ins. It answers how-to and where-to-configure questions for on-premises admins."
tier: official
language: en
system: administration
review:
  state: reviewed
  by: opus
  at: "2026-12-24T01:04:47.222Z"
  flags: []
generated:
  at: "2026-12-24T01:04:48.187Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: ea157768be81f2210913f45f9b7c255a23f510a1bbac5db39c6bf74e785e971b
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/authenticating-users-with-azure-ad-overview
    title: Authenticating Business Central Users with Microsoft Entra ID
    date: "2024-04-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/users-credential-types
    title: Authentication and credential types
    date: "2024-09-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-shell
    title: Business Central Administration Shell
    date: "2026-09-01"
    commit: null
    t: null
    quote: null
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configure-sql-server-authentication
    title: Configure Business Central Database Authentication
    date: "2022-11-21"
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
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/authenticating-users-with-azure-ad-openid-connect
    title: Configure Microsoft Entra authentication with OpenID Connect
    date: "2025-01-21"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/understanding-session-timeouts
    title: Configure Session Timeout
    date: "2025-12-15"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/database-read-scale-out-configuration
    title: Configuring a Database for Read Scale-Out
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configure-web-server
    title: Configuring Business Central Web Server instances
    date: "2024-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-encrypting-data
    title: Encrypting Data in Dynamics 365 for Business Central
    date: "2025-01-10"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/installation-considerations-for-microsoft-sql-server
    title: Installation considerations for Microsoft SQL Server and Business Central
    date: "2025-03-12"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/manage-indexes
    title: Manage database index usage
    date: "2026-08-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-tool
    title: Microsoft Dynamics 365 Business Central Administration Center Tool
    date: "2024-04-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/performance-counters
    title: Microsoft Dynamics 365 Business Central Performance Counters
    date: "2024-04-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/server-events
    title: Microsoft Dynamics 365 Business Central Server Events
    date: "2024-10-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/server-trace-events
    title: Microsoft Dynamics 365 Business Central Server Trace Events
    date: "2024-10-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/monitor-server-events-windows-event-log
    title: Monitoring Business Central Server Events in Event Viewer
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/monitor-server-events-with-powershell
    title: Monitoring Business Central Server Events with PowerShell
    date: "2024-10-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/monitor-long-running-sql-queries-event-log
    title: Monitoring Long-Running SQL Queries in the Event Log
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/monitor-server-events
    title: Monitoring Microsoft Dynamics 365 Business Central Server Events
    date: "2024-04-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/optimize-sql-server-performance
    title: Optimizing SQL Server Performance with Business Central
    date: "2024-04-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/prepare-dynamics-365-for-sales-for-integration
    title: Preparing for Dynamics 365 for Sales for Integration
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/register-app-azure
    title: Register Business Central On-Premises in Microsoft Entra ID
    date: "2025-06-20"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/configure-multiple-web-server-instances
    title: Set Up Multiple Business Central Web Server Instances using PowerShell
    date: "2024-10-28"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/Setting-up-Office-Add-Ins-Outlook-Inbox
    title: Set up the add-ins for Outlook in Business Central on-premises
    date: "2026-03-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/optimize-sql-set-compatibility-level
    title: Setting SQL Compatibility Level to Optimize Database Performance
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/setup-app-key-vault-onprem
    title: Setting up App Key Vaults for Business Central on-premises
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuring-excel-addin
    title: Setting up the Excel Add-In for Editing Data
    date: "2024-09-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-query-performance-using-query-store
    title: "Troubleshooting: Using Query Store to Monitor Query Performance"
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/disable-limit-telemetry-events
    title: Turn Off or Limit Telemetry Trace Events
    date: "2024-10-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/monitor-use-logman-collect-event-trace-data
    title: Use Logman to Collect Event Trace Data
    date: "2024-10-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/monitor-use-performance-monitor-collect-event-trace-data
    title: Use Performance Monitor to Collect Event Trace Data
    date: "2024-10-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/monitor-use-perfview-collect-event-trace-data
    title: Use PerfView to Collect Event Trace Data
    date: "2024-10-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/authenticating-users-with-azure-active-directory
    title: User Authentication with Microsoft Entra ID for Single Sign-on
    date: "2024-04-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/authenticating-users-with-navuserpassword
    title: User Authentication with NavUserPassword
    date: "2024-06-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/troubleshoot-long-running-queries-using-event-log
    title: Using Event Log to Monitor Long-Running SQL Queries
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/using-sql-partitioning-and-compression
    title: Using Table Partitioning and Data Compression
    date: "2023-06-14"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-shell
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configure-sql-server-authentication
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/understanding-session-timeouts
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-encrypting-data
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-tool
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/prepare-dynamics-365-for-sales-for-integration
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/register-app-azure
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/Setting-up-Office-Add-Ins-Outlook-Inbox
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/setup-app-key-vault-onprem
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuring-excel-addin
  objects:
    - object/page/8700
    - object/page/8705
    - object/page/9521
  features: []
  topics:
    - topic/dev-itpro/business-central-on-premises
    - topic/dev-itpro/business-central-on-premises/administration/configuring-user-authentication
    - topic/dev-itpro/business-central-on-premises/administration/configuring-business-central-server
    - topic/dev-itpro/business-central-on-premises/administration/configuring-business-central-web-server
    - topic/dev-itpro/business-central-on-premises/administration/configuring-business-central-database
    - topic/dev-itpro/business-central-on-premises/administration/monitoring-business-central-server
    - topic/dev-itpro/business-central-on-premises/administration/analyzing-database-performance
  localizations: []
  videos: []
  posts:
    - post/demiliani-com/17821
  guidelines: []
learn_toc_path:
  - Business Central on-premises
  - Administration
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/business-central-on-premises
children:
  - topic/dev-itpro/business-central-on-premises/administration/configuring-user-authentication
  - topic/dev-itpro/business-central-on-premises/administration/configuring-business-central-server
  - topic/dev-itpro/business-central-on-premises/administration/configuring-business-central-web-server
  - topic/dev-itpro/business-central-on-premises/administration/configuring-business-central-database
  - topic/dev-itpro/business-central-on-premises/administration/monitoring-business-central-server
  - topic/dev-itpro/business-central-on-premises/administration/analyzing-database-performance
coverage:
  learn: 39
  code: 3
  video: 0
  blog: 1
  guideline: 0
bc_forms:
  - 8700
  - 8705
  - 9521
member_hash: 71bbb384a1249ad11a6080512af4caa15c4112d260024fd2568f538e2b7bb03e
narrative: generated
---

# Administration

> Administration of Business Central on-premises: the Administration Shell and Administration Center tool, server, web server and database configuration, authentication, encryption, session timeout, monitoring, and setup of Entra ID, Key Vault, Excel and Outlook add-ins. It answers how-to and where-to-configure questions for on-premises admins.

Path: [Business Central on-premises](../business-central-on-premises.md) > Administration · tier official · system administration · narrative reviewed (checked by Opus)

## Overview

This section is for administrators who install and run Business Central on-premises. It covers the tools for managing deployments (the Administration Shell with PowerShell cmdlets, and the Administration Center snap-in for server instances, tenants and remote servers) and the configuration of each tier: the server instance, the IIS web server (navsettings.json), and the SQL Server database.

Own pages cover cross-cutting tasks: database authentication with SQL Server, data encryption keys (one key per tenant, with export, import and delete), session timeout settings, and registering the deployment in Microsoft Entra ID. Registration is the base for Power BI, Universal Print, and the Excel and Outlook add-ins. Further pages cover App Key Vaults and preparing Dynamics 365 Sales for integration.

Subtopics go deeper on user authentication, server, web server and database configuration, monitoring with performance counters and events, and finding slow SQL queries. A good start is the Administration Shell or Administration Center page, then the configuration subtopic for the tier you need to change.

## Key points

- Administration Shell offers PowerShell cmdlets for server instances, web server instances, databases, users and extensions, with PowerShell 7 support noted (version 28, 2026 release wave 1).
- Administration Center is an MMC snap-in to create and manage server instances, tenants and multiple remote servers.
- Database authentication uses SQL Server authentication with an encryption key, for single-tenant and multitenant setups (version 20).
- Each tenant supports one encryption key, managed through export, import and delete.
- Session timeout is controlled by ClientServicesIdleClientTimeout, SessionTimeout, ClientServicesReconnectPeriod and ClientServicesKeepAliveInterval.
- Entra ID registration (client secret, API permissions) is required for Power BI, Universal Print and the Excel and Outlook add-ins.
- Outlook add-ins (Contact Insights, Document View) can be deployed centrally, automatically per user, or manually to Exchange Online or Exchange Server.
- App Key Vaults need Azure Key Vault, an Entra app, permissions, and a server instance configured with a certificate thumbprint and client credentials.

## Subtopics

- [Configuring user authentication](administration/configuring-user-authentication.md) (5 pages)
- [Configuring Business Central server](administration/configuring-business-central-server.md) (3 pages)
- [Configuring Business Central web server](administration/configuring-business-central-web-server.md) (2 pages)
- [Configuring Business Central database](administration/configuring-business-central-database.md) (6 pages)
- [Monitoring Business Central server](administration/monitoring-business-central-server.md) (10 pages)
- [Analyzing database performance](administration/analyzing-database-performance.md) (3 pages)

## More Learn pages

- [Business Central Administration Shell](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-shell): Read about the PowerShell cmdlets managing Business Central Server instances and extensions for on-premises deployments.
  - Prerequisite: Must be member of local administrator group on the computer to run Administration Shell.
  - Status: PowerShell 7 is supported; Windows PowerShell 5 compatibility layer available in version 28 and earlier only.
  - Three PowerShell modules available: Microsoft.BusinessCentral.Management for server instances, Microsoft.BusinessCentral.Apps.Management for extensions, NAVWebClientManagement for web instances.
  - Step: Install Administration Shell via Business Central Setup wizard by choosing Install Demo or Server option from setup.exe.
  - Step: Run shell from Start menu by searching, right-clicking, and selecting Run as administrator.
  - Step: For remote administration, enable PowerShell Remoting on remote computer, then use Enter-PSSession to connect locally.
  - Limit: PowerShell 7 based remoting not supported in version 28 due to known issue; must use Windows PowerShell 5.
  - Get-Help cmdlet syntax changed in version 24; local help unavailable, use Get-Help with -online flag for online documentation.
- [Configure Business Central Database Authentication](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configure-sql-server-authentication): This article describes how to configure SQL Server authentication between the Dynamics Business Central instance and a database.
  - Business Central supports Windows authentication and SQL Server authentication for database access.
  - Windows authentication is configured by default on server instance and database.
  - SQL Server authentication requires an encryption key to protect credentials.
  - Step: Create encryption key using New-NAVEncryptionKey cmdlet in admin shell.
  - Step: Import encryption key using Import-NAVEncryptionKey cmdlet on server instance and database.
  - Step: Configure SQL Server instance to mixed authentication mode to support SQL authentication.
  - Step: Create SQL login and map to database user with relevant privileges.
  - Encryption key file is stored in ProgramData with filename serverinstance.key.
- [Configure Session Timeout](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/understanding-session-timeouts): When you start a Business Central client, a connection is established, and a corresponding session is added to the Business Central Server.
  - ClientServicesIdleClientTimeout on server controls inactive connection timeout; defaults to MaxValue (no limit).
  - SessionTimeout on web server controls inactive session timeout; defaults to 20 minutes.
  - Session closes based on whichever timeout setting has the shortest period between server and web server.
  - Status: ClientServicesReconnectPeriod applies to Business Central 2022 version 20 and earlier only.
  - In Business Central 2023 and later, sessions terminate instantly when client loses connection; reconnection isn't supported.
  - Use Set-NAVServerConfiguration and Set-NAVWebServerInstanceConfiguration PowerShell commands to modify timeout settings.
  - If active session exists during timeout, server aborts current call stack, rolls back uncommitted transactions, and closes session.
- [Encrypting Data in Dynamics 365 for Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-encrypting-data): Learn about data encryption and how to use it to add security in Dynamics 365 Business Central.
- [Microsoft Dynamics 365 Business Central Administration Center Tool](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-tool): Read about the MMC snap-in for creating and managing Business Central Server instances for on-premises deployments.
  - Business Central Administration Tool is an MMC snap-in for creating and managing server instances.
  - Status: Generally available.
  - Prerequisite: Only administrator group members on the computer can use the tool.
  - Not supported for multi-user environments.
  - Step: Install via setup by choosing Server Option or Administration Tool under custom options.
  - Step: Run from Start menu or open MMC and add the Business Central snap-in.
  - Left pane shows server computers and instances; center pane displays instance settings or status.
  - Right pane shows available actions; Windows PowerShell History pane lists equivalent commands for tasks performed.
- [Preparing for Dynamics 365 for Sales for Integration](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/prepare-dynamics-365-for-sales-for-integration): Learn how to set up and configure Dynamics 365 Sales for integrating with Business Central.
  - Prerequisite: Must have System Administrator security role or equivalent privileges in Dynamics 365 Sales to complete integration setup tasks.
  - Step: Create non-interactive user account in Dynamics 365 Sales with privileges to write, read, modify, delete integrated entities data.
  - Step: Install Business Central integration solution by copying DynamicsNAVIntegrationSolution zip file from CrmCustomization folder on installation media.
  - Use DynamicsNAVIntegrationSolution_v8.zip for CRM version 8.x and earlier; use _v9.zip for version 9.0 and later.
  - Step: Import solution zip in Dynamics 365 Sales to add Business Central Connection and Account Statistics entities and integration security roles.
  - Permissions: Assign Business Central Integration Administrator role to connection user and Business Central Integration User role to users needing integration features.
  - Do not use connection user account to manually modify integrated entity records in Dynamics 365 Sales as changes will be ignored by synchronization.
- [Register Business Central On-Premises in Microsoft Entra ID](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/register-app-azure): Register Business Central on-premises in Microsoft Entra ID to integrate with online services like Power BI and Universal Print.
  - Prerequisite: On-premises Business Central needs a Microsoft Entra tenant with at least one user to enable service integrations.
  - Prerequisite: Web client and OData/SOAP endpoints must be secured with valid production certificates and exposed via HTTPS.
  - Prerequisite: You need an Azure portal account with Application Developer role to register applications in Microsoft Entra ID.
  - Step: Sign in to Microsoft Entra admin center and register a Business Central application specifying name, account types, and redirect URI.
  - Step: Create a client secret for the registered application and copy the secret value immediately as it becomes inaccessible later.
  - Step: Grant delegated permissions to access required service APIs like Power BI, Exchange, or SharePoint depending on your needs.
  - Step: In Business Central, run Assisted Setup for Microsoft Entra accounts and enter the redirect URL, application ID, and client secret.
  - Business Central online is automatically configured; manual Entra registration applies only to on-premises deployments.
- [Set up the add-ins for Outlook in Business Central on-premises](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/Setting-up-Office-Add-Ins-Outlook-Inbox): Learn how to configure your Business Central on-premises solution so that users can work with Business Central data in Outlook.
  - Status: Generally available for Business Central on-premises with Exchange Server or Exchange Online.
  - Contact Insights add-in provides customer and vendor information in Outlook and enables sending business documents.
  - Document View add-in provides direct link from email to actual business document in Business Central.
  - Prerequisite: From February 1 2025, Exchange Online requires Outlook add-ins to use Nested App Authentication.
  - Three deployment options available: Centralized Deployment, Automated Individual Deployment, Manual Individual Deployment.
  - Limit: Add-in works with single Business Central environment; to use with different environment reinstall add-in there.
  - Centralized Deployment can take up to 24 hours before users see add-in in Outlook app.
  - In the observatory: [Page 6103 "E-Document Services"](../../../objects/page/6103.md), [Page 663 "Approval User Setup"](../../../objects/page/663.md)
- [Setting up App Key Vaults for Business Central on-premises](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/setup-app-key-vault-onprem): Describes how to set up App Key Vault with Business Central on-premises.
  - Prerequisite: Azure subscription with Active Directory tenant required to set up key vaults for Business Central on-premises.
  - Prerequisite: Security certificate required for registering application in Microsoft Entra ID; self-signed certificate acceptable for test environments.
  - Step: Create one or more Azure Key Vaults and add secrets using Azure portal, Azure CLI, or other methods; extension can use one or two vaults.
  - Step: Register Microsoft Entra application for reading key vault secrets with certificate and specify Accounts in this organizational directory only.
  - Step: Grant key vault reader application permission to read secrets by adding Get secret permission or assigning Key Vault Secrets User role.
  - Step: Configure Server instance with certificate store location, name, thumbprint, client ID, and publisher validation setting for key vault access.
  - Enable Publisher Validation to block extensions from reading secrets from other publishers' key vaults; extensions need tenant ID from Publish-NAVApp.
  - Permissions: Service account running Server instance must have permission to access certificate private key for successful key vault authentication.
- [Setting up the Excel Add-In for Editing Data](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuring-excel-addin): Learn about how to configure the Excel add-in so users can edit data in Excel and push back to Business Central.
  - Prerequisite: Microsoft Entra ID must be configured for authentication of the server instance, clients, and users.
  - Prerequisite: OData must be enabled and use Secure Sockets Layer (SSL) for authentication.
  - Prerequisite: Web server must be configured to use SSL (https) for secure connections.
  - Prerequisite: Client computers must have a supported version of Excel installed.
  - Step: Expose the Business Central Web API in Microsoft Entra ID by setting the Application ID URI on the Expose API page.
  - Step: Register a separate Microsoft Entra application for the Excel add-in and add optional claims for email and upn.
  - Step: Configure the server instance by setting Excel add-in client ID, Web Client Base URL, OData Base URL, and enabling OData and API services.
  - The add-in enables the Edit in Excel action on list pages, allowing users to push changed data back to Business Central, unlike the basic Open in Excel action.

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [CVE-2026-142748: critical ASP.NET flaw and what it means for Dynamics NAV and Dynamics 365 Business Central on-premises.](../../../posts/demiliani-com/17821.md) (community post): "critical ASP.NET code injection vulnerability affects Dynamics NAV and Business Central on-premises"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 8700 "Table Information"](../../../objects/page/8700.md) · via [Configuring Business Central database](administration/configuring-business-central-database.md)
- [Page 8705 "Table Information Card"](../../../objects/page/8705.md) · captioned "Index Management" · via [Configuring Business Central database](administration/configuring-business-central-database.md)
- [Page 9521 "Database Missing Indexes"](../../../objects/page/9521.md) · via [Configuring Business Central database](administration/configuring-business-central-database.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
