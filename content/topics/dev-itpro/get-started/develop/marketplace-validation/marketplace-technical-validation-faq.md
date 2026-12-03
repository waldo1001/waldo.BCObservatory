---
id: topic/dev-itpro/get-started/develop/marketplace-validation/marketplace-technical-validation-faq
type: topic
title: Marketplace technical validation FAQ
summary: Marketplace technical validation FAQ for Business Central covers how apps are validated before Marketplace submission. It answers questions on app identity, previews, code-signing, Application Insights telemetry, names, affixes and ID ranges, offer types, development setup, and support channels.
tier: official
language: en
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-03T01:09:30.345Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: f9cad6e40febb67b6e75716e3ed50a0f0c52d9c4afa30896b493ac37d0787a2b
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-app-identity
    title: Business Central Marketplace App Identity FAQ
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-app-preview
    title: Business Central Marketplace App Previews FAQ
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-faq
    title: Business Central Technical Validation FAQ
    date: "2026-11-10"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-develop-maintain
    title: Develop and Maintain Marketplace Apps FAQ
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-app-insights
    title: Marketplace Azure Application Insights and Submission FAQ
    date: "2026-01-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-offer
    title: Marketplace Business Central Offer FAQ
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-channels
    title: Marketplace Channels for Questions and Issues FAQ
    date: "2025-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-code-sign
    title: Marketplace Code-Signing Validation FAQ
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-name-affix-range
    title: Marketplace Names, Affixes, and ID Ranges FAQ
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-validation-process
    title: Marketplace Technical Validation Process FAQ
    date: "2026-12-01"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-app-identity
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-app-preview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-faq
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-develop-maintain
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-app-insights
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-offer
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-channels
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-code-sign
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-name-affix-range
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-validation-process
  objects: []
  features: []
  topics:
    - topic/dev-itpro/get-started/develop/marketplace-validation
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Get started
  - Develop
  - Marketplace validation
  - Marketplace technical validation FAQ
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/get-started/develop/marketplace-validation
children: []
coverage:
  learn: 10
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: 4ea8eb9ab4cf6918a6acf70c5e3bbf5051bfcbdb4594c387a388b8cac99791f5
narrative: generated
---

# Marketplace technical validation FAQ

> Marketplace technical validation FAQ for Business Central covers how apps are validated before Marketplace submission. It answers questions on app identity, previews, code-signing, Application Insights telemetry, names, affixes and ID ranges, offer types, development setup, and support channels.

Path: [Get started](../../../get-started.md) > [Develop](../../develop.md) > [Marketplace validation](../marketplace-validation.md) > Marketplace technical validation FAQ · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section is a set of FAQ pages for partners who publish Business Central apps to Marketplace. Each page takes one part of the submission and validation path: the validation process itself, app identity, code-signing, telemetry, naming and ID ranges, previews, offer setup, and where to get help.

Start with the Technical Validation FAQ, which gives an overview and points to the topic pages. Then use the page that matches your problem. The Validation Process FAQ covers release coverage, country/region checks, baseline comparisons, and common failures. The Names, Affixes, and ID Ranges FAQ and the App Identity FAQ cover what you must register and what you can change. The Channels FAQ tells you who to contact when something goes wrong.

Other pages cover practical work: developing in Docker containers or online sandboxes, code-signing with PFX files or Azure Key Vault, configuring Application Insights connection strings, sharing preview versions with selected customers, and managing offers in Partner Center.

## Key points

- App Identity FAQ covers rules for changing app names, publishers, and app IDs, including version requirements, data migration, and moving tables between extensions.
- Code-signing FAQ covers certificate requirements, signing with a PFX file or Azure Key Vault, and why self-signed certificates are rejected. It also covers certificate reuse and hardware-protected private keys.
- Names, Affixes, and ID Ranges FAQ explains how publishers register object affixes (prefix and suffix) and ID ranges. It also covers namespace use, character limits, and automated validation.
- App Previews FAQ describes sharing preview versions with selected customers in sandbox environments, using hide keys set in Partner Center and installation URLs, with telemetry and breaking-change validation.
- Application Insights and Submission FAQ helps with enabling telemetry for submissions, validating connection strings, reading validation signals, and configuring data sampling.
- Offer FAQ covers Connect and Add-on app package types, offer conversion, Partner Center submission automation (including the Product Ingestion API), Contact Me listings, and keeping the app ID to preserve reviews and offer URLs.
- Validation Process FAQ covers automated application validation, breaking-change validation, preview creation, library app dependencies, and Per-Tenant-Extensions support.
- Channels FAQ: d365val@microsoft.com for publisher affix registration, Partner Center for submission issues, Business Central support for customer problems, GitHub for BcContainerHelper questions, and Viva Engage for community discussion.

## Learn pages

- [Business Central Marketplace App Identity FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-app-identity): Learn how to rename Marketplace apps, change publishers, and manage app IDs and dependencies when submitting extensions for Business Central.
- [Business Central Marketplace App Previews FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-app-preview): Learn how to install and publish preview versions of Business Central Marketplace apps, manage preview keys, and validate preview dependencies.
- [Business Central Technical Validation FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-faq): Find answers about technical validation, app identity, previews, offers, and support channels when submitting Business Central apps to Marketplace.
- [Develop and Maintain Marketplace Apps FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-develop-maintain): Describes the most common questions you might have when developing and maintaining Marketplace apps for Business Central.
- [Marketplace Azure Application Insights and Submission FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-app-insights): Describes the most common questions about Azure Application Insights when submitting your app to Marketplace for Business Central.
- [Marketplace Business Central Offer FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-offer): Find answers about Business Central Marketplace package types, app identity, automated submissions, and installation for Contact me listings.
- [Marketplace Channels for Questions and Issues FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-channels): Find the right support channel for Business Central Marketplace submissions, validation failures, app installation issues, and BcContainerHelper questions.
- [Marketplace Code-Signing Validation FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-code-sign): Find answers about signing Business Central apps for Marketplace, including certificate requirements, Azure Key Vault, and PFX signing.
- [Marketplace Names, Affixes, and ID Ranges FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-name-affix-range): Find answers about publisher affixes, object ID ranges, namespaces, and object name limits when preparing Business Central apps for Marketplace.
- [Marketplace Technical Validation Process FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-validation-process): Describes the most common questions about the validation process when submitting your app to Marketplace for Business Central.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
