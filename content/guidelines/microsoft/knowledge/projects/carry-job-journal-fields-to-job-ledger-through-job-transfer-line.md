---
id: guideline/microsoft/knowledge/projects/carry-job-journal-fields-to-job-ledger-through-job-transfer-line
type: guideline
title: Carry project journal fields to the project ledger through Job Transfer Line
summary: "Every Job Ledger Entry is created by Job Jnl.-Post Line in CreateJobLedgEntry, whatever the source: a project journal, a purchase line posted to a project, a project planning line invoiced through sales, or a general journal line with a project."
tier: official
language: en
tags:
  - job-ledger-entry
  - job-journal-line
  - job-transfer-line
  - fromjnllinetoledgentry
  - onafterfromjnllinetoledgentry
  - job-jnl-post-line
  - project
  - createjobledgentry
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
  input_hash: 128e71c4c782311cb992d13b5efa29ae47175392
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-job-journal-fields-to-job-ledger-through-job-transfer-line.md
    title: "microsoft/BCQuality: Carry project journal fields to the project ledger through Job Transfer Line"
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
    - to: object/table/169
      title: table 169 "Job Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1012
      title: codeunit 1012 "Job Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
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
repo_path: microsoft/knowledge/projects/carry-job-journal-fields-to-job-ledger-through-job-transfer-line.md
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
  - CreateJobLedgEntry
  - OnAfterFromJnlLineToLedgEntry
  - OnBeforeJobLedgEntryInsert
  - OnAfterJobLedgEntryInsert
---

# Carry project journal fields to the project ledger through Job Transfer Line

> Every Job Ledger Entry is created by Job Jnl.-Post Line in CreateJobLedgEntry, whatever the source: a project journal, a purchase line posted to a project, a project planning line invoiced through sales, or a general journal line with a project.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-job-journal-fields-to-job-ledger-through-job-transfer-line.md) · microsoft layer · projects · BC all · tier official · derived

## Description

Every `Job Ledger Entry` is created by `Job Jnl.-Post Line` in `CreateJobLedgEntry`, whatever the source: a project journal, a purchase line posted to a project, a project planning line invoiced through sales, or a general journal line with a project. That procedure initializes the entry and calls `"Job Transfer Line".FromJnlLineToLedgEntry`, which assigns named fields from `Job Journal Line` one by one and ends with the integration event `OnAfterFromJnlLineToLedgEntry`.

Because the copy is field by field, giving the `Job Journal Line` field and the `Job Ledger Entry` field the same number does nothing. A custom field reaches the ledger only if an extension copies it.

## Best Practice

Add the field to `Job Journal Line` and `Job Ledger Entry`, and subscribe to `OnAfterFromJnlLineToLedgEntry` on codeunit `Job Transfer Line` to copy it while the entry is being built. One subscriber then covers every source, because all of them post through `CreateJobLedgEntry`. Make sure the value is on the project journal line first; for lines that `Job Transfer Line` builds from purchase lines, planning lines or general journal lines, see [carry document fields to the project journal line](carry-document-fields-to-job-journal-line-on-every-source-path.md).

`Job Jnl.-Post Line` also raises `OnBeforeJobLedgEntryInsert` just before the insert, which is an acceptable alternative when the value is computed rather than copied.

See sample: [`carry-job-journal-fields-to-job-ledger-through-job-transfer-line.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-job-journal-fields-to-job-ledger-through-job-transfer-line.good.al).

## Anti Pattern

Rely on matching field numbers, as for posted sales documents, or subscribe to `OnAfterJobLedgEntryInsert` and call `Modify` on the inserted entry. The first leaves the field blank; the second adds a write for every posted project entry and edits a ledger entry after the posting engine created it.

See sample: [`carry-job-journal-fields-to-job-ledger-through-job-transfer-line.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-job-journal-fields-to-job-ledger-through-job-transfer-line.bad.al).

## References

- [Job Jnl.-Post Line, CreateJobLedgEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Posting/JobJnlPostLine.Codeunit.al).
- [Job Transfer Line, FromJnlLineToLedgEntry and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Journal/JobTransferLine.Codeunit.al).

## Examples

- [Good: carry-job-journal-fields-to-job-ledger-through-job-transfer-line.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-job-journal-fields-to-job-ledger-through-job-transfer-line.good.al)
- [Bad: carry-job-journal-fields-to-job-ledger-through-job-transfer-line.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/carry-job-journal-fields-to-job-ledger-through-job-transfer-line.bad.al)

## Names

- [table 169 "Job Ledger Entry"](../../../../objects/table/169.md) (possibly related: a code span names it)
- [codeunit 1012 "Job Jnl.-Post Line"](../../../../objects/codeunit/1012.md) (possibly related: a code span names it)
- [table 210 "Job Journal Line"](../../../../objects/table/210.md) (possibly related: a code span names it)
- [codeunit 1004 "Job Transfer Line"](../../../../objects/codeunit/1004.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
