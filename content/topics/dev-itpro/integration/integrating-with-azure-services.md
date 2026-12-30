---
id: topic/dev-itpro/integration/integrating-with-azure-services
type: topic
title: Integrating with Azure services
summary: "Integration of Business Central with Azure services: Application Insights telemetry, Azure Key Vault secrets for extensions, and Azure Functions calls. It answers questions about setting up these links and monitoring them through telemetry."
tier: official
language: en
system: integration
review:
  state: reviewed
  by: opus
  at: "2026-11-30T15:08:42.157Z"
  flags: []
generated:
  at: "2026-12-30T09:04:08.828Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 0d7c916dea69951d23579c43a825b3a8a473f47d00dfb1511299af1a62c95796
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-extension-key-vault-trace
    title: Analyzing App Key Vault Secret Trace Telemetry
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-azure-function-integration-trace
    title: Azure Function Integration Telemetry
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-key-vault-overview
    title: Azure Key Vaults with Business Central
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/integration-azure-overview
    title: Integrating with Azure services
    date: "2024-02-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-overview
    title: Monitoring and Analyzing Telemetry
    date: "2026-11-17"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-extension-key-vault-trace
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-azure-function-integration-trace
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-key-vault-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/integration-azure-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-overview
  objects: []
  features: []
  topics:
    - topic/dev-itpro/integration
  localizations: []
  videos:
    - video/2vUCR16b85o
    - video/oN0XfuCe6Qg
  posts:
    - post/demiliani-com/11817
    - post/demiliani-com/11932
    - post/demiliani-com/12002
    - post/demiliani-com/13324
    - post/demiliani-com/17492
    - post/jpearson-blog/1485
    - post/jpearson-blog/1535
    - post/jpearson-blog/1601
  guidelines: []
  changes:
    - change/bcapps/12507
    - change/bcapps/8318
    - change/bcapps/9430
learn_toc_path:
  - Integration
  - Integrating with Azure services
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/integration
children: []
coverage:
  learn: 5
  code: 0
  video: 2
  blog: 8
  guideline: 0
bc_forms: []
member_hash: 5f81750627e96a1b61a6b2522a5843d9ff2fca65b2e2e1fb45389ef056851762
narrative: generated
---

# Integrating with Azure services

> Integration of Business Central with Azure services: Application Insights telemetry, Azure Key Vault secrets for extensions, and Azure Functions calls. It answers questions about setting up these links and monitoring them through telemetry.

Path: [Integration](../integration.md) > Integrating with Azure services · tier official · system integration · narrative reviewed (checked by Opus)

## Overview

This section covers how Business Central connects to Azure services. The landing page lists the services involved: Application Insights, Blob Storage, File Services, Functions, Key Vault, Virtual Networks and Azure OpenAI Service.

The other pages go deeper on three areas. Azure Key Vaults with Business Central explains how extensions store and retrieve secrets for authenticated web service calls, for both online and on-premises deployments. Monitoring and Analyzing Telemetry explains how to emit telemetry to Application Insights at environment and app/extension level, control cost, and analyze data with Power BI or KQL.

Two telemetry pages cover specific signals: Key Vault secret trace telemetry and Azure Function integration telemetry. Start with the overview page, then read the Key Vault or telemetry page that matches your task. Use the signal-specific pages when troubleshooting.

## Key points

- Azure services named in the overview: Application Insights, Blob Storage, File Services, Functions, Key Vault, Virtual Networks and Azure OpenAI Service.
- Azure Key Vault gives extensions central, secure storage for secrets used in authenticated calls to external services.
- App key vault setup is described for both online and on-premises deployments.
- Key Vault secret trace telemetry covers secret initialization (TryInitializeFromCurrentApp) and retrieval (GetSecret), including failure reasons.
- Azure Function integration telemetry shows success and failure of calls made through the Azure Function module, including request tracking and authorization monitoring.
- Telemetry can be enabled at environment level and at app/extension level, and it is sent to Azure Application Insights.
- Telemetry data can be analyzed with Power BI or KQL queries, and cost can be controlled.
- The telemetry page references 2020 release wave 2.

## Learn pages

- [Analyzing App Key Vault Secret Trace Telemetry](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-extension-key-vault-trace): Analyze app key vault telemetry in Business Central to troubleshoot extension initialization failures and secret retrieval errors in Azure Key Vault.
  - App key vault telemetry is sent to extension's Application Insights resource, not environment's
  - RT0014 successful initialization, RT0015 initialization failure, RT0016 retrieval success, RT0017 retrieval failure
  - Initialization stage verifies app.json configuration and Azure Key Vault Client Identity settings
  - Retrieval stage occurs after successful initialization to get secrets from specified key vault
  - Failure reasons include missing extension specification, incorrect client ID, missing permissions, or invalid secret names
  - Telemetry captures key vault URI, secret name, extension details, and stack trace for troubleshooting
