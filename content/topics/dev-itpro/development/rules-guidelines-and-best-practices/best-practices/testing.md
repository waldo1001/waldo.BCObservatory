---
id: topic/dev-itpro/development/rules-guidelines-and-best-practices/best-practices/testing
type: topic
title: Testing
summary: "Testing best practices for Business Central extensions: a Customer Rewards sample extension built and then tested with the Application Test Toolkit, plus the testing steps required before Marketplace validation. It answers questions about writing test codeunits and about pre-submission test requirements."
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
  input_hash: f3314cd9818c8685643a107042c0288e98019559005dc1d961b193d524342040
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-advanced-example
    title: Building an Advanced Sample Extension
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-advanced-example-test
    title: Test the advanced sample extension
    date: "2026-03-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-testingyourextension
    title: Testing your extension
    date: "2023-04-11"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-advanced-example
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-advanced-example-test
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-testingyourextension
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/rules-guidelines-and-best-practices/best-practices
  localizations: []
  videos: []
  posts:
    - post/dvlprlife-com/https-www-dvlprlife-com-2026-06-weekly-review-business-central-al-development-may-24-30-2026--fa7b3b0afa
    - post/sshadows-dk/https-sshadows-dk-blog-your-tests-all-pass--ed8005b620
    - post/stefanmaron-com/https-stefanmaron-com-posts-al-runner-run-al-tests-without-bc--693c9fd16b
  guidelines: []
  changes:
    - change/bcapps/13326
    - change/bcquality/132
    - change/bcquality/158
    - change/bcquality/159
    - change/bcquality/202
    - change/bcquality/279
    - change/bcquality/292
    - change/bcquality/96
learn_toc_path:
  - Development
  - Rules, guidelines, and best practices
  - Best practices
  - Testing
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/rules-guidelines-and-best-practices/best-practices
children: []
coverage:
  learn: 3
  code: 0
  video: 0
  blog: 3
  guideline: 0
bc_forms: []
member_hash: 75d4b13edabb094c6bfaa4d84768e2b4ed6400d134dd3b0ffd88e878640ecc56
narrative: generated
---

# Testing

> Testing best practices for Business Central extensions: a Customer Rewards sample extension built and then tested with the Application Test Toolkit, plus the testing steps required before Marketplace validation. It answers questions about writing test codeunits and about pre-submission test requirements.

Path: [Development](../../../development.md) > [Rules, guidelines, and best practices](../../rules-guidelines-and-best-practices.md) > [Best practices](../best-practices.md) > Testing · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers testing of Business Central extensions from two angles. One is hands-on: a walkthrough builds an advanced Customer Rewards sample extension (codeunits, tables, pages, events, Assisted Setup), and a companion page shows how to test it with the Application Test Toolkit. The other is procedural: a page lists what developers must verify before submitting an extension to Marketplace validation.

Start with "Building an Advanced Sample Extension" to see the extension and the event publishers that act as testing hooks. Then read "Test the advanced sample extension" for test codeunits, test methods, UI handlers, test pages, asserterror and mock event subscribers. Finish with "Testing your extension" as a checklist before you submit to Marketplace.

## Key points

- The Customer Rewards sample extension uses codeunits, tables, table and page extensions, event publishers and subscribers, installation logic and an Assisted Setup wizard.
- Event publishers in the sample extension serve as testing hooks.
- Tests use the Application Test Toolkit with test codeunits and test methods.
- UI interactions are handled with UI handlers and test pages.
- The asserterror statement is used to validate expected errors in business logic.
- Mock event subscribers are used in the sample extension's tests.
- Before Marketplace validation, test in an online environment and verify code signing and installation.
- Pre-submission checks also include user permission testing, demo data import and republish testing.

## Learn pages

- [Building an Advanced Sample Extension](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-advanced-example): Build an advanced Customer Rewards extension in AL for Business Central, using tables, pages, events, and installation code to prepare for tests.
  - In the observatory: [Codeunit 414 "Release Sales Document"](../../../../../objects/codeunit/414.md), [Page 21 "Customer Card"](../../../../../objects/page/21.md), [Page 22 "Customer List"](../../../../../objects/page/22.md), [Table 18 "Customer"](../../../../../objects/table/18.md)
- [Test the advanced sample extension](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-advanced-example-test): Includes test code for the advanced example extension.
  - In the observatory: [Page 21 "Customer Card"](../../../../../objects/page/21.md), [Page 22 "Customer List"](../../../../../objects/page/22.md), [Table 18 "Customer"](../../../../../objects/table/18.md)
- [Testing your extension](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-testingyourextension): Describing the steps you must go through to successfully submit your app to Marketplace.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#13326 [Fabric] Clean up test events, app naming, authentication and telemetry](../../../../../changes/bcapps/13326.md) (code change): "Five test-only IsHandled events in Fabric Platform Mgt are now internal"
- [#132 Refine self-improvement review guidance](../../../../../changes/bcquality/132.md) (code change): "UI handler tests allowed to use semantic capture/reset/assert patterns"
- [#158 3 AL/BC patterns from CURABIS's internal automated-testing training material](../../../../../changes/bcquality/158.md) (code change): "Use TestPage field .Visible()/.Enabled() to verify UI rendering state"
- [#159 3 AL/BC testing patterns from an external BC testing expert's blog (Luc van Vugt, fluxxus.nl)](../../../../../changes/bcquality/159.md) (code change): "Table Relation Test hook was checked against BCApps source"
- [#202 Restore deterministic review fixture coverage](../../../../../changes/bcquality/202.md) (code change): "Registers 23 paired knowledge articles across data modeling, error handling, performance, security, style, testing, UI, upgrade and web services"
- [#279 knowledge(testing): a changed permission set needs a test that runs an allowed operation under it](../../../../../changes/bcquality/279.md) (code change): "a test must lower the context to it, run an allowed operation and assert the result"
- [#292 Refactor review fixtures into article-local registrations](../../../../../changes/bcquality/292.md) (code change): "Review fixtures are now registered locally within article markdown files"
- [#96 Add missing AL review leaf skills](../../../../../changes/bcquality/96.md) (code change): "Four new AL code review leaf skills were added to cover testing, data modeling, AppSource, and telemetry"
- [Weekly Review: Business Central AL Development – May 24–30, 2026](../../../../../posts/dvlprlife-com/https-www-dvlprlife-com-2026-06-weekly-review-business-central-al-development-may-24-30-2026--fa7b3b0afa.md) (community post): "AL unit tests can run independently of the base app by structuring logic as a sub-extension"
- [Your Tests All Pass. I Have Bad News.](../../../../../posts/sshadows-dk/https-sshadows-dk-blog-your-tests-all-pass--ed8005b620.md) (community post): "mutation testing shows whether a test would notice that line breaking"
- [AL Runner: Run AL Unit Tests Without a BC Service Tier](../../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-al-runner-run-al-tests-without-bc--693c9fd16b.md) (community post): "Test execution runs in seconds compared to 15-30 minute container-based pipelines"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
