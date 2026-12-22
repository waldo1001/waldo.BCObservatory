---
id: topic/dev-itpro/development/extension-lifecycle/testing
type: topic
title: Testing
summary: "Testing for Business Central extensions: writing automated tests in AL with test codeunits, test methods, test pages, handler methods and test runners. It also covers the Performance Toolkit and Marketplace testing expectations. It answers how to build, run and structure tests."
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-22T00:52:55.120Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 9fd743d96f5401828b5844fbb58c59c076fc1ad5dbd968c41f0b8c9f29790784
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-application-example-purchase-invoice-discounts
    title: Application Testing Example to Test Purchase Invoice Discounts
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-test
    title: Business Central App Testing FAQ
    date: "2026-11-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-creating-handler-methods
    title: Create Handler Methods for Automated Tests
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testrunner-codeunits
    title: Create Test Runner Codeunits in AL
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-performance-toolkit
    title: Performance Toolkit extension
    date: "2024-02-21"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-codeunits-and-test-methods
    title: Test Codeunits and Test Methods in AL
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-pages
    title: Test Pages for Automated Business Central Tests
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-application
    title: Testing the application overview
    date: "2025-09-30"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-application-example-purchase-invoice-discounts
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-test
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-creating-handler-methods
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testrunner-codeunits
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-performance-toolkit
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-codeunits-and-test-methods
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-pages
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-application
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/extension-lifecycle
  localizations: []
  videos:
    - video/5GoAzII20L0
    - video/6B6F38AswE8
    - video/9CW5mydS9Vs
    - video/Aqi8Uq2bQyI
    - video/EurgqGU1jG0
    - video/hNom9ZZuca0
    - video/JI9OpaBx0nk
    - video/KnyS6ZKI_2c
    - video/xr8C3c6WhOI
  posts:
    - post/dvlprlife-com/https-www-dvlprlife-com-2026-07-al-eventlens-0-1-6-the-handler-lens-and-a-fix-that-needed-fixing--1510616044
    - post/gerardorenteria-blog/11565
    - post/katson-com/5562
    - post/sshadows-dk/https-sshadows-dk-blog-your-tests-all-pass--ed8005b620
    - post/stefanmaron-com/https-stefanmaron-com-posts-al-runner-autonomous-agent-weekend--030ecee688
    - post/stefanmaron-com/https-stefanmaron-com-posts-al-runner-coverage-execute-and-a-guard-that-worked--6c4b521103
    - post/stefanmaron-com/https-stefanmaron-com-posts-al-runner-tests-against-cronus--822317b971
    - post/stefanmaron-com/https-stefanmaron-com-posts-al-runner-v2-emit-through-bc--e1f81e05ab
    - post/stefanmaron-com/https-stefanmaron-com-posts-weekly-recap-2026-08-14--fcd92522cc
    - post/thinkaboutit-be/8418
    - post/wingate365-com/https-blog-wingate365-com-2025-10-south-coast-summit-2025-ai-driven-page-html--8f5384bed0
  guidelines: []
  changes:
    - change/al-go/2343
    - change/al-go/2441
    - change/al-go/2457
    - change/al-go/2479
    - change/al-go/2485
    - change/bcapps/10055
    - change/bcapps/10065
    - change/bcapps/11637
    - change/bcapps/11654
    - change/bcapps/11712
    - change/bcapps/11747
    - change/bcapps/12325
    - change/bcapps/12463
    - change/bcapps/12557
    - change/bcapps/13558
    - change/bcapps/13622
    - change/bcapps/8924
    - change/bcapps/9293
    - change/bcquality/159
    - change/bcquality/280
    - change/bcquality/292
learn_toc_path:
  - Development
  - Extension lifecycle
  - Testing
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/extension-lifecycle
children: []
coverage:
  learn: 8
  code: 0
  video: 9
  blog: 11
  guideline: 0
bc_forms:
  - 149000
  - 149001
  - 149003
  - 149004
  - 149005
  - 149006
  - 149007
  - 149008
  - 149009
member_hash: 37eaacdc440725b9b1569176af3dedeec3ec255d2233b55eca64d7b9cf551080
narrative: generated
---

# Testing

