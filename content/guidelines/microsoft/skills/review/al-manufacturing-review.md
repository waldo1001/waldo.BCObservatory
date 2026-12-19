---
id: guideline/microsoft/skills/review/al-manufacturing-review
type: guideline
title: AL manufacturing review
summary: Reviews AL extensions of manufacturing and assembly processes against BCQuality guidance.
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
  at: "2026-12-19T00:11:37.593Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: adfbb6a30d93ec256004439aa9918eccf67bfcc0
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/skills/review/al-manufacturing-review.md
    title: "microsoft/BCQuality: AL manufacturing review"
    date: "2026-12-10"
    commit: 1fee36f98688c11fd9067b00fcb597804ae8023e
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
    - to: object/table/5832
      title: table 5832 "Capacity Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5407
      title: codeunit 5407 "Prod. Order Status Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5510
      title: codeunit 5510 "Production Journal Mgt"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5406
      title: codeunit 5406 "Output Jnl.-Expl. Route"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/5405
      title: report 5405 "Calc. Consumption"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000822
      title: codeunit 99000822 "Mfg. Item Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/900
      title: codeunit 900 "Assembly-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/904
      title: table 904 "Assemble-to-Order Link"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/99000764
      title: table 99000764 "Routing Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/99000830
      title: table 99000830 "Planning Routing Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5409
      title: table 5409 "Prod. Order Routing Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000773
      title: codeunit 99000773 "Calculate Prod. Order"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000818
      title: codeunit 99000818 "Mfg. Carry Out Action"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/333
      title: codeunit 333 "Req. Wksh.-Make Order"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5407
      title: table 5407 "Prod. Order Component"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/83
      title: table 83 "Item Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/910
      title: table 910 "Posted Assembly Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/911
      title: table 911 "Posted Assembly Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/99001015
      title: report 99001015 "Calculate Subcontracts"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/skills/review/al-manufacturing-review.md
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
  - OnAfterTransProdOrder
  - OnAfterCreateItemJnlLineFromAssemblyLine
  - OnBeforeNeedsSynchronization
  - OnBeforeAsmHeaderModify
  - OnValidate
  - AutoAsmToOrder
  - OnAfterCopyFromPlanningRoutingLine
---

# AL manufacturing review

> Reviews AL extensions of manufacturing and assembly processes against BCQuality guidance.

[Skill on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/skills/review/al-manufacturing-review.md) · microsoft layer · review skill · BC all · tier official · derived

Reviews AL source changes against the `manufacturing` knowledge domain in BCQuality. This is a leaf action skill composed by `al-code-review`.

## Source

Use READ's **Bounded retrieval for review skills** workflow with `-Domain manufacturing`. Consume every catalog page across enabled layers before applying this leaf's Relevance and Worklist; preserve each exact catalog path and open complete bodies only for exact paths selected by the Worklist. If the helper or prepared index is unavailable or invalid, use READ's explicit path-discovery and bounded native-read fallback.

## Relevance

Apply READ's frontmatter matching rules against the task context. Use the target version from `app.json` when available and `[al]` for technologies. Retain conditionally applicable files only when configured; cap resulting confidence at `medium` and name every unknown dimension in the finding message.

Return `not-applicable` when the input contains none of the following: table extensions of production order, routing, component, `Capacity Ledger Entry`, assembly or posted assembly tables, or event subscribers to `Prod. Order Status Management`, `Production Journal Mgt`, `Output Jnl.-Expl. Route`, the `Calc. Consumption` report, `Mfg. Item Jnl.-Post Line`, `Assembly-Post` or `Assemble-to-Order Link`; code or subscribers touching `Routing Line`, `Planning Routing Line`, `Prod. Order Routing Line`, `Calculate Prod. Order`, `Mfg. Carry Out Action`, subcontracting reports and codeunits or `Req. Wksh.-Make Order`.

Also admit standalone code that selects `Prod. Order Component` records for manual consumption or updates posted `Capacity Ledger Entry` records, even without an extension object or event subscriber.

## Worklist

Match relevant entries against the changed objects and subscribers named in Relevance. The following targeted checks cover the reviewable `manufacturing` articles:

- A subscriber to `OnAfterTransProdOrder` reads the new production order and modifies it to copy an extension field, or the field is mirrored on another table to "move" it between statuses — `production-order-status-change-copies-whole-records`.
- A production order field is copied to `Item Journal Line` by only one generation path while the input says users use others, or matching field numbers are expected to be enough — `carry-production-order-fields-to-output-and-consumption-journal-lines`.
- Code finds `Capacity Ledger Entry` rows by order after posting and modifies them — `carry-production-journal-fields-to-capacity-and-item-ledger`.
- A component selector stages manual consumption for automatically flushed components while standard partial-output flushing is enabled, or excludes `Manual` or `Pick + Manual` components that the input says must be staged — `let-standard-flushing-post-consumption-for-partial-output`. Do not recommend disabling standard flushing to compensate for the selector.
- A subscriber to `OnAfterCreateItemJnlLineFromAssemblyLine` copies an assembly line field meant for item component consumption entries, or fields on `Posted Assembly Header` or `Posted Assembly Line` use a different number than the source table — `carry-assembly-fields-through-assembly-posting`.
- A subscriber to `OnBeforeNeedsSynchronization` sets `IsHandled := true` unconditionally, or a field copied in `OnBeforeAsmHeaderModify` must update when it changes alone but its `OnValidate` does not call `AutoAsmToOrder` — `carry-sales-line-fields-to-assemble-to-order-assembly-headers`.
- A subscriber to the obsolete `Calculate Subcontracts` report, or a subcontracting purchase line field filled only from a requisition line field set in a calculate-subcontracts event — `carry-routing-fields-to-subcontracting-purchase-lines`.
- A `Routing Line` field copied only on the refresh path with no `Planning Routing Line` field and no `OnAfterCopyFromPlanningRoutingLine` subscriber, or a `Prod. Order Routing Line` insert-event subscriber that reads `Routing Line` and calls `Modify` — `copy-routing-line-fields-on-refresh-and-planning-paths`.

