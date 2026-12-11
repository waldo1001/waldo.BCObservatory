---
id: guideline/microsoft/knowledge/projects/carry-time-sheet-fields-to-job-journal-through-suggest-lines
type: guideline
title: Carry time sheet fields to the project journal through Suggest Job Jnl. Lines
summary: Approved project hours reach the project ledger through the project journal. The action Suggest Lines from Time Sheets on the project journal runs report 952 Suggest Job Jnl. Lines.
tier: official
language: en
tags:
  - time-sheet-line
  - time-sheet-detail
  - job-journal-line
  - suggest-job-jnl-lines
  - onaftertransfertimesheetdetailtojobjnlline
  - suggest-lines-from-time-sheets
  - job-ledger-entry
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
  input_hash: a07d9df78d47e6fe13e7da17f31f8551a03edc1a
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-time-sheet-fields-to-job-journal-through-suggest-lines.md
    title: "microsoft/BCQuality: Carry time sheet fields to the project journal through Suggest Job Jnl. Lines"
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
    - to: object/report/952
      title: report 952 "Suggest Job Jnl. Lines"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/951
      title: table 951 "Time Sheet Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/952
      title: table 952 "Time Sheet Detail"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/210
      title: table 210 "Job Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/950
      title: table 950 "Time Sheet Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1004
      title: codeunit 1004 "Job Transfer Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/169
      title: table 169 "Job Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/projects/carry-time-sheet-fields-to-job-journal-through-suggest-lines.md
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
  - OnAfterTransferTimeSheetDetailToJobJnlLine
  - OnAfterFromJnlLineToLedgEntry
---

# Carry time sheet fields to the project journal through Suggest Job Jnl. Lines

> Approved project hours reach the project ledger through the project journal. The action Suggest Lines from Time Sheets on the project journal runs report 952 Suggest Job Jnl. Lines.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-time-sheet-fields-to-job-journal-through-suggest-lines.md) · microsoft layer · projects · BC all · tier official · derived

## Description

Approved project hours reach the project ledger through the project journal. The action **Suggest Lines from Time Sheets** on the project journal runs report 952 `Suggest Job Jnl. Lines`. It reads only `Time Sheet Line` records with type Job, status Approved and `Posted` false, and buffers them in a temporary `Time Sheet Line` by record assignment.

For each `Time Sheet Detail` of a buffered line, the report creates one `Job Journal Line`. It fills named fields one by one: project, project task, the resource from `Time Sheet Header`, work type, posting date (the detail date), description, quantity and `Chargeable`. It also sets `Time Sheet No.`, `Time Sheet Line No.` and `Time Sheet Date`, which link the journal line back to the time sheet. A custom field on the time sheet is not copied.

Just before `Insert`, the report raises `OnAfterTransferTimeSheetDetailToJobJnlLine` with the journal line, the temporary time sheet line and the time sheet detail. The `Job Transfer Line` events used for purchase and planning lines are not raised on this path.

## Best Practice

Add the field to `Job Journal Line` and `Job Ledger Entry`. Subscribe to `OnAfterTransferTimeSheetDetailToJobJnlLine` on report `Suggest Job Jnl. Lines`. Copy a line-level value from the temporary time sheet line, which holds every field of the real line. Copy a per-day value from `Time Sheet Detail`. Assign the field without `Modify`, because the line is not inserted yet.

From the journal line, one subscriber to `OnAfterFromJnlLineToLedgEntry` carries the value to the ledger; see [carry project journal fields to the project ledger](carry-job-journal-fields-to-job-ledger-through-job-transfer-line.md). For other sources of project journal lines, see [carry document fields to the project journal line](carry-document-fields-to-job-journal-line-on-every-source-path.md). How posting then updates the time sheet is described in [time sheet posting runs in Res. Jnl.-Post Line](time-sheet-posting-runs-in-res-jnl-post-line.md).

See sample: [`carry-time-sheet-fields-to-job-journal-through-suggest-lines.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-time-sheet-fields-to-job-journal-through-suggest-lines.good.al).

## Anti Pattern

Give `Time Sheet Line` and `Job Journal Line` fields with the same number and expect the value to follow. Suggest Lines copies named fields, so the value is missing when users review the journal before posting. Patching the ledger after insertion does not fix that missing copy; the [project ledger rule](carry-job-journal-fields-to-job-ledger-through-job-transfer-line.md) covers post-insert writes separately.

See sample: [`carry-time-sheet-fields-to-job-journal-through-suggest-lines.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-time-sheet-fields-to-job-journal-through-suggest-lines.bad.al).

## References

- [Suggest Job Jnl. Lines, one journal line per time sheet detail](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/TimeSheet/SuggestJobJnlLines.Report.al).
- [Project journal page, Suggest Lines from Time Sheets action](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Journal/JobJournal.Page.al).
- [Job Transfer Line, FromJnlLineToLedgEntry and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Journal/JobTransferLine.Codeunit.al).
- [Set up time sheets (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/projects-how-setup-time-sheets).

## Examples

- [Good: carry-time-sheet-fields-to-job-journal-through-suggest-lines.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-time-sheet-fields-to-job-journal-through-suggest-lines.good.al)
- [Bad: carry-time-sheet-fields-to-job-journal-through-suggest-lines.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-time-sheet-fields-to-job-journal-through-suggest-lines.bad.al)

## Names

- [report 952 "Suggest Job Jnl. Lines"](../../../../objects/report/952.md) (possibly related: a code span names it)
- [table 951 "Time Sheet Line"](../../../../objects/table/951.md) (possibly related: a code span names it)
- [table 952 "Time Sheet Detail"](../../../../objects/table/952.md) (possibly related: a code span names it)
- [table 210 "Job Journal Line"](../../../../objects/table/210.md) (possibly related: a code span names it)
- [table 950 "Time Sheet Header"](../../../../objects/table/950.md) (possibly related: a code span names it)
- [codeunit 1004 "Job Transfer Line"](../../../../objects/codeunit/1004.md) (possibly related: a code span names it)
- [table 169 "Job Ledger Entry"](../../../../objects/table/169.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
