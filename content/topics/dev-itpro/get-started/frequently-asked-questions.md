---
id: topic/dev-itpro/get-started/frequently-asked-questions
type: topic
title: Frequently asked questions
summary: Frequently asked questions for Business Central cover AL development, app testing, submission, updating and marketing validation for the marketplace, library and dependency apps, migration to Business Central online, and the discontinued Windows client. Use it for short practical answers on these topics.
tier: official
language: en
review:
  state: reviewed
  by: opus
  at: "2026-11-30T15:08:42.007Z"
  flags: []
generated:
  at: "2026-12-02T01:09:01.079Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: f3f6740b6a0308757ec4f8db76eb667e72a9837429d53e29156bf9dd1d6289c4
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-test
    title: Business Central App Testing FAQ
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-dependencies-libraries
    title: FAQ about Library & Dependency Apps in Business Central
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/faq-migrate-data
    title: FAQ about Migrating to Business Central Online
    date: "2026-05-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-update
    title: FAQ About Updating Your Business Central App
    date: "2026-11-09"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dev-faq
    title: FAQ for Developing in AL
    date: "2025-06-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-update-app-life-cycle-faq
    title: Lifecycle of Apps and Extensions FAQ
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-offer
    title: Manage and Submit Business Central Offers FAQ
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/readiness/readiness-marketing-validation-faq
    title: Marketing validation FAQ
    date: "2023-09-26"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-test
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-dependencies-libraries
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/faq-migrate-data
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-update
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/faq-win-cli
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dev-faq
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-update-app-life-cycle-faq
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-offer
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/readiness/readiness-marketing-validation-faq
  objects: []
  features: []
  topics:
    - topic/dev-itpro/get-started
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Get started
  - Frequently asked questions
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/get-started
children: []
coverage:
  learn: 9
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: 0cb16945db4edf4ef8e9868d3a87178fbd6436402c2337d45d2438e7020d25b3
narrative: generated
---

# Frequently asked questions

> Frequently asked questions for Business Central cover AL development, app testing, submission, updating and marketing validation for the marketplace, library and dependency apps, migration to Business Central online, and the discontinued Windows client. Use it for short practical answers on these topics.

Path: [Get started](../get-started.md) > Frequently asked questions · tier official · system none · narrative reviewed (checked by Opus)

## Overview

This section is a set of FAQ pages with no subtopics. Most of them serve partners and developers who build and publish apps: developing in AL, testing an app, submitting and managing an offer in Partner Center, updating a published app, and the app lifecycle in general. Library and dependency apps have their own page.

Marketing validation has a separate FAQ. It covers what an app listing must say about editions, countries/regions and languages, plus branding, help pages and the manual validation process.

Two pages are aimed at customers and administrators. One answers questions about migrating to Business Central online. The other explains that the Windows client was discontinued from 2019 release wave 2, and which clients replace it. Start with the page that matches your task. App publishers can read the AL, testing and submission pages in that order.

## Key points

- Library and dependency apps let developers share common code across marketplace apps. They are installed automatically, based on the dependencies in the app manifest.
- The offer management FAQ covers the Go Live and Review and publish buttons, the validation queue, technical validation and marketing changes in Partner Center.
- The testing FAQ covers testing before submission: online environments, the latest version, multi-country support, upgrade testing and 100% test coverage.
- The update FAQ and the lifecycle FAQ cover submitting new app versions, app identity, versioning, dependency versioning, preview installation, force update and per-tenant extensions.
- The migration FAQ covers the self-hosted integration runtime, Azure Data Factory, the SQL connection string, the intelligent cloud permission set, extension data migration and data compression.
- The Windows client was discontinued starting with 2019 release wave 2. Alternatives are the web client, the Windows 10 desktop app, mobile apps, Open in Excel and Edit in Excel, and the Outlook add-in.
- The AL FAQ covers the AL Extension for Visual Studio Code, debugging and snapshot debugging, symbol downloading, marketplace submission validation and app identity.
- The marketing validation FAQ requires statements on supported editions, countries/regions and languages, and covers help and support pages, product naming and marketplace badge usage.

## Learn pages

- [Business Central App Testing FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-test): Learn how to test Business Central Marketplace apps across releases and countries/regions, verify upgrade paths, and distinguish testing from validation.
- [FAQ about Library & Dependency Apps in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-dependencies-libraries): Learn how Business Central library and dependency apps are installed, validated, and updated, including manifest requirements and Marketplace offers.
- [FAQ about Migrating to Business Central Online](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/faq-migrate-data): Get answers to frequently asked questions about migrating to Business Central online from on-premises solutions, including supported versions and data limits.
  - Prerequisite: On-premises solution must use SQL Server 2016 or later with database compatibility level 130 or higher.
  - Data migrates using Azure Data Factory service with self-hosted integration runtime managing communication between cloud and on-premises SQL Server.
  - Limit: No restrictions on data type; database storage limit applies; less than 30 GB per migration run recommended to avoid 80 GB threshold disabling admin tasks.
  - SQL connection string is encrypted and passed to Azure Data Factory for use during data replication process.
  - Only tables available in both on-premises and online migrate; customizations must be converted to extensions and installed in both systems.
  - On-premises users are added to Intelligent Cloud user group; online environment is read-only during migration.
  - Data replication is one way only from on-premises to Business Central online; must stop using on-premises after going live.
  - Limit: On-premises users and permissions do not replicate; users must be manually added and permissions granted in cloud tenant.
- [FAQ About Updating Your Business Central App](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-update): Find answers about updating Business Central apps, including validation, version compatibility, environment updates, dependencies, and critical hotfixes.
- [FAQ about Windows Client and Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/faq-win-cli): Get answers to why the Windows client is no longer supported with Business Central.
- [FAQ for Developing in AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dev-faq): Overview of frequently asked questions for development using the AL language.
- [Lifecycle of Apps and Extensions FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-update-app-life-cycle-faq): Learn how to submit Marketplace app updates for Business Central, manage compatible versions, test upgrades, and handle critical customer hotfixes.
- [Manage and Submit Business Central Offers FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-offer): Learn how to submit and publish Business Central offers in Partner Center, update Marketplace listings, and monitor technical validation results.
- [Marketing validation FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/readiness/readiness-marketing-validation-faq): The marketing validation FAQ for Business Central apps

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
