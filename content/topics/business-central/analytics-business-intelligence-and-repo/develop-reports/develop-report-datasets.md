---
id: topic/business-central/analytics-business-intelligence-and-repo/develop-reports/develop-report-datasets
type: topic
title: Develop report datasets
summary: "Report dataset development in Business Central: the reports overview (datasets, layouts, request pages, report extensions) and a performance guide for AL developers. It answers questions about how reports are built and how to keep AL code, pages and data access fast."
tier: official
language: en
system: reporting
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
  input_hash: 2ee964cf8e3e2d58f90469d563be8f7cd10401b455356157c815d94f4607f94a
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/performance/performance-developer
    title: Performance Articles for AL Developers
    date: "2026-09-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports
    title: Reports overview
    date: "2023-12-05"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/performance/performance-developer
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports
  objects: []
  features: []
  topics:
    - topic/business-central/analytics-business-intelligence-and-repo/develop-reports
  localizations: []
  videos: []
  posts:
    - post/yzhums-com/76367
  guidelines: []
  changes:
    - change/bcquality/230
learn_toc_path:
  - Analytics, business intelligence, and reporting
  - Develop reports
  - Develop report datasets
toc_file: business-central/TOC.md
parent: topic/business-central/analytics-business-intelligence-and-repo/develop-reports
children: []
coverage:
  learn: 2
  code: 0
  video: 0
  blog: 1
  guideline: 0
bc_forms: []
member_hash: 5ca3e133e33abdc1442938051f313b20bcb39e9766f705756fb12e441cdfd578
narrative: generated
---

# Develop report datasets

> Report dataset development in Business Central: the reports overview (datasets, layouts, request pages, report extensions) and a performance guide for AL developers. It answers questions about how reports are built and how to keep AL code, pages and data access fast.

Path: [Analytics, business intelligence, and reporting](../../analytics-business-intelligence-and-repo.md) > [Develop reports](../develop-reports.md) > Develop report datasets · tier official · system reporting · narrative **unreviewed** (model text not yet checked)

## Overview

This section is for AL developers who build reports and need them to perform well. It has two pages and no subtopics.

Reports overview is the starting point. It explains how to create reports for printing, displaying, and processing data. A report combines a dataset, a layout and a request page. Layouts can be Excel, Word or RDL. The page also covers report extensions and discoverability.

Performance Articles for AL Developers is the follow-up. It covers efficient page and web service design, AL patterns, data access optimization and testing. Read the overview first to understand how a report is built. Then use the performance guide to tune the dataset and the data access behind it.

## Key points

- Reports can print, display or process data, and are built from a dataset, a layout and a request page.
- Layout options named are visual layout design, Excel layouts, Word layouts and RDL layouts.
- Report extensions and discoverability are covered in the reports overview.
- The performance guide covers efficient page and web service design, AL patterns, data access optimization and testing strategies.
- Data access techniques named include partial records, set-based methods, columnstore indexes, SIFT indexes and Read Scale-Out.
- Page background tasks are listed as a performance technique.
- The performance guide references changes from 2019 release wave 1, 2021 release wave 2, 2023 release wave 1 and 2023 release wave 2.

## Learn pages

- [Performance Articles for AL Developers](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/performance/performance-developer): Learn how to write efficient AL code, pages, reports, and web services, and use tools like the AL Profiler to improve performance in Business Central.
  - In the observatory: [Page 2610 "Feature Management"](../../../../objects/page/2610.md), [Page 9511 "Database Locks"](../../../../objects/page/9511.md)
- [Reports overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reports): Use reports to display information from database to structure and summarize information and print documents, such as invoices.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#230 Knowledge: report layouts and dataset contract, query join and grouping defaults](../../../../changes/bcquality/230.md) (code change): "Report dataset column names are a contract with Excel Data sheets"
- [Business Central 2026 release wave 2 (BC29): Reduce complexity of report datasets (Company information dataitem in Word layouts)](../../../../posts/yzhums-com/76367.md) (community post): "reduces developer effort and standardizes company information use across layouts"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
