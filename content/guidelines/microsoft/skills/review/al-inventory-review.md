---
id: guideline/microsoft/skills/review/al-inventory-review
type: guideline
title: AL inventory review
summary: Reviews AL extensions of item tracking, item charge and inventory journal processes against BCQuality guidance.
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
  input_hash: 56a0b90077a931442ae3a4ff3a7ce3be298df544
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/skills/review/al-inventory-review.md
    title: "microsoft/BCQuality: AL inventory review"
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
    - change/bcquality/295
  related:
    - to: object/table/337
      title: table 337 "Reservation Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/336
      title: table 336 "Tracking Specification"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6505
      title: table 6505 "Lot No. Information"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/83
      title: table 83 "Item Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/32
      title: table 32 "Item Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/281
      title: table 281 "Phys. Inventory Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000830
      title: codeunit 99000830 "Create Reserv. Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/page/6510
      title: page 6510 "Item Tracking Lines"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5805
      title: codeunit 5805 "Item Charge Assgnt. (Purch.)"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5807
      title: codeunit 5807 "Item Charge Assgnt. (Sales)"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/22
      title: codeunit 22 "Item Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5401
      title: table 5401 "Item Variant"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/246
      title: table 246 "Requisition Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/99000853
      title: table 99000853 "Inventory Profile"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5718
      title: table 5718 "Nonstock Item"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5777
      title: table 5777 "Item Reference"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/333
      title: codeunit 333 "Req. Wksh.-Make Order"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000854
      title: codeunit 99000854 "Inventory Profile Offsetting"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000862
      title: codeunit 99000862 "Sales Line Invt. Profile"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000818
      title: codeunit 99000818 "Mfg. Carry Out Action"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000813
      title: codeunit 99000813 "Carry Out Action"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5703
      title: codeunit 5703 "Catalog Item Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5701
      title: codeunit 5701 "Item Subst."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5720
      title: codeunit 5720 "Item Reference Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/skills/review/al-inventory-review.md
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
  - CreateEntry
  - OnAfterCopyTrackingFromSpec
  - OnAfterCopyTrackingFromItemJnlLine
  - OnBeforeSuggestAssgnt
  - IsHandled
  - OnAssignItemCharges
  - ItemChargesAssigned
  - OnBeforeInsertPhysInvtLedgEntry
  - LastSplitItemJournalLine
  - OnAfterInitItemLedgEntry
  - OnAfterPurchOrderLineInsert
  - OnInsertProdOrderLineOnAfterProdOrderLineInsert
  - OnMaintainPlanningLineOnBeforeReqLineInsert
  - DemandInvtProfile
  - OnInsert
  - OnAfterAssignItemValues
  - OnAfterValidate
---

# AL inventory review

> Reviews AL extensions of item tracking, item charge and inventory journal processes against BCQuality guidance.

[Skill on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/skills/review/al-inventory-review.md) · microsoft layer · review skill · BC all · tier official · derived

Reviews AL source changes against the `inventory` knowledge domain in BCQuality. This is a leaf action skill composed by `al-code-review`.

## Source

Use READ's **Bounded retrieval for review skills** workflow with `-Domain inventory`. Consume every catalog page across enabled layers before applying this leaf's Relevance and Worklist; preserve each exact catalog path and open complete bodies only for exact paths selected by the Worklist. If the helper or prepared index is unavailable or invalid, use READ's explicit path-discovery and bounded native-read fallback.

## Relevance

Apply READ's frontmatter matching rules against the task context. Use the target version from `app.json` when available and `[al]` for technologies. Retain conditionally applicable files only when configured; cap resulting confidence at `medium` and name every unknown dimension in the finding message.

Return `not-applicable` when the input contains none of the following: code that creates `Reservation Entry` rows or extends `Tracking Specification`, `Reservation Entry`, `Lot No. Information`, item charge assignment tables, `Item Journal Line`, `Item Ledger Entry` or `Phys. Inventory Ledger Entry`, or event subscribers to `Create Reserv. Entry`, the `Item Tracking Lines` page, `Item Charge Assgnt. (Purch.)`, `Item Charge Assgnt. (Sales)` or `Item Jnl.-Post Line`; item journal lines with entry type Transfer (reclassification), or code reading variant requirements from `Item`, `Item Variant` or `Inventory Setup`. Also review inputs that extend `Requisition Line`, `Inventory Profile`, `Item`, `Nonstock Item` or `Item Reference`, or subscribe to `Req. Wksh.-Make Order`, `Inventory Profile Offsetting`, `Sales Line Invt. Profile`, `Mfg. Carry Out Action`, `Carry Out Action`, `Catalog Item Management`, `Item Subst.` or `Item Reference Management`.