> Testing for Business Central extensions: writing automated tests in AL with test codeunits, test methods, test pages, handler methods and test runners. It also covers the Performance Toolkit and Marketplace testing expectations. It answers how to build, run and structure tests.

Path: [Development](../../development.md) > [Extension lifecycle](../extension-lifecycle.md) > Testing · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section explains how to test Business Central extensions. It starts with an overview of application testing (test codeunits, test methods, test runner codeunits, test pages, UI handlers and the ASSERTERROR keyword), then goes into each building block in its own page.

Test codeunits and test methods are the core. Handler methods intercept UI interactions such as messages, confirmations, pages and reports so tests run without a user. Test pages simulate user actions on pages. Test runner codeunits run test codeunits unattended, with pre- and postprocessing and result logging. A worked example for purchase invoice discounts shows these pieces together with test libraries and GIVEN-WHEN-THEN notation.

Two pages cover wider concerns. The App Testing FAQ describes what to test before Marketplace submission (functional, version and region compatibility, upgrades). The Performance Toolkit extension helps ISVs and VARs simulate workloads and check performance regressions. Start with the overview, then the test codeunits page, and use the example as a template.

## Key points

- Test codeunits and test methods in AL use attributes such as TransactionModel and TestDataSource, and properties such as TestIsolation and TestHandlers. The page mentions runtime 16 and runtime 18.
- Handler methods (MessageHandler, ConfirmHandler, StrMenuHandler, PageHandler, ModalPageHandler, ReportHandler) replace user interaction in automated tests.
- Test pages simulate users: read or change fields, reach subpages, filter data, invoke actions and navigate records.
- Test runner codeunits use the TestRunner subtype with OnRun, OnBeforeTestRun and OnAfterTestRun triggers to run tests unattended and log results.
- The purchase invoice discount example uses Library - Random, Library - Purchase, the Assert codeunit and GIVEN-WHEN-THEN structure.
- The App Testing FAQ covers pre-Marketplace testing: functional tests, code coverage guidance, version and region compatibility, upgrade tests and Docker container testing.
- The Performance Toolkit supports test suite configuration, scenario definition, concurrent session simulation, baseline comparison, telemetry integration and Power BI reporting.

## Learn pages

- [Application Testing Example to Test Purchase Invoice Discounts](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-application-example-purchase-invoice-discounts): Example to demonstrate the application testing scenario.
  - In the observatory: [Codeunit 70 "Purch.-Calc.Discount"](../../../../objects/codeunit/70.md)
