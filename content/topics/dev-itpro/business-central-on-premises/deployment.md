---
id: topic/dev-itpro/business-central-on-premises/deployment
type: topic
title: Deployment
summary: "Deployment of Business Central on-premises: planning, component topology, Setup installation, service account provisioning, multitenant databases, security certificates, and lifecycle policy. It answers which components go where, how to install and secure them, and which updates apply."
tier: official
language: en
review:
  state: reviewed
  by: opus
  at: "2026-12-11T01:08:03.389Z"
  flags: []
generated:
  at: "2026-12-11T01:08:04.134Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: cc7a99aad484c020f256624c536c1547553e50c89cffc88738b9e21e68c7ef82
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-introducing-business-central-mobile-app
    title: Business Central Mobile App Development Overview
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/product-and-architecture-overview
    title: Component and System Topology
    date: "2022-08-31"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/configure-delegation-web-server
    title: Configure Web Client Delegation
    date: "2024-10-22"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/configure-iis
    title: Configuring Internet Information Services for Business Central
    date: "2026-06-22"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/configure-ssl-web-client-connection
    title: Configuring SSL to Secure the Web Client Connection
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/devenv-create-databases
    title: Creating and altering Business Central databases
    date: "2023-12-29"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/update-versions-13
    title: Cumulative updates
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/update-versions-14
    title: Cumulative updates for the Spring 2019 version
    date: "2024-04-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/web-server-overview
    title: Deploy the Web Server Components
    date: "2021-10-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/deploy-demonstration-environment
    title: Deploying a Business Central Demonstration Environment
    date: "2026-05-20"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/deploy-three-computer-environment
    title: Deploying Business Central in a Three-Computer Topology
    date: "2022-09-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/update-versions-23
    title: Dynamics 365 Business Central on-premises 2023 release wave 2 updates
    date: "2025-04-25"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/update-versions-24
    title: Dynamics 365 Business Central On-premises 2024 Release Wave 1 Updates
    date: "2025-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/update-versions-25
    title: Dynamics 365 Business Central on-premises 2024 release wave 2 updates
    date: "2026-03-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/update-versions-26
    title: Dynamics 365 Business Central On-premises 2025 Release Wave 1 Updates
    date: "2026-10-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/update-versions-27
    title: Dynamics 365 Business Central On-premises 2025 Release wave 2 Updates
    date: "2026-11-06"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/update-versions-28
    title: Dynamics 365 Business Central on-premises 2026 release wave 1 updates
    date: "2026-11-06"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/faq-win-cli
    title: FAQ about Windows Client and Business Central
    date: "2024-12-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/features-not-implemented-on-premises
    title: Features not implemented in on-premises deployments
    date: "2025-04-29"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/install-using-setup
    title: Install Business Central Using Setup
    date: "2026-03-25"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/install-business-central-app
    title: Install the Business Central Mobile app
    date: "2024-01-08"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/deploy-single-computer-environment
    title: Installing Business Central in a Single Computer Environment
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/deploy-two-computer-environment
    title: Installing Business Central in a Two Computer Environment
    date: "2021-10-13"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/database-reduce-data
    title: Keeping Database Size Under the Limit
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/multitenant-setup-guide
    title: Manage Application and Tenant Databases in a Multitenant Deployment
    date: "2024-04-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/plan-for-deployment
    title: Plan for Deployment
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/provision-server-account
    title: Provisioning the Dynamics 365 Business Central Server Service Account
    date: "2021-10-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/deploy-database-azure-sql-database
    title: Running a Business Central Database to Azure SQL Database
    date: "2021-04-01"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/terms/lifecycle-policy-on-premises
    title: Software lifecycle policy and on-premises updates
    date: "2021-04-13"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/system-requirement-business-central
    title: System Requirements for Business Central
    date: "2024-04-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/system-requirement-business-central-v15
    title: System requirements for Business Central 2019 Release Wave 2
    date: "2024-01-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/system-requirement-business-central-v16
    title: System Requirements for Business Central 2020 Release Wave 1
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/system-requirement-business-central-v17
    title: System Requirements for Business Central 2020 Release Wave 2
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/system-requirements-business-central-v18
    title: System Requirements for Business Central 2021 Release Wave 1
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/system-requirements-business-central-v19
    title: System Requirements for Business Central 2021 Release Wave 2
    date: "2024-04-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/system-requirements-business-central-v20
    title: System Requirements for Business Central 2022 Release Wave 1
    date: "2024-04-16"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/product-and-architecture-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/faq-win-cli
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/features-not-implemented-on-premises
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/install-using-setup
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/multitenant-setup-guide
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/plan-for-deployment
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/provision-server-account
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/terms/lifecycle-policy-on-premises
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/implement-security-certificates-production-environment
  objects: []
  features: []
  topics:
    - topic/dev-itpro/business-central-on-premises
    - topic/dev-itpro/business-central-on-premises/deployment/system-requirements
    - topic/dev-itpro/business-central-on-premises/deployment/business-central-on-premises-updates
    - topic/dev-itpro/business-central-on-premises/deployment/deployment-topologies
    - topic/dev-itpro/business-central-on-premises/deployment/business-central-web-server
    - topic/dev-itpro/business-central-on-premises/deployment/database
    - topic/dev-itpro/business-central-on-premises/deployment/business-central-mobile-app
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Business Central on-premises
  - Deployment
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/business-central-on-premises
children:
  - topic/dev-itpro/business-central-on-premises/deployment/system-requirements
  - topic/dev-itpro/business-central-on-premises/deployment/business-central-on-premises-updates
  - topic/dev-itpro/business-central-on-premises/deployment/deployment-topologies
  - topic/dev-itpro/business-central-on-premises/deployment/business-central-web-server
  - topic/dev-itpro/business-central-on-premises/deployment/database
  - topic/dev-itpro/business-central-on-premises/deployment/business-central-mobile-app