- [Azure Function Integration Telemetry](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-azure-function-integration-trace): Analyze Azure Function integration telemetry in Business Central to monitor successful requests, failed requests, and OAuth authorization failures.
  - Azure Function integration telemetry tracks calls from Business Central to Azure Functions.
  - Request succeeded event has eventId AL0000I74 with HTTP status code.
  - Request failed event has eventId AL0000I7P and includes status code and function host URL.
  - Authorization failed event has eventId AL0000I75 with error text explaining failure reason.
  - Common dimensions include function host URL, tenant ID, environment name, and company name.
  - Sample KQL queries help analyze and alert on Azure Function integration failures.
- [Azure Key Vaults with Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-app-key-vault-overview): Learn how Business Central extensions use Azure Key Vault to securely retrieve secrets in online and on-premises environments.
- [Integrating with Azure services](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/integration-azure-overview): Learn how to integrate Business Central with Azure services.
- [Monitoring and Analyzing Telemetry](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-overview): Monitor Business Central environments and extensions with Application Insights telemetry to diagnose errors, analyze performance, and track usage.
  - Environment-level telemetry and app-level telemetry can be enabled separately to Application Insights resources.
  - Status: Per-extension telemetry enabled from Business Central 2020 release wave 2 by setting connection string in app.json.
  - Both online and on-premises instances can emit telemetry to Application Insights.
  - Telemetry data is stored in Application Insights Logs in traces and pageViews tables, queried with KQL.
  - Two free, open-source Power BI apps available from marketplace: one for environment telemetry, one for app telemetry.
  - Permissions: Power BI Pro licenses required to install telemetry Power BI apps.
  - In the observatory: [Codeunit 8703 "Feature Telemetry"](../../../objects/codeunit/8703.md)

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#12507 [DK Nemhandel][Currency] Remove unsafe fixed response-size caps on scaling/customer-configured feeds](../../../changes/bcapps/12507.md) (code change): "Remove unsafe fixed response-size caps on scaling/customer-configured feeds"
- [#8318 SharePoint Graph Module - extend functionality with additional methods](../../../changes/bcapps/8318.md) (code change): "SharePoint Graph module gains update and rename operations for drive items"
- [#9430 Fix untrappable JSON error in E-Document ADI import (Bug 640122)](../../../changes/bcapps/9430.md) (code change): "E-Document matching assistance import now handles malformed Azure Document Intelligence responses gracefully"
- [Azure Function SQL Trigger: how to use it (and why it can be useful in your Business Central projects)](../../../posts/demiliani-com/11817.md) (community post): "Azure SQL Triggers for Azure Functions enable real-time event-driven integrations with Business Central"
- [High performance workflows with Azure Logic Apps: using Azure SQL as storage provider.](../../../posts/demiliani-com/11932.md) (community post): "High performance workflows with Azure Logic Apps: using Azure SQL as storage provider"
- [Azure Logic Apps: are you handling large blobs? Keep memory usage under control.](../../../posts/demiliani-com/12002.md) (community post): "Azure Logic Apps: are you handling large blobs? Keep memory usage under control"
- [Azure Logic Apps: never share the same storage account between different apps.](../../../posts/demiliani-com/13324.md) (community post): "Azure Logic Apps: never share the same storage account between different apps"
- [Securing your Azure Storage Account: a guide to enabling Business Central-only access using Network Security Perimeter (part2) – now with Service Tags.](../../../posts/demiliani-com/17492.md) (community post): "Restrict an Azure Storage Account to Business Central traffic by choosing the Dynamics365BusinessCentral service tag"
- [Calling Business Central APIs Without a Client Secret](../../../posts/jpearson-blog/1485.md) (community post): "Azure Function or Static Web App backend can call Business Central APIs"
- [Calling Business Central Directly from a Managed Identity](../../../posts/jpearson-blog/1535.md) (community post): "Managed identities can be granted Business Central API permissions directly"
- [Integration with Azure Static Web Apps from Business Central](../../../posts/jpearson-blog/1601.md) (community post): "Integration with Azure Static Web Apps from Business Central by using the WebPageViewer control add-in"
- [Store Files Outside Business Central Using External File Accounts (BC 2025 Wave 1)](../../../videos/2vUCR16b85o.md) (video): "Store files outside business central using external file accounts"
- [What's Cooking in Business Central: External File Storage Module](../../../videos/oN0XfuCe6Qg.md) (video): "External File Storage Module. Topics: external file storage; api; azure blob storage"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