## Worklist

Match relevant entries against the changed objects and subscribers named in Relevance. The following targeted checks cover the reviewable `inventory` articles:

- Code inserts `Reservation Entry` rows directly (`Init` and `Insert` with hand-filled source fields or a computed `Entry No.`) to assign lot or serial numbers, instead of `"Create Reserv. Entry".CreateReservEntryFor` and `CreateEntry` — `assign-lot-and-serial-tracking-from-code-through-create-reserv-entry`.
- A field added to `Tracking Specification` has no field with the same number on `Reservation Entry`, or it is expected on `Item Ledger Entry` with no subscriber to `OnAfterCopyTrackingFromSpec` and `OnAfterCopyTrackingFromItemJnlLine`, or it is patched on posted item ledger entries by lot — `carry-item-tracking-line-fields-to-item-ledger-entries`.
- A subscriber to `OnBeforeSuggestAssgnt` sets `IsHandled` to replace the item charge suggestion, or an `OnAssignItemCharges` subscriber takes over other captions, loses rounding remainders, leaves handling fields cleared on eligible lines, or never sets `ItemChargesAssigned` — `add-a-custom-item-charge-distribution-method`.
- A field expected on `Phys. Inventory Ledger Entry` is mirrored by number with no copy in `OnBeforeInsertPhysInvtLedgEntry`, that subscriber uses a split-specific quantity or tracking value from `LastSplitItemJournalLine` as if it represented the whole line, or code patches posted item ledger entries to propagate the journal value — `carry-item-journal-fields-to-item-and-phys-inventory-ledger`. Reading a field copied unchanged to every split, such as Count Team Code, is not a lost-value defect.
- An `OnAfterInitItemLedgEntry` subscriber branches on `Quantity > 0`, `Positive` or `Location Code` to choose a new value for transfer entries, or a value set only on the negative entry is expected on the positive one — `item-reclassification-posts-two-entries-from-one-journal-line`.
- Code reads `Variant Mandatory if Exists` from the setup or the item alone instead of `Item.IsVariantMandatory()`, assigns `Variant Code` with `:=` on a line that is posted, or validates `Bin Code` before `Variant Code` — `check-variant-requirements-through-item-is-variant-mandatory`.
- A planned value is read from `Sales Line` only through `Requisition Line."Demand Order No."`, a subscriber to `OnAfterPurchOrderLineInsert` or `OnInsertProdOrderLineOnAfterProdOrderLineInsert` sets a custom field and calls `Modify`, an `OnMaintainPlanningLineOnBeforeReqLineInsert` subscriber copies from `DemandInvtProfile` without a `"Source Type"` check, or a requisition field reaches `Purchase Line` but not `Prod. Order Line` when manufactured items are in scope — `carry-demand-fields-through-planning-lines-to-supply-orders`.
- An item default lives in an `Item` table-extension `OnInsert` trigger or an insert subscriber that exits when `not RunTrigger`, a `Sales Line` `OnAfterAssignItemValues` or `No.` validate subscriber exits on `IsTemporary()`, or a line default is set in a page-extension `OnAfterValidate` of `No.` — `catalog-items-substitutions-and-item-references-set-sales-lines-differently`.

Resolve layer conflicts per READ. When no inventory knowledge exists, emit `no-knowledge`; when knowledge exists but no article matches the changed code, emit `completed` with no findings.

## Action

Evaluate every worklist article against the changed objects and the subscribers that touch the process.

- Emit `major` for a subscriber that modifies posted ledger entries, that performs external side effects during posting preview, that declares a parameter the publisher does not have, or that subscribes to an event that does not exist or is not available to the app's target.
- Emit `minor` for a missing copy path, a mismatched field number or a copy-and-modify subscriber on posted document tables.
- Do not emit applicability-only information.

Set confidence to `high` when the table extensions and subscribers involved are all visible, and `medium` when the source table extension or the target table is outside the input. Domain-scoped agent findings follow DO's precision bar and remain capped at `minor`/`medium`.

