---
id: topic/dev-itpro/development/rules-guidelines-and-best-practices/best-practices/testing
type: topic
title: Testing
summary: "Testing best practices for Business Central extensions: how to build and test a sample Customer Rewards extension with the Application Test Toolkit, and what testing is required before submitting an extension to Marketplace validation. It answers questions about test codeunits, UI handlers, mocking, and pre-submission checks."
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-28T01:08:52.586Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 423d724d3a8decb094bdceb932ccffa33a472bc5d74cedecc811e3c40f9607ea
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
    date: "2026-12-01"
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
  videos:
    - video/Q-oazDEucLE
    - video/xB9kszf93hE
    - video/xWOddQt1GUM
  posts:
    - post/dvlprlife-com/https-www-dvlprlife-com-2026-06-weekly-review-business-central-al-development-may-24-30-2026--fa7b3b0afa
    - post/sshadows-dk/https-sshadows-dk-blog-your-tests-all-pass--ed8005b620
    - post/stefanmaron-com/https-stefanmaron-com-posts-al-runner-autonomous-agent-weekend--030ecee688
    - post/stefanmaron-com/https-stefanmaron-com-posts-al-runner-coverage-execute-and-a-guard-that-worked--6c4b521103
    - post/stefanmaron-com/https-stefanmaron-com-posts-al-runner-run-al-tests-without-bc--693c9fd16b
    - post/stefanmaron-com/https-stefanmaron-com-posts-al-runner-tests-against-cronus--822317b971
  guidelines: []
  changes:
    - change/bcapps/13326
    - change/bcquality/132
    - change/bcquality/141
    - change/bcquality/158
    - change/bcquality/159
    - change/bcquality/202
    - change/bcquality/279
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
  video: 3
  blog: 6
  guideline: 0
bc_forms: []
member_hash: 75d4b13edabb094c6bfaa4d84768e2b4ed6400d134dd3b0ffd88e878640ecc56
narrative: generated
---

# Testing

> Testing best practices for Business Central extensions: how to build and test a sample Customer Rewards extension with the Application Test Toolkit, and what testing is required before submitting an extension to Marketplace validation. It answers questions about test codeunits, UI handlers, mocking, and pre-submission checks.

Path: [Development](../../../development.md) > [Rules, guidelines, and best practices](../../rules-guidelines-and-best-practices.md) > [Best practices](../best-practices.md) > Testing · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers testing for Business Central extensions from two angles. Two pages walk through a worked example: one builds an advanced sample extension called Customer Rewards, and the other tests it. The third page lists the testing requirements and procedures developers must follow before they submit an extension to Marketplace validation.

The build walkthrough uses codeunits, tables, pages, events and an Assisted Setup wizard. It includes testing hooks exposed through event publishers. The test page then uses the Application Test Toolkit. It covers test codeunits, test pages, UI handlers, and mocking of external service calls.

Start with "Building an Advanced Sample Extension" and "Test the advanced sample extension" if you want to learn the patterns. Go to "Testing your extension" if you are preparing a submission and need the checklist.

## Key points

- Building an Advanced Sample Extension creates a Customer Rewards extension with codeunits, tables, pages, events and an Assisted Setup wizard.
- The sample uses event publishers and subscribers, table extensions, page extensions and installation logic.
- Event publishers in the sample provide testing hooks.
- Testing the sample uses the Application Test Toolkit with test codeunits and test pages.
- UI interactions in tests are handled with MessageHandler, ConfirmHandler and StrMenuHandler.
- External service calls are mocked in the sample's tests.
- Testing your extension lists the requirements before Marketplace validation: testing in an online environment, code signing, installation verification, user permission testing, demo data import and republish testing.

## Learn pages

- [Building an Advanced Sample Extension](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-advanced-example): Build an advanced Customer Rewards extension in AL for Business Central, using tables, pages, events, and installation code to prepare for tests.
  - In the observatory: [Codeunit 414 "Release Sales Document"](../../../../../objects/codeunit/414.md), [Page 21 "Customer Card"](../../../../../objects/page/21.md), [Page 22 "Customer List"](../../../../../objects/page/22.md), [Table 18 "Customer"](../../../../../objects/table/18.md)
