---
id: topic/dev-itpro/development/get-started/marketplace-validation
type: topic
title: Marketplace validation
summary: Marketplace validation covers how Business Central apps are checked before and after submission to AppSource. It answers questions about the technical validation checklist, validation FAQs, Application Insights telemetry for submission and breaking-changes validation, and marketing guidance (landing pages, videos).
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-02T01:09:01.079Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: d123eb7ddd70917b66730b1b49ccf962006474cc3122a5d5665e726d82e3cccc
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-appsource-app-validation-trace
    title: Analyzing Marketplace app breaking changes validation telemetry
    date: "2026-03-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-appsource-submission-validation-trace
    title: Analyzing Marketplace Submission Validation Telemetry
    date: "2026-11-23"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/readiness/readiness-how-to-create-sales-landing-page
    title: How to create an effective sales landing page
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/readiness/readiness-how-to-make-compelling-videos
    title: How to make compelling videos
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/readiness/readiness-checklist-marketing
    title: Marketing Validation Checklist
    date: "2023-09-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission
    title: Technical Validation Checklist
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-appsource-app-validation-trace
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-appsource-submission-validation-trace
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-faq
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/readiness/readiness-how-to-create-sales-landing-page
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/readiness/readiness-how-to-make-compelling-videos
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/readiness/readiness-checklist-marketing
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/get-started
  localizations: []
  videos: []
  posts:
    - post/demiliani-com/12142
  guidelines: []
  changes:
    - change/bcapps/9407
    - change/bcquality/142
learn_toc_path:
  - Development
  - Get started
  - Marketplace validation
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/get-started
children: []
coverage:
  learn: 7
  code: 0
  video: 0
  blog: 1
  guideline: 0
bc_forms: []
member_hash: 53ce797e950f6a3e38fee50d94f2f88c2ce01a405f20e5a08997bcaf5c12a1f7
narrative: generated
---

# Marketplace validation

> Marketplace validation covers how Business Central apps are checked before and after submission to AppSource. It answers questions about the technical validation checklist, validation FAQs, Application Insights telemetry for submission and breaking-changes validation, and marketing guidance (landing pages, videos).

Path: [Development](../../development.md) > [Get started](../get-started.md) > Marketplace validation · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section is for partners who publish Business Central apps on Microsoft Marketplace. It explains what technical validation expects from an extension, how to find out why a validation failed, and how to present the app to buyers.

Start with the Technical Validation Checklist to confirm the extension meets requirements before submission, then use the Technical Validation FAQ for questions on app identity, code signing, naming, previews and support channels. Two telemetry pages explain how to read Application Insights traces: one for submission validation and one for breaking-changes validation against upcoming Business Central releases. Two further pages give best practices for sales landing pages and marketing videos.

## Key points

- The Technical Validation Checklist covers app.json mandatory properties, digital signing, ApplicationArea requirements, permission set export, upgrade code and AppSourceCop compliance (2022 release wave 2).
- The Technical Validation FAQ answers questions on the validation process, app identity, code-signing, Azure Application Insights, app previews, naming and affixes, and support.
- Submission validation telemetry uses Application Insights traces to show validation phases and diagnostic events, including version and country-region validation, extension validation, AL compiler integration and the AppSourceCop analyzer (2021 release wave 1, version 18.4).
- Breaking changes validation telemetry helps partners detect when their AppSource apps fail validation against upcoming Business Central releases.
- Telemetry traces support debugging of failed submissions and tracking of the validation flow.
- The landing page guidance covers layout, headline copy, pain-based messaging, benefits, testimonials, video and call to action.
- The video guidance describes why, how and what videos plus customer testimony, with a structure built around benefits, pain points and call to action for different personas.

## Learn pages

- [Analyzing Marketplace app breaking changes validation telemetry](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-appsource-app-validation-trace): Learn about the telemetry for breaking changes validation of Marketplace apps in Business Central.
  - Failed app validations emit telemetry traces to partner's Application Insights resource with failure reasons.
  - Partners can monitor Marketplace apps and set up alerts for apps needing attention before next major version.
  - Breaking changes validation is separate from Marketplace submission validation that occurs in Partner Center.
  - Limit: AL compiler errors and AppSourceCop analyzer issues are reported as validation diagnostics during the process.
  - Validation diagnostics can be information, warning, or error severity levels based on issue type.
- [Analyzing Marketplace Submission Validation Telemetry](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-appsource-submission-validation-trace): Analyze Business Central Marketplace submission validation telemetry to track validation stages, identify diagnostics, and investigate publication failures.
  - Status: Generally available from Business Central 2021 release wave 1, version 18.4 and later
  - Telemetry traces record automated validation results when apps are submitted to Marketplace via Partner Center
  - Validation checks extensions against each targeted Business Central version and each specified country or region
  - AL compiler and AppSourceCop code analyzer perform the validation checks
  - Each submission receives a unique ID included in all traces to query related submission data
  - Validation results can be reused across versions or regions to reduce validation time
  - Prerequisite: Extensions must be set up to emit telemetry to Application Insights for analysis
  - Review technical validation checklist before submitting to reduce Marketplace validation failure risk
- [Business Central Technical Validation FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission-faq): Find answers about technical validation, app identity, previews, offers, and support channels when submitting Business Central apps to Marketplace.
- [How to create an effective sales landing page](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/readiness/readiness-how-to-create-sales-landing-page): Guideline on creating an effective Sales Landing page for your app
- [How to make compelling videos](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/readiness/readiness-how-to-make-compelling-videos): How to make compelling videos to market your app
- [Marketing Validation Checklist](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/readiness/readiness-checklist-marketing): The marketing checklist for validation of Business Central apps
- [Technical Validation Checklist](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-checklist-submission): Check technical requirements and validate your Business Central extension with AppSourceCop and BcContainerHelper before submitting it to Marketplace.

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#9407 Add Microsoft apps view to AppSource product list (Fix ADO #642217)](../../../../changes/bcapps/9407.md) (code change): "A new predefined view called "Microsoft apps" was added to the AppSource Product List page"
- [#142 Add AL-focused AppSource validation guidance](../../../../changes/bcquality/142.md) (code change): "Six community AppSource knowledge articles with paired good and bad AL samples"
- [Dynamics 365 Business Central: checking for breaking changes on obsoleted, internal and OnPrem objects.](../../../../posts/demiliani-com/12142.md) (community post): "AppSourceCop configuration settings validateObsoleteSymbols, validateInternalSymbols, validateOnPremSymbols"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