- [Business Central App Testing FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-test): Learn how to test Business Central Marketplace apps across releases and countries/regions, verify upgrade paths, and distinguish testing from validation.
- [Create Handler Methods for Automated Tests](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-creating-handler-methods): Create test codeunits, test methods, and test pages to test your application. To automate tests, create special handler methods for UI interactions.
- [Create Test Runner Codeunits in AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testrunner-codeunits): Learn how to create test runner codeunits in AL to manage the execution of test codeunits and integrate with test management or test reporting frameworks.
- [Performance Toolkit extension](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-performance-toolkit): Test your extensions for performance regressions during the development process for Business Central apps.
- [Test Codeunits and Test Methods in AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-codeunits-and-test-methods): Learn how to create test codeunits and test methods in AL, set the SubType property to Test, and use the different test method attributes in Business Central.
- [Test Pages for Automated Business Central Tests](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-pages): Use test pages in AL to automate Business Central page interactions, access fields and parts, filter records, invoke actions, and navigate data.
- [Testing the application overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-application): Learn about how to use automated tests in Business Central

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#2343 RunTests action](../../../../changes/al-go/2343.md) (code change): "RunTests action that runs tests with AlTool"
- [#2441 Skip test projects when determining release artifacts](../../../../changes/al-go/2441.md) (code change): "skip test projects when searching for release artifacts"
- [#2457 Fixing codeunit discovery on PowerShell 5 for RunTests action.](../../../../changes/al-go/2457.md) (code change): "Fixed codeunit discovery in the RunTests action that was failing on PowerShell"
- [#2479 Harden PR file validation and refresh E2E coverage](../../../../changes/al-go/2479.md) (code change): "PR file validation in VerifyPRChanges.ps1 is tightened. Regression cases are added"
- [#2485 Recognize Application Test Library dependencies](../../../../changes/al-go/2485.md) (code change): "Application Test Library is now detected as a valid test dependency"
- [#10055 Fix: migrating a document attachment deletes shared Tenant Media](../../../../changes/bcapps/10055.md) (code change): "Introduces three new unit tests verifying shared media protection"
- [#10065 [Quality Management] Quality Inspection User assignment fixes](../../../../changes/bcapps/10065.md) (code change): "Tests for user assignment added to the misc test codeunit"
- [#11637 [Master]- Create Documents on Recurring Billing ignores the Partner filter and fails when a vendor billing proposal exists](../../../../changes/bcapps/11637.md) (code change): "Create Documents on Recurring Billing now respects the Partner filter. New tests added"
- [#11654 Repair and re-enable Expense Agent permission and posted-history tests](../../../../changes/bcapps/11654.md) (code change): "Expense Agent tests were repaired and re-enabled. The fixes cover permission checks"
- [#11712 [Master] - Bug 624708: [Expense Management] Users sync - There should be a configuration wizard to ask if the Employees should be created behind if no match is found](../../../../changes/bcapps/11712.md) (code change): "Expense user synchronization gets new logic in the Expense User table. Tests were added"
- [#11747 [master][Subscription Billing] Sales-Explode BOM fails for foreign-currency customers](../../../../changes/bcapps/11747.md) (code change): "Fixed a Sales Line does not exist error when exploding an Assembly BOM. Added test coverage"
- [#12325 [Expense tests] Re-enable reviewed APIs and consolidate Expense fixes](../../../../changes/bcapps/12325.md) (code change): "Clean test codeunit execution is turned on"
- [#12463 Fix Email upgrade writing during no-transaction upgrade test](../../../../changes/bcapps/12463.md) (code change): "Email Installer no longer re-registers email tables based on allowed-table"
- [#12557 Implement first-party app authentication for Microsoft Fabric Export](../../../../changes/bcapps/12557.md) (code change): "tests are extended"
- [#13558 Add logging table management during installation and upgrade processes](../../../../changes/bcapps/13558.md) (code change): "Updates the existing tests to match"
- [#13622 [Main]- Edit in Excel insert fails on Price List Lines (Page 7001) — Unit of Measure Code validated before Product No. is set causing NavTestFieldException on Price Asset (Table 7003)](../../../../changes/bcapps/13622.md) (code change): "Added unit test UnitOfMeasureCodeOnInsertLineViaOData to verify the fix"
- [#8924 [QM] Fixed overflow runtime error](../../../../changes/bcapps/8924.md) (code change): "Adds a regression test in the miscellaneous QM tests codeunit"
- [#9293 [Bug][SubscriptionBilling] Process Usage Data Billing uses lines marked Processing Status = Error (currency mismatch)](../../../../changes/bcapps/9293.md) (code change): "Six new tests added covering the corrected behavior"
- [#159 3 AL/BC testing patterns from an external BC testing expert's blog (Luc van Vugt, fluxxus.nl)](../../../../changes/bcquality/159.md) (code change): "AL testing patterns from an external BC testing expert's blog"
- [#280 knowledge(testing): ExpectedError must identify the intended error](../../../../changes/bcquality/280.md) (code change): "ExpectedError must identify the intended error. The testing knowledge article"
- [#292 Refactor review fixtures into article-local registrations](../../../../changes/bcquality/292.md) (code change): "Review fixtures can now be registered in article-local JSON files"
- [AL EventLens 0.1.6: the handler lens, and a fix that needed fixing](../../../../posts/dvlprlife-com/https-www-dvlprlife-com-2026-07-al-eventlens-0-1-6-the-handler-lens-and-a-fix-that-needed-fixing--1510616044.md) (community post): "Handler lens shows test usage counts above handler functions such as MessageHandler, ConfirmHandler and PageHandler"
- [AL Language extension for Microsoft Dynamics 365 Business Central version 16.2.1869542 (New version)](../../../../posts/gerardorenteria-blog/11565.md) (community post): "Testing enhancements enable HTTP request mocking with TestHttpRequestPolicy"
- [Copilots & Agents for BC #4: Trust, but Test](../../../../posts/katson-com/5562.md) (community post): "Testing copilots in Business Central requires a different approach than traditional AL code testing"
- [Your Tests All Pass. I Have Bad News.](../../../../posts/sshadows-dk/https-sshadows-dk-blog-your-tests-all-pass--ed8005b620.md) (community post): "Mutation testing is a technique that validates test quality by intentionally breaking code"
- [AL Runner: A Weekend of Autonomous Agents, a Windows Cross-Check, and 59% of Microsoft's Tests Passing](../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-al-runner-autonomous-agent-weekend--030ecee688.md) (community post): "Microsoft BaseApp tests now passes 59.2%, and a hang was traced"
- [AL Runner v2.2 and v2.3: Coverage, Quick Scripts, and a Watch Mode You Can Trust](../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-al-runner-coverage-execute-and-a-guard-that-worked--6c4b521103.md) (community post): "Watch mode now waits until file changes settle instead of a fixed"
- [AL Runner: Testing Against Real Cronus Data, Debugging Restored, and Mutation-Ready Coverage](../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-al-runner-tests-against-cronus--822317b971.md) (community post): "breakpoint debugging via a Debug Adapter Protocol server, per-test coverage for mutation"
- [AL Runner v2: What Feedback Told Me v1 Was Missing](../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-al-runner-v2-emit-through-bc--e1f81e05ab.md) (community post): "enables integration testing against real Microsoft and third-party dependencies"
- [Weekly Recap: August 7-14](../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-weekly-recap-2026-08-14--fcd92522cc.md) (community post): "AL Runner shipped 85 PRs fixing emulation-to-real-BC divergences in rename propagation"
- [Business Central 29: What’s New in Page Scripting?](../../../../posts/thinkaboutit-be/8418.md) (community post): "Page Scripting integrates with CI/CD pipelines and complements AL automated tests"
- [South Coast Summit 2025 - AI-Driven Page Scripting: Practical Use Cases for Dynamics 365](../../../../posts/wingate365-com/https-blog-wingate365-com-2025-10-south-coast-summit-2025-ai-driven-page-html--8f5384bed0.md) (community post): "structured approach to using AI for creating and scaling page scripting test automation"
- [What's New: Run Page Scripts in CICD Pipelines (2024 release wave 2)](../../../../videos/5GoAzII20L0.md) (video): "Page scripting; automated testing; ci/cd pipelines"
- [What's Next: AL-Go for GitHub (2025 release wave 1)](../../../../videos/6B6F38AswE8.md) (video): "AL-Go for GitHub security indirect templates nuget testing devops"
- [Microsoft presents: Tests, dependencies, runners and evals for BC applications](../../../../videos/9CW5mydS9Vs.md) (video): "deterministic testing; propagated dependencies; application test library"
- [What's new in Page Scripting (2026 release wave 2)](../../../../videos/Aqi8Uq2bQyI.md) (video): "user acceptance testing; test recording; localization"
- [20260504 - Super fast tests covering 100% of your code](../../../../videos/EurgqGU1jG0.md) (video): "automated testing; code coverage; interfaces; al development"
- [What's new: Testability Enhancements (2026 release wave 2)](../../../../videos/hNom9ZZuca0.md) (video): "Data-driven Testing in AL"
- [Introducing: How to Mock Outbound Http Calls for Easier Testing (2025 release wave 1)](../../../../videos/JI9OpaBx0nk.md) (video): "outbound http testing; mocking; http client handler; al test"
- [What's New: Page Scripting Enhancements (2025 release wave 2)](../../../../videos/KnyS6ZKI_2c.md) (video): "page scripting; user acceptance testing; recording enhancements"
- [What's New : AL-Go for GitHub on Quality and Testability (2025 release wave 1)](../../../../videos/xr8C3c6WhOI.md) (video): "Page Scripting Tests in AL-Go Workflow"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

Learn also names 9 objects with no object page: page/149000, page/149001, page/149003, page/149004, page/149005, page/149006, page/149007, page/149008, page/149009.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
