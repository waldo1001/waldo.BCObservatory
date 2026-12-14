---
id: guideline/microsoft/skills/review/al-projects-review
type: guideline
title: AL projects review
summary: Reviews AL extensions of project (job) processes against BCQuality guidance.
tier: official
language: en
tags:
  - review-skill
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-14T00:16:23.065Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 8158204824fa1a8b97ab0c882feb43797ae3d6b1
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/skills/review/al-projects-review.md
    title: "microsoft/BCQuality: AL projects review"
    date: "2026-12-10"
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
    - change/bcquality/314
    - change/bcquality/297
  related:
    - to: object/table/210
      title: table 210 "Job Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/169
      title: table 169 "Job Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1003
      title: table 1003 "Job Planning Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1004
      title: codeunit 1004 "Job Transfer Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1012
      title: codeunit 1012 "Job Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1001
      title: codeunit 1001 "Job Post-Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1002
      title: codeunit 1002 "Job Create-Invoice"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1022
      title: table 1022 "Job Planning Line Invoice"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1001
      title: table 1001 "Job Task"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/950
      title: codeunit 950 "Time Sheet Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/952
      title: report 952 "Suggest Job Jnl. Lines"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/953
      title: report 953 "Move Time Sheets to Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/207
      title: table 207 "Res. Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/203
      title: table 203 "Res. Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/212
      title: codeunit 212 "Res. Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/enum/1036
      title: enum 1036 "Job WIP Recognized Sales Type"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/enum/1035
      title: enum 1035 "Job WIP Recognized Costs Type"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/1085
      title: report 1085 "Job Post WIP to G/L"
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
    - to: object/table/958
      title: table 958 "Time Sheet Posting Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/skills/review/al-projects-review.md
layer: microsoft
kind: skill
domain: null
bc_version:
  - all
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 0
identifiers:
  - OnAfterJobLedgEntryInsert
  - OnAfterFromJnlLineToLedgEntry
  - OnBeforeJobLedgEntryInsert
  - OnAfterCreateSalesInvoiceLines
  - OnAfterJobTaskCalcWIP
  - OnBeforeCalcRecognizedSales
  - OnBeforeCalcRecognizedCosts
  - IsHandled
  - OnAfterTransferTimeSheetDetailToJobJnlLine
  - OnAfterCopyResJnlLineFromJobJnlLine
  - OnAfterFromPurchaseLineToJnlLine
  - OnAfterCopyFromResJnlLine
---

# AL projects review

> Reviews AL extensions of project (job) processes against BCQuality guidance.

[Skill on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/skills/review/al-projects-review.md) · microsoft layer · review skill · BC all · tier official · derived

Reviews AL source changes against the `projects` knowledge domain in BCQuality. This is a leaf action skill composed by `al-code-review`.

## Source

Use READ's **Bounded retrieval for review skills** workflow with `-Domain projects`. Consume every catalog page across enabled layers before applying this leaf's Relevance and Worklist; preserve each exact catalog path and open complete bodies only for exact paths selected by the Worklist. If the helper or prepared index is unavailable or invalid, use READ's explicit path-discovery and bounded native-read fallback.

## Relevance

Apply READ's frontmatter matching rules against the task context. Use the target version from `app.json` when available and `[al]` for technologies. Retain conditionally applicable files only when configured; cap resulting confidence at `medium` and name every unknown dimension in the finding message.

Return `not-applicable` when the input contains none of the following: table extensions of `Job Journal Line`, `Job Ledger Entry` or `Job Planning Line`, or event subscribers to `Job Transfer Line`, `Job Jnl.-Post Line` or `Job Post-Line`; code or subscribers touching `Job Create-Invoice`, `Job Planning Line Invoice`, `Job Calculate WIP`, `Job Task` WIP fields, WIP method enums, time sheet tables, `Time Sheet Management`, `Suggest Job Jnl. Lines`, `Move Time Sheets to Archive`, `Res. Journal Line`, `Res. Ledger Entry` or `Res. Jnl.-Post Line`. Also review inputs that extend `Purchase Line` together with `Job Ledger Entry`, create purchase lines with a `Job No.`, or extend `Res. Journal Line` or `Res. Ledger Entry`.

## Worklist

Match relevant entries against the changed objects and subscribers named in Relevance. The following targeted checks cover the reviewable `projects` articles:

