---
id: topic/dev-itpro/development/get-started/marketplace-validation
type: topic
title: Marketplace validation
summary: Marketplace validation covers how Business Central apps are checked before and after publishing on AppSource. It answers questions about the technical validation checklist, validation FAQs, submission and breaking-changes telemetry in Application Insights, and marketing guidance for landing pages and videos.
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-30T09:04:08.828Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: ca6aa737ffbf6d96dd22f6b8be15dc08cb8058d11fe545671d24ee768b7ffe47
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
    date: "2026-12-01"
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
    date: "2026-12-01"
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
  videos:
    - video/9i6hVsw9x_U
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
  video: 1
  blog: 1
  guideline: 0
bc_forms: []
member_hash: 53ce797e950f6a3e38fee50d94f2f88c2ce01a405f20e5a08997bcaf5c12a1f7
narrative: generated
---

# Marketplace validation

> Marketplace validation covers how Business Central apps are checked before and after publishing on AppSource. It answers questions about the technical validation checklist, validation FAQs, submission and breaking-changes telemetry in Application Insights, and marketing guidance for landing pages and videos.

Path: [Development](../../development.md) > [Get started](../get-started.md) > Marketplace validation · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

Marketplace validation is for partners who submit Business Central apps to Marketplace through Partner Center. The pages cover what an app must meet before submission, how to follow the automated validation once it runs, and how to present the app to buyers.

Start with the Technical Validation Checklist, which lists requirements for app.json properties, coding standards, permissions, testing, and signing. The Technical Validation FAQ answers common questions on app identity, code-signing, naming and affixes, previews, Application Insights, and support channels.

Two telemetry pages cover diagnosis. One describes traces for each phase of submission validation. The other describes traces that show when an AppSource app fails validation against upcoming Business Central releases (breaking changes validation). Two further pages give best practices for sales landing pages and marketing videos.

## Key points

- The Technical Validation Checklist covers app.json properties, coding standards, permissions, testing, and signing before submission. It mentions ApplicationArea, permission sets, data classification, profile objects, action placement, and translation files.
- Submission validation telemetry gives traces for each validation phase across extensions, versions, and regions. These traces go to Application Insights.
- Submission validation includes the AL compiler and the AppSourceCop code analyzer. The page references 2021 release wave 1 and version 18.4.
- Breaking changes validation telemetry shows when an AppSource app fails validation against upcoming Business Central releases. Partners can use the traces to diagnose the failure.
- The Technical Validation FAQ covers app identity, code-signing, Azure Application Insights, app naming and affixes, marketplace app previews, and support channels.
- The landing page guidance covers layout, headline copy, pain-based messaging, product benefits, testimonials, and video demonstrations.
- The video guidance describes why, how, and what videos and customer testimony. It covers video structure and persona targeting.

## Learn pages

- [Analyzing Marketplace app breaking changes validation telemetry](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-appsource-app-validation-trace): Learn about the telemetry for breaking changes validation of Marketplace apps in Business Central.
  - Failed app validations emit telemetry traces to partner's Application Insights resource with failure reasons.
  - Partners can monitor Marketplace apps and set up alerts for apps needing attention before next major version.
  - Breaking changes validation is separate from Marketplace submission validation that occurs in Partner Center.
  - Limit: AL compiler errors and AppSourceCop analyzer issues are reported as validation diagnostics during the process.
  - Validation diagnostics can be information, warning, or error severity levels based on issue type.
- [Analyzing Marketplace Submission Validation Telemetry](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/telemetry-appsource-submission-validation-trace): Analyze Business Central Marketplace submission validation telemetry to track validation stages, identify diagnostics, and investigate publication failures.
  - Status: Generally available as of Business Central 2021 release wave 1, version 18.4 and later
  - Telemetry traces are emitted to Application Insights during marketplace app validation if configured
  - Validation covers each extension in the app, each country or region market, and each targeted Business Central version
  - Extensions are validated using the AL compiler and AppSourceCop code analyzer
  - Each submission receives a unique ID included in all traces to allow querying all related traces
  - Validation process includes phases like request start, version and country-region validation, extension validation, and request completion
  - Diagnostic events report information, warnings, or errors from the AL compiler or AppSourceCop analyzer during validation
  - Extension validation can complete successfully or with failures, triggering different telemetry events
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
- [AppSource App Previews](../../../../videos/9i6hVsw9x_U.md) (video): "Preview Key for AppSource Apps; Preview Version Installation URL; Automatic Preview Key Generation"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