Resolve layer conflicts per READ. When no manufacturing knowledge exists, emit `no-knowledge`; when knowledge exists but no article matches the changed code, emit `completed` with no findings.

## Action

Evaluate every worklist article against the changed objects and the subscribers that touch the process.

- Emit `major` for a subscriber that modifies posted ledger entries, that performs external side effects during posting preview, that declares a parameter the publisher does not have, or that subscribes to an event that does not exist or is not available to the app's target.
- Emit `minor` for a missing copy path, a mismatched field number or a copy-and-modify subscriber on posted document tables.
- Do not emit applicability-only information.

Set confidence to `high` when the table extensions and subscribers involved are all visible, and `medium` when the source table extension or the target table is outside the input. Domain-scoped agent findings follow DO's precision bar and remain capped at `minor`/`medium`.

Provide `suggested-code` only for a complete, local replacement. Otherwise set `suggested-code-omission-reason`.

Outcome selection follows DO: `completed`, `no-knowledge`, `not-applicable`, `partial`, or `failed`.

## Output

Output conforms to the DO findings-report contract. Every finding this skill emits MUST set `findings[].domain` to `"Manufacturing"`. A populated example:

```json
{
  "skill": {
    "id": "al-manufacturing-review",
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
      "id": "microsoft/knowledge/manufacturing/carry-assembly-fields-through-assembly-posting.md",
      "severity": "major",
      "message": "The custom Quality Grade is copied only onto the assembly header, but Assembly-Post builds the output and consumption journal lines through separate mechanisms, so posted item ledger entries never receive it.",
      "location": {
        "file": "src/Assembly/QualityGradePosting.Codeunit.al",
        "line": 9
      },
      "references": [
        {
          "path": "microsoft/knowledge/manufacturing/carry-assembly-fields-through-assembly-posting.md"
        }
      ],
      "confidence": "high",
      "domain": "Manufacturing",
      "suggested-code-omission-reason": "each posting path needs its own subscriber"
    }
  ],
  "suppressed": []
}
```

When no applicable knowledge is available, the report is:

```json
{
  "skill": {
    "id": "al-manufacturing-review",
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

- [table 5832 "Capacity Ledger Entry"](../../../../objects/table/5832.md) (possibly related: a code span names it)
- [codeunit 5407 "Prod. Order Status Management"](../../../../objects/codeunit/5407.md) (possibly related: a code span names it)
- [codeunit 5510 "Production Journal Mgt"](../../../../objects/codeunit/5510.md) (possibly related: a code span names it)
- [codeunit 5406 "Output Jnl.-Expl. Route"](../../../../objects/codeunit/5406.md) (possibly related: a code span names it)
- [report 5405 "Calc. Consumption"](../../../../objects/report/5405.md) (possibly related: a code span names it)
- [codeunit 99000822 "Mfg. Item Jnl.-Post Line"](../../../../objects/codeunit/99000822.md) (possibly related: a code span names it)
- [codeunit 900 "Assembly-Post"](../../../../objects/codeunit/900.md) (possibly related: a code span names it)
- [table 904 "Assemble-to-Order Link"](../../../../objects/table/904.md) (possibly related: a code span names it)
- [table 99000764 "Routing Line"](../../../../objects/table/99000764.md) (possibly related: a code span names it)
- [table 99000830 "Planning Routing Line"](../../../../objects/table/99000830.md) (possibly related: a code span names it)
- [table 5409 "Prod. Order Routing Line"](../../../../objects/table/5409.md) (possibly related: a code span names it)
- [codeunit 99000773 "Calculate Prod. Order"](../../../../objects/codeunit/99000773.md) (possibly related: a code span names it)
- [codeunit 99000818 "Mfg. Carry Out Action"](../../../../objects/codeunit/99000818.md) (possibly related: a code span names it)
- [codeunit 333 "Req. Wksh.-Make Order"](../../../../objects/codeunit/333.md) (possibly related: a code span names it)
- [table 5407 "Prod. Order Component"](../../../../objects/table/5407.md) (possibly related: a code span names it)
- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)
- [table 910 "Posted Assembly Header"](../../../../objects/table/910.md) (possibly related: a code span names it)
- [table 911 "Posted Assembly Line"](../../../../objects/table/911.md) (possibly related: a code span names it)
- [report 99001015 "Calculate Subcontracts"](../../../../objects/report/99001015.md) (possibly related: a code span names it)

## Changed by

- [#314 Measure and improve how agents discover knowledge (ADO 663696)](../../../../changes/bcquality/314.md), 2026-12-10
- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at 1fee36f, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
