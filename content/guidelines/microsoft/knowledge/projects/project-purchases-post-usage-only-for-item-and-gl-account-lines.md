---
id: guideline/microsoft/knowledge/projects/project-purchases-post-usage-only-for-item-and-gl-account-lines
type: guideline
title: Project purchases post usage only for item and G/L account lines
summary: "A purchase line with a project number posts two things: the purchase itself, and project usage through a separate Job Journal Line. Codeunit Job Post-Line.PostJobOnPurchaseLine builds that line with Job Transfer Line.FromPurchaseLineToJnlLine, which ends with OnAfterFromPurchaseLineToJnlLine."
tier: official
language: en
tags:
  - purchase-line
  - job-post-line
  - postjobonpurchaseline
  - frompurchaselinetojnlline
  - postjobpurchaselines
  - res-jnl-post-line
  - res-ledger-entry
  - onaftercopyresjnllinefrompurchaseline
  - onbeforeresledgentryinsert
  - project-usage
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
  input_hash: f65a89f5946e0cc00bf7652019f5cf791712fb8a
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/project-purchases-post-usage-only-for-item-and-gl-account-lines.md
    title: "microsoft/BCQuality: Project purchases post usage only for item and G/L account lines"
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
    - to: object/codeunit/1001
      title: codeunit 1001 "Job Post-Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1004
      title: codeunit 1004 "Job Transfer Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/15
      title: table 15 "G/L Account"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/90
      title: codeunit 90 "Purch.-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1012
      title: codeunit 1012 "Job Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/169
      title: table 169 "Job Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/207
      title: table 207 "Res. Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/212
      title: codeunit 212 "Res. Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/203
      title: table 203 "Res. Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/projects/project-purchases-post-usage-only-for-item-and-gl-account-lines.md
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
  - PostJobPurchaseLines
  - OnPostJobPurchaseLinesOnBeforeJobJnlPostLine
  - CreateJobLedgEntry
  - OnAfterFromJnlLineToLedgEntry
  - OnAfterCopyResJnlLineFromPurchaseHeader
  - OnAfterCopyResJnlLineFromPurchaseLine
  - CopyFromResJnlLine
  - OnAfterCopyFromResJnlLine
  - OnBeforeResLedgEntryInsert
---

# Project purchases post usage only for item and G/L account lines

> A purchase line with a project number posts two things: the purchase itself, and project usage through a separate Job Journal Line. Codeunit Job Post-Line.PostJobOnPurchaseLine builds that line with Job Transfer Line.FromPurchaseLineToJnlLine, which ends with OnAfterFromPurchaseLineToJnlLine.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/project-purchases-post-usage-only-for-item-and-gl-account-lines.md) · microsoft layer · projects · BC all · tier official · derived

## Description

A purchase line with a project number posts two things: the purchase itself, and project usage through a separate `Job Journal Line`. Codeunit `Job Post-Line`.`PostJobOnPurchaseLine` builds that line with `Job Transfer Line`.`FromPurchaseLineToJnlLine`, which ends with `OnAfterFromPurchaseLineToJnlLine`. It handles only purchase lines of type `Item` or `G/L Account`. For any other type it exits, and `Purch.-Post` never prepares a project line for it either.

The two supported types post at different moments:

- `Item`: the project journal line gets `Job Posting Only` set and is posted at once by `Job Jnl.-Post Line`. The purchase posting itself posts the item entries, so the project line adds no second item entry.
- `G/L Account`: the project journal line is held in a temporary table. `PostJobPurchaseLines` posts it after the G/L entries exist and passes the G/L entry number. The event `OnPostJobPurchaseLinesOnBeforeJobJnlPostLine` runs just before.

Both reach `Job Ledger Entry` through `CreateJobLedgEntry` and `OnAfterFromJnlLineToLedgEntry`.

Standard `Purchase Line.Validate("Job No.")` rejects assigning a project to a `Resource` line. Bypassing that validation does not make the line eligible for project usage: if the line reaches the Resource posting path, `Purch.-Post` builds a `Res. Journal Line` with `CopyFrom(PurchaseHeader)` and `CopyFrom(PurchaseLine)`. Their events are `OnAfterCopyResJnlLineFromPurchaseHeader` and `OnAfterCopyResJnlLineFromPurchaseLine`. The line has entry type `Purchase` and is posted only when `Qty. to Invoice` is not zero. The copy does not set `Job No.`, and no project journal line is created.

