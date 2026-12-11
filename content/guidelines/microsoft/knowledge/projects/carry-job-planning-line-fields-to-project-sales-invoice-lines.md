---
id: guideline/microsoft/knowledge/projects/carry-job-planning-line-fields-to-project-sales-invoice-lines
type: guideline
title: Carry project planning line fields to the sales invoice lines it creates
summary: Codeunit Job Create-Invoice turns billable Job Planning Line records into sales invoice or credit memo lines. Both entry points, CreateSalesInvoiceLines (from planning lines) and CreateSalesInvoiceJobTask (from report Job Create Sales Invoice), call the same CreateSalesLine procedure.
tier: official
language: en
tags:
  - job-create-invoice
  - job-planning-line
  - job-planning-line-invoice
  - onbeforeinsertsalesline
  - createsalesline
  - job-contract-entry-no
  - postinvoicecontractline
  - project-invoicing
  - sales-line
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
  input_hash: 53c6a04095b5c5a6947aa20d9c56fc8c2bca6013
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-job-planning-line-fields-to-project-sales-invoice-lines.md
    title: "microsoft/BCQuality: Carry project planning line fields to the sales invoice lines it creates"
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
    - to: object/codeunit/1002
      title: codeunit 1002 "Job Create-Invoice"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1003
      title: table 1003 "Job Planning Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/1093
      title: report 1093 "Job Create Sales Invoice"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1022
      title: table 1022 "Job Planning Line Invoice"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/80
      title: codeunit 80 "Sales-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1004
      title: codeunit 1004 "Job Transfer Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/projects/carry-job-planning-line-fields-to-project-sales-invoice-lines.md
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
  - CreateSalesInvoiceLines
  - CreateSalesInvoiceJobTask
  - CreateSalesLine
  - OnAfterCreateSalesLine
  - PostJobContractLine
  - OnBeforeInsertSalesLine
  - JobPlanningLine
  - SalesLine
  - TransferFields
  - OnCreateSalesInvoiceLinesOnBeforeJobPlanningLineInvoiceInsert
  - OnCreateSalesInvoiceJobTaskOnBeforeJobPlanningLineInvoiceInsert
  - OnAfterCreateSalesInvoiceLines
  - PostInvoiceContractLine
---

# Carry project planning line fields to the sales invoice lines it creates

> Codeunit Job Create-Invoice turns billable Job Planning Line records into sales invoice or credit memo lines. Both entry points, CreateSalesInvoiceLines (from planning lines) and CreateSalesInvoiceJobTask (from report Job Create Sales Invoice), call the same CreateSalesLine procedure.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-job-planning-line-fields-to-project-sales-invoice-lines.md) · microsoft layer · projects · BC all · tier official · derived

## Description

Codeunit `Job Create-Invoice` turns billable `Job Planning Line` records into sales invoice or credit memo lines. Both entry points, `CreateSalesInvoiceLines` (from planning lines) and `CreateSalesInvoiceJobTask` (from report `Job Create Sales Invoice`), call the same `CreateSalesLine` procedure. `CreateSalesLine` builds the `Sales Line` field by field with `Validate`, so a custom planning line field is not carried.

`CreateSalesLine` raises `OnBeforeInsertSalesLine(SalesLine, SalesHeader, Job, JobPlanningLine, JobInvCurrency)` just before `SalesLine.Insert(true)`. It ends with `OnAfterCreateSalesLine`, which runs after the insert.

The link between the two documents is not the job number. `CreateSalesLine` validates `Sales Line."Job Contract Entry No."` with the planning line's `Job Contract Entry No.`. For each line it also inserts a `Job Planning Line Invoice` row with the job, task, planning line, document and sales line numbers.

When the invoice is posted, `Sales-Post` runs `PostJobContractLine` only when `Job Contract Entry No.` is not zero. `Job Post-Line.PostInvoiceContractLine` finds the planning line by that number, renames the `Job Planning Line Invoice` row to `Posted Invoice` or `Posted Credit Memo` with the posted number, and sets the invoiced date and amounts. It then posts a `Sale` project ledger entry through `Job Transfer Line.FromPlanningSalesLineToJnlLine`.

## Best Practice

Add the field to `Sales Line` and subscribe to `OnBeforeInsertSalesLine` on `Job Create-Invoice`. Copy the value from `JobPlanningLine` to `SalesLine` there, so it is part of the insert and needs no extra write. One subscriber covers both entry points.

When posted documents or the project ledger need the value, keep following the path. Sales line fields reach posted invoice lines by `TransferFields`. The project ledger `Sale` entry is built by `Job Transfer Line`; see [carry document fields to the project journal line](carry-document-fields-to-job-journal-line-on-every-source-path.md).

To store extra data on the `Job Planning Line Invoice` link, use `OnCreateSalesInvoiceLinesOnBeforeJobPlanningLineInvoiceInsert` and `OnCreateSalesInvoiceJobTaskOnBeforeJobPlanningLineInvoiceInsert`. They are two events, one for each entry point.

See sample: [`carry-job-planning-line-fields-to-project-sales-invoice-lines.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-job-planning-line-fields-to-project-sales-invoice-lines.good.al).

## Anti Pattern

Subscribe to `OnAfterCreateSalesInvoiceLines`, loop over the new sales lines and find "the" planning line by `Job No.` and `Job Task No.`. A task usually has several planning lines, so the wrong value is copied, and every line costs an extra `Modify`.

Creating project invoice lines in custom code with only `Job No.` and `Job Task No.` set is the same mistake on a bigger scale. Without `Job Contract Entry No.` the posting never calls `PostInvoiceContractLine`. No `Job Planning Line Invoice` row is updated, and no `Sale` project ledger entry is posted.

See sample: [`carry-job-planning-line-fields-to-project-sales-invoice-lines.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-job-planning-line-fields-to-project-sales-invoice-lines.bad.al).

## References

- [Job Create-Invoice: CreateSalesInvoiceLines, CreateSalesInvoiceJobTask, CreateSalesLine and their events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Planning/JobCreateInvoice.Codeunit.al).
- [Job Planning Line Invoice table](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Planning/JobPlanningLineInvoice.Table.al).
- [Job Post-Line: PostInvoiceContractLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Posting/JobPostLine.Codeunit.al).
- [Sales-Post: PostJobContractLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Posting/SalesPost.Codeunit.al).

## Examples

- [Good: carry-job-planning-line-fields-to-project-sales-invoice-lines.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-job-planning-line-fields-to-project-sales-invoice-lines.good.al)
- [Bad: carry-job-planning-line-fields-to-project-sales-invoice-lines.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-job-planning-line-fields-to-project-sales-invoice-lines.bad.al)

## Names

- [codeunit 1002 "Job Create-Invoice"](../../../../objects/codeunit/1002.md) (possibly related: a code span names it)
- [table 1003 "Job Planning Line"](../../../../objects/table/1003.md) (possibly related: a code span names it)
- [report 1093 "Job Create Sales Invoice"](../../../../objects/report/1093.md) (possibly related: a code span names it)
- [table 1022 "Job Planning Line Invoice"](../../../../objects/table/1022.md) (possibly related: a code span names it)
- [codeunit 80 "Sales-Post"](../../../../objects/codeunit/80.md) (possibly related: a code span names it)
- [codeunit 1004 "Job Transfer Line"](../../../../objects/codeunit/1004.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
