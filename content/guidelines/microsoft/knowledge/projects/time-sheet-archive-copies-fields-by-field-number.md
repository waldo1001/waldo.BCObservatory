---
id: guideline/microsoft/knowledge/projects/time-sheet-archive-copies-fields-by-field-number
type: guideline
title: Time sheet archive copies fields by field number
summary: Report 953 Move Time Sheets to Archive calls MoveTimeSheetToArchive in Time Sheet Management for each time sheet. That procedure first calls Check on Time Sheet Header. Every line must be Approved and Posted, and a time sheet without lines raises an error.
tier: official
language: en
tags:
  - time-sheet-header-archive
  - time-sheet-line-archive
  - time-sheet-detail-archive
  - movetimesheettoarchive
  - move-time-sheets-to-archive
  - transferfields
  - onbeforetimesheetlinearchiveinsert
  - time-sheet-posting-entry
  - field-number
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
  input_hash: 3ca47453968e899139796d8a799fb3864ad29749
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/time-sheet-archive-copies-fields-by-field-number.md
    title: "microsoft/BCQuality: Time sheet archive copies fields by field number"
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
    - to: object/report/953
      title: report 953 "Move Time Sheets to Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/950
      title: codeunit 950 "Time Sheet Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/950
      title: table 950 "Time Sheet Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/954
      title: table 954 "Time Sheet Header Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/951
      title: table 951 "Time Sheet Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/955
      title: table 955 "Time Sheet Line Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/952
      title: table 952 "Time Sheet Detail"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/956
      title: table 956 "Time Sheet Detail Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/957
      title: table 957 "Time Sheet Cmt. Line Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/958
      title: table 958 "Time Sheet Posting Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/projects/time-sheet-archive-copies-fields-by-field-number.md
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
  - MoveTimeSheetToArchive
  - TransferFields
  - OnBeforeTimeSheetHeaderArchiveInsert
  - OnBeforeTimeSheetLineArchiveInsert
  - OnBeforeTimeSheetDetailArchiveInsert
  - OnBeforeTimeSheetCmtLineArchiveInsert
---

# Time sheet archive copies fields by field number

> Report 953 Move Time Sheets to Archive calls MoveTimeSheetToArchive in Time Sheet Management for each time sheet. That procedure first calls Check on Time Sheet Header. Every line must be Approved and Posted, and a time sheet without lines raises an error.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/time-sheet-archive-copies-fields-by-field-number.md) · microsoft layer · projects · BC all · tier official · derived

## Description

Report 953 `Move Time Sheets to Archive` calls `MoveTimeSheetToArchive` in `Time Sheet Management` for each time sheet. That procedure first calls `Check` on `Time Sheet Header`. Every line must be Approved and `Posted`, and a time sheet without lines raises an error. So open, rejected, or partly posted time sheets cannot be archived.

The archive uses `TransferFields`, unlike posting. It copies `Time Sheet Header` to `Time Sheet Header Archive`, each `Time Sheet Line` to `Time Sheet Line Archive`, each `Time Sheet Detail` to `Time Sheet Detail Archive`, and comments to `Time Sheet Cmt. Line Archive`. It then deletes the originals. Before each insert it raises an event: `OnBeforeTimeSheetHeaderArchiveInsert`, `OnBeforeTimeSheetLineArchiveInsert`, `OnBeforeTimeSheetDetailArchiveInsert` and `OnBeforeTimeSheetCmtLineArchiveInsert`.

`Time Sheet Posting Entry` records are not archived or deleted. They keep the time sheet number after the time sheet itself has moved to the archive.

## Best Practice

Give each archive table the same field, with the same number and type, as the time sheet table it mirrors. `TransferFields` then archives the value with no code. Use the `OnBefore...ArchiveInsert` events only for values that are computed or have no matching field. Assign them without `Modify`, because the record is not inserted yet.

Plan for the archive check. A feature that adds unposted or unapproved lines blocks archiving until those lines are posted. Reports that read history by time sheet number must read both the live and the archive tables, and can join to `Time Sheet Posting Entry`. For how lines become posted, see [time sheet posting runs in Res. Jnl.-Post Line](time-sheet-posting-runs-in-res-jnl-post-line.md).

See sample: [`time-sheet-archive-copies-fields-by-field-number.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/time-sheet-archive-copies-fields-by-field-number.good.al).

## Anti Pattern

Use a different field number or field type on `Time Sheet Line Archive`, as if the archive copied fields one by one, or as if a later step could fill it. `TransferFields` silently leaves the archived field empty. The same routine then deletes the original line, so no later job can recover the value.

See sample: [`time-sheet-archive-copies-fields-by-field-number.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/time-sheet-archive-copies-fields-by-field-number.bad.al).

## References

- [Time Sheet Management, MoveTimeSheetToArchive and its events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/TimeSheet/TimeSheetManagement.Codeunit.al).
- [Time Sheet Header, Check](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/TimeSheet/TimeSheetHeader.Table.al).
- [Move Time Sheets to Archive report](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/TimeSheet/MoveTimeSheetstoArchive.Report.al).
- [Time Sheet Line Archive table](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/TimeSheet/TimeSheetLineArchive.Table.al).

## Examples

- [Good: time-sheet-archive-copies-fields-by-field-number.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/time-sheet-archive-copies-fields-by-field-number.good.al)
- [Bad: time-sheet-archive-copies-fields-by-field-number.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/time-sheet-archive-copies-fields-by-field-number.bad.al)

## Names

- [report 953 "Move Time Sheets to Archive"](../../../../objects/report/953.md) (possibly related: a code span names it)
- [codeunit 950 "Time Sheet Management"](../../../../objects/codeunit/950.md) (possibly related: a code span names it)
- [table 950 "Time Sheet Header"](../../../../objects/table/950.md) (possibly related: a code span names it)
- [table 954 "Time Sheet Header Archive"](../../../../objects/table/954.md) (possibly related: a code span names it)
- [table 951 "Time Sheet Line"](../../../../objects/table/951.md) (possibly related: a code span names it)
- [table 955 "Time Sheet Line Archive"](../../../../objects/table/955.md) (possibly related: a code span names it)
- [table 952 "Time Sheet Detail"](../../../../objects/table/952.md) (possibly related: a code span names it)
- [table 956 "Time Sheet Detail Archive"](../../../../objects/table/956.md) (possibly related: a code span names it)
- [table 957 "Time Sheet Cmt. Line Archive"](../../../../objects/table/957.md) (possibly related: a code span names it)
- [table 958 "Time Sheet Posting Entry"](../../../../objects/table/958.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
