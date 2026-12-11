---
id: guideline/microsoft/knowledge/projects/add-custom-project-wip-methods-through-the-recognition-events
type: guideline
title: Add custom project WIP methods through the recognition events
summary: Report Job Calculate WIP calls Job Calculate WIP.JobCalcWIP for each project. JobCalcWIP first runs DeleteWIP, which deletes the open Job WIP Entry rows and sets Recognized Sales Amount and Recognized Costs Amount to zero on every task.
tier: official
language: en
tags:
  - job-calculate-wip
  - job-wip-method
  - job-wip-entry
  - job-post-wip-to-gl
  - onbeforecalcrecognizedsales
  - onbeforecalcrecognizedcosts
  - oninsertwipglonbeforegenjnpostline
  - enumextension
  - project-wip
  - recognized-sales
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
  input_hash: 057e3ea59a76df7bc33cb78db395cf369dfc75cc
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/add-custom-project-wip-methods-through-the-recognition-events.md
    title: "microsoft/BCQuality: Add custom project WIP methods through the recognition events"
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
    - to: object/table/1004
      title: table 1004 "Job WIP Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1006
      title: table 1006 "Job WIP Method"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/enum/1035
      title: enum 1035 "Job WIP Recognized Costs Type"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/enum/1036
      title: enum 1036 "Job WIP Recognized Sales Type"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/1085
      title: report 1085 "Job Post WIP to G/L"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1005
      title: table 1005 "Job WIP G/L Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/12
      title: codeunit 12 "Gen. Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/projects/add-custom-project-wip-methods-through-the-recognition-events.md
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
  - JobCalcWIP
  - DeleteWIP
  - CalcWIP
  - CalcRecognizedCosts
  - CalcRecognizedSales
  - CreateTempJobWIPBuffers
  - CreateWIPEntries
  - CalcGLWIP
  - OnBeforeCalcRecognizedSales
  - OnBeforeCalcRecognizedCosts
  - JobWIPMethod
  - IsHandled
  - OnInitWIPBufferEntryFromTaskOnBeforeSetDimCombinationID
  - OnCreateWIPEntriesOnBeforeJobWIPEntryInsert
  - OnInsertWIPGLOnBeforeGenJnPostLine
  - OnAfterJobTaskCalcWIP
---

# Add custom project WIP methods through the recognition events

> Report Job Calculate WIP calls Job Calculate WIP.JobCalcWIP for each project. JobCalcWIP first runs DeleteWIP, which deletes the open Job WIP Entry rows and sets Recognized Sales Amount and Recognized Costs Amount to zero on every task.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/add-custom-project-wip-methods-through-the-recognition-events.md) · microsoft layer · projects · BC all · tier official · derived

## Description

Report `Job Calculate WIP` calls `Job Calculate WIP.JobCalcWIP` for each project. `JobCalcWIP` first runs `DeleteWIP`, which deletes the open `Job WIP Entry` rows and sets `Recognized Sales Amount` and `Recognized Costs Amount` to zero on every task. For each posting task that is not excluded from WIP, `CalcWIP` then sets those two amounts from the WIP method. `CalcRecognizedCosts` and `CalcRecognizedSales` are `case` statements on the `Job WIP Method` fields `Recognized Costs` and `Recognized Sales`.

Both fields use extensible enums, `Job WIP Recognized Costs Type` and `Job WIP Recognized Sales Type`. The `case` statements have no `else` branch. A new enum value with no code behind it leaves the amount at zero.

The order matters. Right after `CalcWIP`, the task is modified and `CreateTempJobWIPBuffers` builds the WIP buffers from the recognized amounts. `CreateWIPEntries` then inserts `Job WIP Entry` rows field by field from those buffers. When the project is complete, `CalcWIP` sets the amounts from the invoiced price and the usage cost and returns before the method is used.

Report `Job Post WIP to G/L` calls `CalcGLWIP`. It reverses earlier WIP postings, writes `Job WIP G/L Entry` rows from the `Job WIP Entry` rows, and posts each one as a system-created `Gen. Journal Line` through `Gen. Jnl.-Post Line`. Then it deletes the WIP entries.

## Best Practice

Add a method value with an `enumextension` on `Job WIP Recognized Sales Type` or `Job WIP Recognized Costs Type`. Subscribe to `OnBeforeCalcRecognizedSales` or `OnBeforeCalcRecognizedCosts` on `Job Calculate WIP`. When `JobWIPMethod` uses your value, set `JobTask."Recognized Sales Amount"` or `"Recognized Costs Amount"` and set `IsHandled`. The buffers, WIP entries and G/L postings are then built from your amount.

Use the other events for their own step. `OnInitWIPBufferEntryFromTaskOnBeforeSetDimCombinationID` changes the dimensions of a buffer built from a task. `OnCreateWIPEntriesOnBeforeJobWIPEntryInsert` fills custom `Job WIP Entry` fields. `OnInsertWIPGLOnBeforeGenJnPostLine` adds values to the journal line that posts each WIP amount. Users must still create a `Job WIP Method` record that uses the new value.

See sample: [`add-custom-project-wip-methods-through-the-recognition-events.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/add-custom-project-wip-methods-through-the-recognition-events.good.al).

## Anti Pattern

Let the standard method run, then overwrite the task's recognized amounts in a subscriber to `OnAfterJobTaskCalcWIP`, or in a separate action. By then the WIP buffers already hold the old amounts. The `Job WIP Entry` rows, and the G/L postings built from them, do not match the task. The next calculation runs `DeleteWIP` and clears the overwritten values.

Posting your own G/L journal lines for WIP is the same mistake. `Job Post WIP to G/L` does not know about them, so they are never reversed.

See sample: [`add-custom-project-wip-methods-through-the-recognition-events.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/add-custom-project-wip-methods-through-the-recognition-events.bad.al).

## References

- [Job Calculate WIP: JobCalcWIP, CalcWIP, CreateWIPEntries, CalcGLWIP and their events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/WIP/JobCalculateWIP.Codeunit.al).
- [Job WIP Recognized Sales Type enum](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/WIP/JobWIPRecognizedSalesType.Enum.al).
- [Job Post WIP to G/L report](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/WIP/JobPostWIPtoGL.Report.al).
- [Job Task: InitWIPFields](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Job/JobTask.Table.al).

## Examples

- [Good: add-custom-project-wip-methods-through-the-recognition-events.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/add-custom-project-wip-methods-through-the-recognition-events.good.al)
- [Bad: add-custom-project-wip-methods-through-the-recognition-events.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/add-custom-project-wip-methods-through-the-recognition-events.bad.al)

## Names

- [table 1004 "Job WIP Entry"](../../../../objects/table/1004.md) (possibly related: a code span names it)
- [table 1006 "Job WIP Method"](../../../../objects/table/1006.md) (possibly related: a code span names it)
- [enum 1035 "Job WIP Recognized Costs Type"](../../../../objects/enum/1035.md) (possibly related: a code span names it)
- [enum 1036 "Job WIP Recognized Sales Type"](../../../../objects/enum/1036.md) (possibly related: a code span names it)
- [report 1085 "Job Post WIP to G/L"](../../../../objects/report/1085.md) (possibly related: a code span names it)
- [table 1005 "Job WIP G/L Entry"](../../../../objects/table/1005.md) (possibly related: a code span names it)
- [codeunit 12 "Gen. Jnl.-Post Line"](../../../../objects/codeunit/12.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