Codeunit 212 `Res. Jnl.-Post Line` creates every `Res. Ledger Entry` the same way, whatever the source. It calls `CopyFromResJnlLine`, which assigns named fields and raises `OnAfterCopyFromResJnlLine`. For `Sale` entries it then reverses the sign of quantity, cost and price. It raises `OnBeforeResLedgEntryInsert(var ResLedgerEntry; ResJournalLine)` just before the insert.

## Best Practice

For a custom purchase line value that must reach the project ledger, add the field to `Job Journal Line` and `Job Ledger Entry`. Copy it in `OnAfterFromPurchaseLineToJnlLine`, then in `OnAfterFromJnlLineToLedgEntry`. One subscriber pair covers item and G/L account lines, and the value is set before the deferred G/L account lines are posted. Other sources of project journal lines are listed in [carry document fields to the project journal line](carry-document-fields-to-job-journal-line-on-every-source-path.md). The ledger hop is described in [carry project journal fields to the project ledger](carry-job-journal-fields-to-job-ledger-through-job-transfer-line.md).

When project cost comes from a purchase, design it as an item or G/L account line with the project. Post resource time through a project journal resource line, which posts both the resource and the project ledger. For a value on resource ledger entries, add it to `Res. Journal Line` and `Res. Ledger Entry`. Copy it in the event of each source, such as `OnAfterCopyResJnlLineFromPurchaseLine`, then in `OnAfterCopyFromResJnlLine`. Read signed amounts in `OnBeforeResLedgEntryInsert`, after the sign change.

See sample: [`project-purchases-post-usage-only-for-item-and-gl-account-lines.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/project-purchases-post-usage-only-for-item-and-gl-account-lines.good.al).

## Anti Pattern

Add the field to `Purchase Line` and `Job Ledger Entry` with the same number and expect it to arrive. Every hop copies named fields, so it stays empty. Or expect a Resource purchase line with a project number to post project usage. The sample fails at standard field validation; bypassing it still does not select the project usage posting path.

See sample: [`project-purchases-post-usage-only-for-item-and-gl-account-lines.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/project-purchases-post-usage-only-for-item-and-gl-account-lines.bad.al).

## References

- [Purchase Line: Job No. validation and VerifyLineTypeForJob](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Document/PurchaseLine.Table.al).
- [Job Post-Line: PostJobOnPurchaseLine and PostJobPurchaseLines](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Posting/JobPostLine.Codeunit.al).
- [Job Transfer Line: FromPurchaseLineToJnlLine and FromJnlLineToLedgEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Journal/JobTransferLine.Codeunit.al).
- [Purch.-Post: PostResourceLine, PostResJnlLine and project line preparation](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Posting/PurchPost.Codeunit.al).
- [Res. Journal Line: CopyFrom purchase header and line](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Resources/Journal/ResJournalLine.Table.al).
- [Res. Jnl.-Post Line, resource ledger insert](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Resources/Journal/ResJnlPostLine.Codeunit.al).
- [Res. Ledger Entry: CopyFromResJnlLine and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Resources/Ledger/ResLedgerEntry.Table.al).

## Examples

- [Good: project-purchases-post-usage-only-for-item-and-gl-account-lines.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/project-purchases-post-usage-only-for-item-and-gl-account-lines.good.al)
- [Bad: project-purchases-post-usage-only-for-item-and-gl-account-lines.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/project-purchases-post-usage-only-for-item-and-gl-account-lines.bad.al)

## Names

- [table 210 "Job Journal Line"](../../../../objects/table/210.md) (possibly related: a code span names it)
- [codeunit 1001 "Job Post-Line"](../../../../objects/codeunit/1001.md) (possibly related: a code span names it)
- [codeunit 1004 "Job Transfer Line"](../../../../objects/codeunit/1004.md) (possibly related: a code span names it)
- [table 15 "G/L Account"](../../../../objects/table/15.md) (possibly related: a code span names it)
- [codeunit 90 "Purch.-Post"](../../../../objects/codeunit/90.md) (possibly related: a code span names it)
- [codeunit 1012 "Job Jnl.-Post Line"](../../../../objects/codeunit/1012.md) (possibly related: a code span names it)
- [table 169 "Job Ledger Entry"](../../../../objects/table/169.md) (possibly related: a code span names it)
- [table 207 "Res. Journal Line"](../../../../objects/table/207.md) (possibly related: a code span names it)
- [codeunit 212 "Res. Jnl.-Post Line"](../../../../objects/codeunit/212.md) (possibly related: a code span names it)
- [table 203 "Res. Ledger Entry"](../../../../objects/table/203.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
