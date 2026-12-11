---
id: guideline/microsoft/knowledge/projects/carry-document-fields-to-job-journal-line-on-every-source-path
type: guideline
title: Carry document fields to the project journal line on every source path
summary: "Project ledger entries are posted from Job Journal Line, but most of those lines are not typed by a user in a project journal. Codeunit Job Transfer Line builds them from other records, field by field, and raises an event at the end of each copy:"
tier: official
language: en
tags:
  - job-journal-line
  - job-transfer-line
  - frompurchaselinetojnlline
  - onafterfrompurchaselinetojnlline
  - onafterfromplanninglinetojnlline
  - onafterfromplanningsaleslinetojnlline
  - onafterfromgenjnllinetojnlline
  - job-post-line
  - project
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-11T00:15:48.880Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: da07b6f70941dc4882ed4228e9cbaa72de396cf4
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-document-fields-to-job-journal-line-on-every-source-path.md
    title: "microsoft/BCQuality: Carry document fields to the project journal line on every source path"
    date: "2026-12-08"
    commit: f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7
    t: null
    quote: null
links:
  learn: []
  objects: []
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
  changes:
    - change/bcquality/297
  related:
    - to: object/table/210
      title: table 210 "Job Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1004
      title: codeunit 1004 "Job Transfer Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1001
      title: codeunit 1001 "Job Post-Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/projects/carry-document-fields-to-job-journal-line-on-every-source-path.md
layer: microsoft
kind: rule
domain: projects
bc_version:
  - all
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - PostJobOnPurchaseLine
  - FromPurchaseLineToJnlLine
  - OnAfterFromPurchaseLineToJnlLine
  - FromPlanningLineToJnlLine
  - OnAfterFromPlanningLineToJnlLine
  - FromPlanningSalesLineToJnlLine
  - OnAfterFromPlanningSalesLineToJnlLine
  - FromGenJnlLineToJnlLine
  - OnAfterFromGenJnlLineToJnlLine
  - OnAfterFromJnlLineToLedgEntry
---

# Carry document fields to the project journal line on every source path

> Project ledger entries are posted from Job Journal Line, but most of those lines are not typed by a user in a project journal. Codeunit Job Transfer Line builds them from other records, field by field, and raises an event at the end of each copy:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-document-fields-to-job-journal-line-on-every-source-path.md) · microsoft layer · projects · BC all · tier official · derived

## Description

Project ledger entries are posted from `Job Journal Line`, but most of those lines are not typed by a user in a project journal. Codeunit `Job Transfer Line` builds them from other records, field by field, and raises an event at the end of each copy:

| Source | Procedure | Event |
| --- | --- | --- |
| Purchase line posted with a project (`Job Post-Line`.`PostJobOnPurchaseLine`) | `FromPurchaseLineToJnlLine` | `OnAfterFromPurchaseLineToJnlLine` |
| Project planning line | `FromPlanningLineToJnlLine` | `OnAfterFromPlanningLineToJnlLine` |
| Planning line invoiced through a sales document | `FromPlanningSalesLineToJnlLine` | `OnAfterFromPlanningSalesLineToJnlLine` |
| General journal line with a project | `FromGenJnlLineToJnlLine` | `OnAfterFromGenJnlLineToJnlLine` |

A field that exists only on the project journal is therefore empty for usage posted from a purchase invoice, and for every other generated line.

## Best Practice

Decide in the design which sources must carry the value, then subscribe to the matching `Job Transfer Line` events to copy it onto the project journal line. From there one subscriber to `OnAfterFromJnlLineToLedgEntry` carries it to the ledger; see [carry project journal fields to the project ledger](carry-job-journal-fields-to-job-ledger-through-job-transfer-line.md).

Purchase lines charged to a project are the most common miss: the purchase invoice posts the vendor and item side, and `Job Post-Line` then builds a separate project journal line for the project usage. For the purchase side of the same document, see carry purchase fields to the vendor ledger.

See sample: [`carry-document-fields-to-job-journal-line-on-every-source-path.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-document-fields-to-job-journal-line-on-every-source-path.good.al).

## Anti Pattern

Design the field only on the project journal page and the project ledger, assuming all project usage is entered in project journals. Usage posted from purchase invoices or invoiced from planning lines then reaches the ledger without the value, and nobody notices until a report filters on it.

See sample: [`carry-document-fields-to-job-journal-line-on-every-source-path.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-document-fields-to-job-journal-line-on-every-source-path.bad.al).

## References

- [Job Transfer Line, From... procedures and their events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Journal/JobTransferLine.Codeunit.al).
- [Job Post-Line, PostJobOnPurchaseLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Posting/JobPostLine.Codeunit.al).
- [Purch. Post Invoice, project usage posted per purchase line](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Posting/PurchPostInvoice.Codeunit.al).

## Examples

- [Good: carry-document-fields-to-job-journal-line-on-every-source-path.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-document-fields-to-job-journal-line-on-every-source-path.good.al)
- [Bad: carry-document-fields-to-job-journal-line-on-every-source-path.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-document-fields-to-job-journal-line-on-every-source-path.bad.al)

## Names

- [table 210 "Job Journal Line"](../../../../objects/table/210.md) (possibly related: a code span names it)
- [codeunit 1004 "Job Transfer Line"](../../../../objects/codeunit/1004.md) (possibly related: a code span names it)
- [codeunit 1001 "Job Post-Line"](../../../../objects/codeunit/1001.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