coverage:
  learn: 63
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: 1624d48022a6bcabafb293e9d24546023d2d928ada72f3b78541afb0ce08f96b
narrative: generated
---

# Deployment

> Deployment of Business Central on-premises: planning, component topology, Setup installation, service account provisioning, multitenant databases, security certificates, and lifecycle policy. It answers which components go where, how to install and secure them, and which updates apply.

Path: [Business Central on-premises](../business-central-on-premises.md) > Deployment · tier official · system none · narrative reviewed (checked by Opus)

## Overview

This section covers how to plan and carry out an on-premises Business Central deployment. The own pages deal with planning decisions (network topology, single-tenant or multitenant, authentication, service account, connection security), the three core components (web server, server, SQL database), and installation with Setup, including the wizard, configuration files and command-line options.

Further pages cover provisioning the server service account with the needed SQL Server roles, managing application and tenant databases in a multitenant deployment, and using X.509 certificates to secure connections over a WAN. A FAQ explains that the Windows client was discontinued from 2019 release wave 2, and a lifecycle page describes the Modern and Fixed Lifecycle Policy frameworks.

Subtopics go deeper: system requirements, update lists per release wave, deployment topologies (demo, one, two and three computers), the IIS web server, databases, and the mobile app. Start with Plan for Deployment and Component and System Topology, then pick a topology and follow the Setup page.

## Key points

- Three core components: web server, server (application), and SQL database; development tools include the AL environment and PowerShell modules.
- Plan for Deployment decisions: network topology, single-tenant or multitenant, user authentication, service account, SSL.
- Install with Setup: download media, check prerequisites, run the wizard, choose components and ports, save a configuration file, or use command-line options. Pages mention v24 to v27.
- The server service account is a domain user (or Network Service) needing SQL roles such as dbcreator, db_datareader and db_datawriter, plus SPN registration.
- Multitenant setup: create an application database, configure the server for multitenancy, mount tenant databases, and synchronize extensions.
- X.509 certificates with chain trust secure server and client connections over WAN, including SSL for web services.
- The Windows client was discontinued from 2019 release wave 2; alternatives are the web client, Windows 10 desktop app, mobile apps, Excel and Outlook add-in.
- Topologies covered: demonstration, single-computer, two-computer and three-computer; update lists span 2025 release wave 1 to 2026 release wave 1.

## Subtopics

- [System requirements](deployment/system-requirements.md) (16 pages)
- [Business Central on-premises updates](deployment/business-central-on-premises-updates.md) (16 pages)
- [Deployment topologies](deployment/deployment-topologies.md) (5 pages)
- [Business Central web server](deployment/business-central-web-server.md) (7 pages)
- [Database](deployment/database.md) (6 pages)
- [Business Central mobile app](deployment/business-central-mobile-app.md) (4 pages)

## More Learn pages

- [Component and System Topology](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/product-and-architecture-overview): The Business Central architecture includes of three core components, and various additional tools and components.
- [FAQ about Windows Client and Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/faq-win-cli): Get answers to why the Windows client is no longer supported with Business Central.
- [Features not implemented in on-premises deployments](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/features-not-implemented-on-premises): Some features work differently or not at all, depending on whether your Business Central solution is in the cloud or on-premises.
- [Install Business Central Using Setup](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/install-using-setup): Install Business Central using Setup to quickly deploy production, demo, or development environments. Follow step-by-step guidance.
- [Manage Application and Tenant Databases in a Multitenant Deployment](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/multitenant-setup-guide): Learn about the tasks for managing application and tenant databases for a multitenant deployment
  - Application database stores application and system information required by all tenants in a multitenant deployment.
  - Step: Create application database using New-NAVApplicationDatabase cmdlet or export application objects from existing database.
  - Step: Enable Multitenant setting and configure database connection settings on server instance.
  - Step: Publish system symbols and extensions before mounting tenants.
  - Step: Create empty database in SQL Server with desired collation.
  - Step: Mount database as tenant and synchronize with application database.
  - Step: Synchronize and install extensions for each tenant.
  - Tenant database stores customer data accessible from the application.
- [Plan for Deployment](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/plan-for-deployment): Get an overview of things you should consider and decide on before deploying
- [Provisioning the Dynamics 365 Business Central Server Service Account](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/provision-server-account): The service account is used by Business Central clients to log on to the server instance.
- [Software lifecycle policy and on-premises updates](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/terms/lifecycle-policy-on-premises): Learn about the lifecycle and product life of Dynamics 365 Business Central versions for on-premises deployments.
- [Using Security Certificates with Business Central on-premises](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/implement-security-certificates-production-environment): Learn how to use security certificates to help secure connections with Business Central.

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