- [Test the advanced sample extension](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extension-advanced-example-test): Includes test code for the advanced example extension.
  - In the observatory: [Page 21 "Customer Card"](../../../../../objects/page/21.md), [Page 22 "Customer List"](../../../../../objects/page/22.md), [Page 42 "Sales Order"](../../../../../objects/page/42.md), [Table 18 "Customer"](../../../../../objects/table/18.md), [Table 36 "Sales Header"](../../../../../objects/table/36.md), [Table 37 "Sales Line"](../../../../../objects/table/37.md)
- [Testing your extension](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-testingyourextension): Describing the steps you must go through to successfully submit your app to Marketplace.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#13326 [Fabric] Clean up test events, app naming, authentication and telemetry](../../../../../changes/bcapps/13326.md) (code change): "Five test-only IsHandled events in Fabric Platform Mgt are now internal"
- [#132 Refine self-improvement review guidance](../../../../../changes/bcquality/132.md) (code change): "UI handler tests allowed to use semantic capture/reset/assert patterns"
- [#141 knowledge(testing): license-entitlement failures on posted tables in a SaaS test run are environmental](../../../../../changes/bcquality/141.md) (code change): "license-entitlement failures on posted tables in a SaaS test run are environmental"
- [#158 3 AL/BC patterns from CURABIS's internal automated-testing training material](../../../../../changes/bcquality/158.md) (code change): "Use TestPage field .Visible()/.Enabled() to verify UI rendering state"
- [#159 3 AL/BC testing patterns from an external BC testing expert's blog (Luc van Vugt, fluxxus.nl)](../../../../../changes/bcquality/159.md) (code change): "Table Relation Test hook was checked against BCApps source"
- [#202 Restore deterministic review fixture coverage](../../../../../changes/bcquality/202.md) (code change): "Registers 23 paired knowledge articles across data modeling, error handling, performance, security, style, testing, UI, upgrade and web services"
- [#279 knowledge(testing): a changed permission set needs a test that runs an allowed operation under it](../../../../../changes/bcquality/279.md) (code change): "a test must lower the context to it, run an allowed operation and assert the result"
- [#96 Add missing AL review leaf skills](../../../../../changes/bcquality/96.md) (code change): "Four new AL code review leaf skills were added to cover testing, data modeling, AppSource, and telemetry"
- [Weekly Review: Business Central AL Development – May 24–30, 2026](../../../../../posts/dvlprlife-com/https-www-dvlprlife-com-2026-06-weekly-review-business-central-al-development-may-24-30-2026--fa7b3b0afa.md) (community post): "AL unit tests can run independently of the base app by structuring logic as a sub-extension"
- [Your Tests All Pass. I Have Bad News.](../../../../../posts/sshadows-dk/https-sshadows-dk-blog-your-tests-all-pass--ed8005b620.md) (community post): "mutation testing shows whether a test would notice that line breaking"
- [AL Runner: A Weekend of Autonomous Agents, a Windows Cross-Check, and 59% of Microsoft's Tests Passing](../../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-al-runner-autonomous-agent-weekend--030ecee688.md) (community post): "AL Runner shipped v2.11.0 after 351 merged PRs. The companion test"
- [AL Runner v2.2 and v2.3: Coverage, Quick Scripts, and a Watch Mode You Can Trust](../../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-al-runner-coverage-execute-and-a-guard-that-worked--6c4b521103.md) (community post): "code coverage reporting, a quick-script execute command for testing snippets"
- [AL Runner: Run AL Unit Tests Without a BC Service Tier](../../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-al-runner-run-al-tests-without-bc--693c9fd16b.md) (community post): "Test execution runs in seconds compared to 15-30 minute container-based pipelines"
- [AL Runner: Testing Against Real Cronus Data, Debugging Restored, and Mutation-Ready Coverage](../../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-al-runner-tests-against-cronus--822317b971.md) (community post): "testing against real Cronus data, debugging restored, and mutation-ready coverage"
- [20260601 - From No Tests to Safe Refactors Debug Logging + AI Agents for Legacy AL](../../../../../videos/Q-oazDEucLE.md) (video): "AI agents for Legacy AL test-driven development refactoring"
- [Getting Started With Agent Testing: Why Are Evaluations Important? (Part 1)](../../../../../videos/xB9kszf93hE.md) (video): "agent testing; ai evaluations; test automation; data-driven testing"
- [Episode 515: Stop Coding, Start Architecting: How AI Is Reshaping the BC Developer Role](../../../../../videos/xWOddQt1GUM.md) (video): "AI-generated test suggestions and creation; Automated testing for production code safety"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