- A subscriber to `OnAfterJobLedgEntryInsert` modifies the `Job Ledger Entry`, code finds `Job Ledger Entry` rows after posting and modifies them, or a field added to `Job Journal Line` is expected on `Job Ledger Entry` with no subscriber to `OnAfterFromJnlLineToLedgEntry` or `OnBeforeJobLedgEntryInsert` — `carry-job-journal-fields-to-job-ledger-through-job-transfer-line`.
- A field added to `Purchase Line` or `Job Planning Line` is expected on `Job Ledger Entry`, but it is copied only through the journal-to-ledger hop, with no subscriber on the matching `Job Transfer Line` source event. Match only when the input states the value must come from that source — `carry-document-fields-to-job-journal-line-on-every-source-path`.
- A subscriber to `OnAfterCreateSalesInvoiceLines` finds the planning line by project and task and modifies the sales line, or code inserts a project `Sales Line` with `Job Contract Entry No.` left at 0 — `carry-job-planning-line-fields-to-project-sales-invoice-lines`.
- A subscriber to `OnAfterJobTaskCalcWIP` or later code modifies the recognized amounts on `Job Task`, an extension of `Job WIP Recognized Sales Type` or `Job WIP Recognized Costs Type` has no `OnBeforeCalcRecognizedSales` or `OnBeforeCalcRecognizedCosts` subscriber that sets `IsHandled`, or custom code posts project WIP to G/L outside `Job Post WIP to G/L` — `add-custom-project-wip-methods-through-the-recognition-events`.
- A field from `Time Sheet Line` or `Time Sheet Detail` is required on suggested `Job Journal Line` records but is not copied in `OnAfterTransferTimeSheetDetailToJobJnlLine` — `carry-time-sheet-fields-to-job-journal-through-suggest-lines`. A post-insert ledger write alone is not evidence that the suggested line must show the field; evaluate it separately under the applicable ledger rule.
- Code sets `"Time Sheet Line".Posted`, changes `"Time Sheet Detail"."Posted Quantity"` or inserts `Time Sheet Posting Entry` outside `Res. Jnl.-Post Line`, a resource journal line for a time sheet resource is posted without the time sheet number, line and date, or a field on `Job Journal Line` and `Res. Ledger Entry` has no `OnAfterCopyResJnlLineFromJobJnlLine` subscriber — `time-sheet-posting-runs-in-res-jnl-post-line`.
- A time sheet archive table extension uses a different field number or type than the live table, or archive values are patched with `Modify` — `time-sheet-archive-copies-fields-by-field-number`.
- A journal line is created per time sheet line using the total quantity or without the time sheet date, lines that are not Approved are sent to a journal, or the resource is validated before `Time Sheet No.` is set — `time-sheet-hours-post-per-day-only-when-approved`.
- A custom field on `Purchase Line` and `Job Ledger Entry` has no `OnAfterFromPurchaseLineToJnlLine` and `OnAfterFromJnlLineToLedgEntry` subscribers, code uses `Type::Resource` with a `Job No.` to post project cost, or a sign-dependent calculation on resource ledger amounts runs in `OnAfterCopyFromResJnlLine` — `project-purchases-post-usage-only-for-item-and-gl-account-lines`. Distinguish the normal validation error for a Resource line from missing project usage if that validation is bypassed.

Resolve layer conflicts per READ. When no projects knowledge exists, emit `no-knowledge`; when knowledge exists but no article matches the changed code, emit `completed` with no findings.

## Action

Evaluate every worklist article against the changed objects and the subscribers that touch the process.

- Emit `major` for a subscriber that modifies posted ledger entries, that performs external side effects during posting preview, that declares a parameter the publisher does not have, or that subscribes to an event that does not exist or is not available to the app's target.
- Emit `minor` for a missing copy path, a mismatched field number or a copy-and-modify subscriber on posted document tables.
- Do not emit applicability-only information.

Set confidence to `high` when the table extensions and subscribers involved are all visible, and `medium` when the source table extension or the target table is outside the input. Domain-scoped agent findings follow DO's precision bar and remain capped at `minor`/`medium`.

Provide `suggested-code` only for a complete, local replacement. Otherwise set `suggested-code-omission-reason`.

Outcome selection follows DO: `completed`, `no-knowledge`, `not-applicable`, `partial`, or `failed`.

## Output

Output conforms to the DO findings-report contract. Every finding this skill emits MUST set `findings[].domain` to `"Projects"`. A populated example:

```json
{
  "skill": {
    "id": "al-projects-review",
    "version": 1
  },
  "outcome": "completed",
  "summary": {
    "counts": {
      "blocker": 0,
      "major": 1,
      "minor": 0,
      "info": 0
    },
    "coverage": {
      "worklist-size": 1,
      "items-evaluated": 1
    }
  },
  "findings": [
    {
      "id": "microsoft/knowledge/projects/add-custom-project-wip-methods-through-the-recognition-events.md",
      "severity": "major",
      "message": "The custom WIP calculation runs after Job Calculate WIP and overwrites its results instead of implementing the method through the recognition events, so the posted WIP and the calculated WIP diverge.",
      "location": {
        "file": "src/Projects/CustomWip.Codeunit.al",
        "line": 27
      },
      "references": [
        {
          "path": "microsoft/knowledge/projects/add-custom-project-wip-methods-through-the-recognition-events.md"
        }
      ],
      "confidence": "high",
      "domain": "Projects",
      "suggested-code-omission-reason": "requires moving the calculation into the recognition event subscribers"
    }
  ],
  "suppressed": []
}
```

