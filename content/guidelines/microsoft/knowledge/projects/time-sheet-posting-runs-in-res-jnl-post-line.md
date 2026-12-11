---
id: guideline/microsoft/knowledge/projects/time-sheet-posting-runs-in-res-jnl-post-line
type: guideline
title: Time sheet posting runs in Res. Jnl.-Post Line
summary: "Time sheet hours are marked as posted in one place: codeunit Res. Jnl.-Post Line. For a usage entry, it calls its local procedure PostTimeSheetDetail when the Res. Journal Line has a Time Sheet No.."
tier: official
language: en
tags:
  - time-sheet-detail
  - time-sheet-posting-entry
  - res-jnl-post-line
  - res-journal-line
  - res-ledger-entry
  - copyfromjobjnlline
  - onaftercopyfromresjnlline
  - onaftercopyresjnllinefromjobjnlline
  - service-line
  - resource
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
  input_hash: 7324e89455b31fc0b3ecb55993ba8d53771038ce
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/time-sheet-posting-runs-in-res-jnl-post-line.md
    title: "microsoft/BCQuality: Time sheet posting runs in Res. Jnl.-Post Line"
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
    - to: object/codeunit/212
      title: codeunit 212 "Res. Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/207
      title: table 207 "Res. Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/952
      title: table 952 "Time Sheet Detail"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/950
      title: codeunit 950 "Time Sheet Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/958
      title: table 958 "Time Sheet Posting Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/203
      title: table 203 "Res. Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/951
      title: table 951 "Time Sheet Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/951
      title: report 951 "Suggest Res. Jnl. Lines"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1012
      title: codeunit 1012 "Job Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5987
      title: codeunit 5987 "Serv-Posting Journals Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5902
      title: table 5902 "Service Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/210
      title: table 210 "Job Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/projects/time-sheet-posting-runs-in-res-jnl-post-line.md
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
  - PostTimeSheetDetail
  - CreateTSPostingEntry
  - PostResource
  - CopyFromJobJnlLine
  - OnAfterCopyResJnlLineFromJobJnlLine
  - CopyToResJournalLine
  - OnAfterCopyToResJournalLine
  - CopyFromResJnlLine
  - OnAfterCopyFromResJnlLine
  - OnAfterCreateTSPostingEntry
---

# Time sheet posting runs in Res. Jnl.-Post Line

> Time sheet hours are marked as posted in one place: codeunit Res. Jnl.-Post Line. For a usage entry, it calls its local procedure PostTimeSheetDetail when the Res. Journal Line has a Time Sheet No..

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/time-sheet-posting-runs-in-res-jnl-post-line.md) · microsoft layer · projects · BC all · tier official · derived

## Description

Time sheet hours are marked as posted in one place: codeunit `Res. Jnl.-Post Line`. For a usage entry, it calls its local procedure `PostTimeSheetDetail` when the `Res. Journal Line` has a `Time Sheet No.`. That procedure adds the quantity to `Posted Quantity` on `Time Sheet Detail` and calls `CreateTSPostingEntry` in `Time Sheet Management` to insert a `Time Sheet Posting Entry`. It sets `Posted` on the line when no unposted detail is left. It also replaces `Chargeable` on the `Res. Ledger Entry` with the value from `Time Sheet Line`.

Every source reaches it through a resource journal line:

| Source | How the resource journal line is built |
| --- | --- |
| Resource journal (report `Suggest Res. Jnl. Lines`) | `Res. Journal Line` posted directly |
| Project journal, resource line | `Job Jnl.-Post Line`.`PostResource` calls `CopyFromJobJnlLine` (event `OnAfterCopyResJnlLineFromJobJnlLine`) |
| Service order shipped or consumed | `Serv-Posting Journals Mgt.` calls `Service Line`.`CopyToResJournalLine` (event `OnAfterCopyToResJournalLine`) |

Each copy assigns named fields one by one, including the three time sheet fields. `Res. Ledger Entry`.`CopyFromResJnlLine` does the same and raises `OnAfterCopyFromResJnlLine`.

## Best Practice