Provide `suggested-code` only for a complete, local replacement. Otherwise set `suggested-code-omission-reason`.

Outcome selection follows DO: `completed`, `no-knowledge`, `not-applicable`, `partial`, or `failed`.

## Output

Output conforms to the DO findings-report contract. Every finding this skill emits MUST set `findings[].domain` to `"Inventory"`. A populated example:

```json
{
  "skill": {
    "id": "al-inventory-review",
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
      "id": "microsoft/knowledge/inventory/add-a-custom-item-charge-distribution-method.md",
      "severity": "major",
      "message": "The weight-based distribution overwrites Item Charge Assignment rows after Suggest Item Charge Assignment runs instead of adding a distribution method handled through the suggestion events.",
      "location": {
        "file": "src/Inventory/ItemChargeByWeight.Codeunit.al",
        "line": 18
      },
      "references": [
        {
          "path": "microsoft/knowledge/inventory/add-a-custom-item-charge-distribution-method.md"
        }
      ],
      "confidence": "high",
      "domain": "Inventory",
      "suggested-code-omission-reason": "needs an enum value and the matching suggestion subscriber"
    }
  ],
  "suppressed": []
}
```

When no applicable knowledge is available, the report is:

```json
{
  "skill": {
    "id": "al-inventory-review",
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

- [table 337 "Reservation Entry"](../../../../objects/table/337.md) (possibly related: a code span names it)
- [table 336 "Tracking Specification"](../../../../objects/table/336.md) (possibly related: a code span names it)
- [table 6505 "Lot No. Information"](../../../../objects/table/6505.md) (possibly related: a code span names it)
- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)
- [table 32 "Item Ledger Entry"](../../../../objects/table/32.md) (possibly related: a code span names it)
- [table 281 "Phys. Inventory Ledger Entry"](../../../../objects/table/281.md) (possibly related: a code span names it)
- [codeunit 99000830 "Create Reserv. Entry"](../../../../objects/codeunit/99000830.md) (possibly related: a code span names it)
- [page 6510 "Item Tracking Lines"](../../../../objects/page/6510.md) (possibly related: a code span names it)
- [codeunit 5805 "Item Charge Assgnt. (Purch.)"](../../../../objects/codeunit/5805.md) (possibly related: a code span names it)
- [codeunit 5807 "Item Charge Assgnt. (Sales)"](../../../../objects/codeunit/5807.md) (possibly related: a code span names it)
- [codeunit 22 "Item Jnl.-Post Line"](../../../../objects/codeunit/22.md) (possibly related: a code span names it)
- [table 5401 "Item Variant"](../../../../objects/table/5401.md) (possibly related: a code span names it)
- [table 246 "Requisition Line"](../../../../objects/table/246.md) (possibly related: a code span names it)
- [table 99000853 "Inventory Profile"](../../../../objects/table/99000853.md) (possibly related: a code span names it)
- [table 5718 "Nonstock Item"](../../../../objects/table/5718.md) (possibly related: a code span names it)
- [table 5777 "Item Reference"](../../../../objects/table/5777.md) (possibly related: a code span names it)
- [codeunit 333 "Req. Wksh.-Make Order"](../../../../objects/codeunit/333.md) (possibly related: a code span names it)
- [codeunit 99000854 "Inventory Profile Offsetting"](../../../../objects/codeunit/99000854.md) (possibly related: a code span names it)
- [codeunit 99000862 "Sales Line Invt. Profile"](../../../../objects/codeunit/99000862.md) (possibly related: a code span names it)
- [codeunit 99000818 "Mfg. Carry Out Action"](../../../../objects/codeunit/99000818.md) (possibly related: a code span names it)
- [codeunit 99000813 "Carry Out Action"](../../../../objects/codeunit/99000813.md) (possibly related: a code span names it)
- [codeunit 5703 "Catalog Item Management"](../../../../objects/codeunit/5703.md) (possibly related: a code span names it)
- [codeunit 5701 "Item Subst."](../../../../objects/codeunit/5701.md) (possibly related: a code span names it)
- [codeunit 5720 "Item Reference Management"](../../../../objects/codeunit/5720.md) (possibly related: a code span names it)

## Changed by

- [#314 Measure and improve how agents discover knowledge (ADO 663696)](../../../../changes/bcquality/314.md), 2026-12-10
- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at 1fee36f, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