When no applicable knowledge is available, the report is:

```json
{
  "skill": {
    "id": "al-projects-review",
    "version": 1
  },
  "outcome": "no-knowledge",
  "summary": {
    "counts": {
      "blocker": 0,
      "major": 0,
      "minor": 0,
      "info": 0
    },
    "coverage": {
      "worklist-size": 0,
      "items-evaluated": 0
    }
  },
  "findings": [],
  "suppressed": []
}
```

### Before returning

Validate the draft report before returning it. Save it to a temporary file and run
`tools/Validate-FindingsReport.ps1 -ReportPath <draft> -SourceRoot <review root> -SourcePaths <reviewed files> -RetrievedArticlePaths <every article path whose complete body Get-KnowledgeArticles returned>`
from the BCQuality root. If it reports errors, correct the draft and validate again; never return a report that fails.
Common corrections:

- Always include `suppressed`; emit `[]` when nothing was suppressed.
- Never emit `sub-results` or `skipped-sub-skills` from a leaf, not even as empty arrays.
- Omit optional fields instead of emitting empty or guessed values. Omit `suggested-code` and set `suggested-code-omission-reason` when there is no safe replacement. Omit `references[].sha` unless you were given the BCQuality commit SHA; never use a helper's content `sha256`.
- Keep `location.range.start-line` equal to `line`, and `items-evaluated` at most `worklist-size`.

If the validator cannot run, check these rules and the DO contract by hand. Either way this check is self-attestation; the consumer still validates the returned report.

## Names

- [table 210 "Job Journal Line"](../../../../objects/table/210.md) (possibly related: a code span names it)
- [table 169 "Job Ledger Entry"](../../../../objects/table/169.md) (possibly related: a code span names it)
- [table 1003 "Job Planning Line"](../../../../objects/table/1003.md) (possibly related: a code span names it)
- [codeunit 1004 "Job Transfer Line"](../../../../objects/codeunit/1004.md) (possibly related: a code span names it)
- [codeunit 1012 "Job Jnl.-Post Line"](../../../../objects/codeunit/1012.md) (possibly related: a code span names it)
- [codeunit 1001 "Job Post-Line"](../../../../objects/codeunit/1001.md) (possibly related: a code span names it)
- [codeunit 1002 "Job Create-Invoice"](../../../../objects/codeunit/1002.md) (possibly related: a code span names it)
- [table 1022 "Job Planning Line Invoice"](../../../../objects/table/1022.md) (possibly related: a code span names it)
- [table 1001 "Job Task"](../../../../objects/table/1001.md) (possibly related: a code span names it)
- [codeunit 950 "Time Sheet Management"](../../../../objects/codeunit/950.md) (possibly related: a code span names it)
- [report 952 "Suggest Job Jnl. Lines"](../../../../objects/report/952.md) (possibly related: a code span names it)
- [report 953 "Move Time Sheets to Archive"](../../../../objects/report/953.md) (possibly related: a code span names it)
- [table 207 "Res. Journal Line"](../../../../objects/table/207.md) (possibly related: a code span names it)
- [table 203 "Res. Ledger Entry"](../../../../objects/table/203.md) (possibly related: a code span names it)
- [codeunit 212 "Res. Jnl.-Post Line"](../../../../objects/codeunit/212.md) (possibly related: a code span names it)
- [enum 1036 "Job WIP Recognized Sales Type"](../../../../objects/enum/1036.md) (possibly related: a code span names it)
- [enum 1035 "Job WIP Recognized Costs Type"](../../../../objects/enum/1035.md) (possibly related: a code span names it)
- [report 1085 "Job Post WIP to G/L"](../../../../objects/report/1085.md) (possibly related: a code span names it)
- [table 951 "Time Sheet Line"](../../../../objects/table/951.md) (possibly related: a code span names it)
- [table 952 "Time Sheet Detail"](../../../../objects/table/952.md) (possibly related: a code span names it)
- [table 958 "Time Sheet Posting Entry"](../../../../objects/table/958.md) (possibly related: a code span names it)

## Changed by

- [#314 Measure and improve how agents discover knowledge (ADO 663696)](../../../../changes/bcquality/314.md), 2026-12-10
- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