Do not write your own code that updates `Time Sheet Detail` or inserts `Time Sheet Posting Entry`. Post the hours through a journal or document that ends in `Res. Jnl.-Post Line`, and keep the three time sheet fields on the line. To carry a custom field to `Res. Ledger Entry`, add it to `Res. Journal Line` and the ledger. Copy it with the event of each source path the design needs, then copy it to the ledger with `OnAfterCopyFromResJnlLine`. Use `OnAfterCreateTSPostingEntry` only to react to a posting entry, not to create one.

For the project ledger side of the same project journal line, see [carry project journal fields to the project ledger](carry-job-journal-fields-to-job-ledger-through-job-transfer-line.md). For how the journal line is suggested, see [carry time sheet fields to the project journal](carry-time-sheet-fields-to-job-journal-through-suggest-lines.md). Limits on what can be posted are in [time sheet hours post per day](time-sheet-hours-post-per-day-only-when-approved.md).

See sample: [`time-sheet-posting-runs-in-res-jnl-post-line.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/time-sheet-posting-runs-in-res-jnl-post-line.good.al).

## Anti Pattern

Post the resource usage with a custom `Res. Journal Line` that leaves `Time Sheet No.` empty, then set `Posted` on the time sheet line yourself. No posting entry and no posted quantity are recorded, so the time sheet totals are wrong and the hours can be suggested again. Or extend only `Job Journal Line` and `Res. Ledger Entry`: the resource journal line in between is built field by field, so the field stays empty.

See sample: [`time-sheet-posting-runs-in-res-jnl-post-line.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/time-sheet-posting-runs-in-res-jnl-post-line.bad.al).

## References

- [Res. Jnl.-Post Line, PostTimeSheetDetail](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Resources/Journal/ResJnlPostLine.Codeunit.al).
- [Res. Journal Line, CopyFromJobJnlLine and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Resources/Journal/ResJournalLine.Table.al).
- [Res. Ledger Entry, CopyFromResJnlLine and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Resources/Ledger/ResLedgerEntry.Table.al).
- [Job Jnl.-Post Line, PostResource](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Posting/JobJnlPostLine.Codeunit.al).
- [Serv-Posting Journals Mgt., resource journal lines from service lines](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Service/Posting/ServPostingJournalsMgt.Codeunit.al).
- [Time Sheet Management, CreateTSPostingEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/TimeSheet/TimeSheetManagement.Codeunit.al).

## Examples

- [Good: time-sheet-posting-runs-in-res-jnl-post-line.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/time-sheet-posting-runs-in-res-jnl-post-line.good.al)
- [Bad: time-sheet-posting-runs-in-res-jnl-post-line.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/projects/time-sheet-posting-runs-in-res-jnl-post-line.bad.al)

## Names

- [codeunit 212 "Res. Jnl.-Post Line"](../../../../objects/codeunit/212.md) (possibly related: a code span names it)
- [table 207 "Res. Journal Line"](../../../../objects/table/207.md) (possibly related: a code span names it)
- [table 952 "Time Sheet Detail"](../../../../objects/table/952.md) (possibly related: a code span names it)
- [codeunit 950 "Time Sheet Management"](../../../../objects/codeunit/950.md) (possibly related: a code span names it)
- [table 958 "Time Sheet Posting Entry"](../../../../objects/table/958.md) (possibly related: a code span names it)
- [table 203 "Res. Ledger Entry"](../../../../objects/table/203.md) (possibly related: a code span names it)
- [table 951 "Time Sheet Line"](../../../../objects/table/951.md) (possibly related: a code span names it)
- [report 951 "Suggest Res. Jnl. Lines"](../../../../objects/report/951.md) (possibly related: a code span names it)
- [codeunit 1012 "Job Jnl.-Post Line"](../../../../objects/codeunit/1012.md) (possibly related: a code span names it)
- [codeunit 5987 "Serv-Posting Journals Mgt."](../../../../objects/codeunit/5987.md) (possibly related: a code span names it)
- [table 5902 "Service Line"](../../../../objects/table/5902.md) (possibly related: a code span names it)
- [table 210 "Job Journal Line"](../../../../objects/table/210.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
