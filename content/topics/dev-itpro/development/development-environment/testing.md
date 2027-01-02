---
id: topic/dev-itpro/development/development-environment/testing
type: topic
title: Testing
summary: Testing in Business Central development covers writing AL test codeunits, test methods, handlers, test pages and test runners, plus running tests in VS Code, mocking HttpClient calls, performance testing, and page scripting for acceptance tests. It answers how to build, run and structure automated tests and what Marketplace apps should test.
tier: official
language: en
system: administration
review:
  state: reviewed
  by: opus
  at: "2027-01-02T00:33:10.100Z"
  flags: []
generated:
  at: "2027-01-02T00:33:12.258Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 657bc3da637524890f494dac761d9d3e65791219319fc90c8a712f2c02f038f6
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-httpclient-mock-outbound-calls
    title: Mock outbound HttpClient web service calls during testing
    date: "2025-03-17"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-explorer-vscode
    title: Run AL Tests in Visual Studio Code
    date: "2026-03-05"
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
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-scripting
    title: Use the page scripting tool for acceptance testing
    date: "2026-09-23"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-application-example-purchase-invoice-discounts
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-test
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-creating-handler-methods
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testrunner-codeunits
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-httpclient-mock-outbound-calls
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-performance-toolkit
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-explorer-vscode
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-codeunits-and-test-methods
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-pages
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-application
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-scripting
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/development-environment
  localizations: []
  videos:
    - video/B8cWQGwajwQ
    - video/Yy5km7Ml0_0
  posts:
    - post/kine-cz/https-blog-kine-cz-posts-bcdevelopmentserie-02b--0078d7faba
    - post/yzhums-com/67705
  guidelines: []
learn_toc_path:
  - Development
  - Development environment
  - Testing
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/development-environment
children: []
coverage:
  learn: 11
  code: 0
  video: 2
  blog: 2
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
member_hash: fd16969a532538bd4b44aa2294f4195b5149dbf1b668b52ea8bd175ca8a159e0
narrative: generated
---

# Testing

> Testing in Business Central development covers writing AL test codeunits, test methods, handlers, test pages and test runners, plus running tests in VS Code, mocking HttpClient calls, performance testing, and page scripting for acceptance tests. It answers how to build, run and structure automated tests and what Marketplace apps should test.

Path: [Development](../../development.md) > [Development environment](../development-environment.md) > Testing · tier official · system administration · narrative reviewed (checked by Opus)

## Overview

This section explains how to test Business Central code and apps. It starts with an overview of application testing: test codeunits, test methods, test pages, UI handlers, test runner codeunits and the ASSERTERROR keyword. The overview is the best starting point.

Detailed pages cover each building block. Test codeunits and methods define attributes and isolation. Handler methods intercept messages, confirmations, pages and reports. Test pages simulate user interaction. Test runner codeunits manage unattended runs. An example page shows purchase invoice discount tests using test libraries and GIVEN-WHEN-THEN notation.

Other pages cover running and extending tests. These include running AL tests in Visual Studio Code with Test Explorer, mocking outbound HttpClient calls (on-premises only), the Performance Toolkit extension for workload and regression testing, and the page scripting tool for recorded acceptance tests. The App Testing FAQ describes what to test before Marketplace submission.

## Key points

- Test codeunits and test methods use attributes such as TransactionModel and TestDataSource, and properties such as TestIsolation and TestHandlers.
- Handler methods (MessageHandler, ConfirmHandler, StrMenuHandler, PageHandler, ModalPageHandler, ReportHandler) replace user interaction in automated tests.
- Test pages let tests open pages, read or set fields, filter data, invoke actions and navigate records.
- Test runner codeunits use the TestRunner subtype with OnRun, OnBeforeTestRun and OnAfterTestRun triggers for unattended runs and result logging.
- Test Explorer in VS Code discovers and runs AL tests with run profiles, code coverage and debugger integration (version 28.0, 2026 release wave 1).
- HttpClient mocking uses HttpClientHandler and HandlerFunctions attributes and TestHttpRequestPolicy, and is available on-premises only.
- The Performance Toolkit extension lets ISVs and VARs simulate concurrent sessions, compare to baselines, and report through telemetry and Power BI.
- The page scripting tool records and replays web client interactions for acceptance testing, and bc-replay runs them in pipelines.

## Learn pages

- [Application Testing Example to Test Purchase Invoice Discounts](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-application-example-purchase-invoice-discounts): Example to demonstrate the application testing scenario.
  - In the observatory: [Codeunit 70 "Purch.-Calc.Discount"](../../../../objects/codeunit/70.md)
- [Business Central App Testing FAQ](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/app-faq-test): Learn how to test Business Central Marketplace apps across releases and countries/regions, verify upgrade paths, and distinguish testing from validation.
- [Create Handler Methods for Automated Tests](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-creating-handler-methods): Create test codeunits, test methods, and test pages to test your application. To automate tests, create special handler methods for UI interactions.
- [Create Test Runner Codeunits in AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testrunner-codeunits): Learn how to create test runner codeunits in AL to manage the execution of test codeunits and integrate with test management or test reporting frameworks.
- [Mock outbound HttpClient web service calls during testing](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-httpclient-mock-outbound-calls): Learn about how to test HttpClient web calls to external services without invoking the live/actual/remote service.
- [Performance Toolkit extension](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-performance-toolkit): Test your extensions for performance regressions during the development process for Business Central apps.
- [Run AL Tests in Visual Studio Code](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-explorer-vscode): Learn how to use the Test Explorer in Visual Studio Code to discover and run AL tests for Business Central directly from the IDE.
- [Test Codeunits and Test Methods in AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-test-codeunits-and-test-methods): Learn how to create test codeunits and test methods in AL, set the SubType property to Test, and use the different test method attributes in Business Central.
- [Test Pages for Automated Business Central Tests](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-pages): Use test pages in AL to automate Business Central page interactions, access fields and parts, filter records, invoke actions, and navigate data.
- [Testing the application overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-testing-application): Learn about how to use automated tests in Business Central
- [Use the page scripting tool for acceptance testing](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-scripting): Learn how to record, edit, replay, and automate page scripts in Business Central to validate business processes and user acceptance tests.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Business Central Development Serie - Part 2b: AI for BC Development — The Knowledge Gap That Ships to Production](../../../../posts/kine-cz/https-blog-kine-cz-posts-bcdevelopmentserie-02b--0078d7faba.md) (community post): "AI is fine for proofs of concept, learning, low-risk changes and experienced teams with guardrails"
- [Business Central 2025 wave 2 (BC27): Record and edit easier with enhanced page scripting tool](../../../../posts/yzhums-com/67705.md) (community post): "These features make user acceptance testing easier by allowing consultants and stakeholders"
- [In Preview: User Acceptance Testing with the Page Scripting Tool (2024 release wave 1)](../../../../videos/B8cWQGwajwQ.md) (video): "user acceptance testing; page scripting tool; script recording and playback"
- [Business Central Under the Hood 9: The Engineering Systems Powering Business Central Development](../../../../videos/Yy5km7Ml0_0.md) (video): "Automated testing; build branches; test coverage; pull request validation"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

Learn also names 9 objects with no object page: page/149000, page/149001, page/149003, page/149004, page/149005, page/149006, page/149007, page/149008, page/149009.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
