---
id: guideline/microsoft/knowledge/inventory/carry-item-tracking-line-fields-to-item-ledger-entries
type: guideline
title: Carry item tracking line fields to item ledger entries
summary: "A value typed per lot or serial on the Item Tracking Lines page travels through four records: the page's temporary Tracking Specification, the source line's Reservation Entry rows, the split Item Journal Line, and the Item Ledger Entry. Each hop uses a different mechanism:"
tier: official
language: en
tags:
  - item-tracking
  - tracking-specification
  - reservation-entry
  - item-tracking-lines
  - oncreatereserventryextrafields
  - onafterentriesareidentical
  - onaftermovefields
  - onaftercopytrackingfromspec
  - onaftercopytrackingfromitemjnlline
  - lot-no-information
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
  input_hash: d9af330305cd71866a31ad24844711f51dc5eedb
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-item-tracking-line-fields-to-item-ledger-entries.md
    title: "microsoft/BCQuality: Carry item tracking line fields to item ledger entries"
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
    - change/bcquality/295
  related:
    - to: object/table/336
      title: table 336 "Tracking Specification"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/337
      title: table 337 "Reservation Entry"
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
    - to: object/codeunit/99000830
      title: codeunit 99000830 "Create Reserv. Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/22
      title: codeunit 22 "Item Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6505
      title: table 6505 "Lot No. Information"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/inventory/carry-item-tracking-line-fields-to-item-ledger-entries.md
layer: microsoft
kind: rule
domain: inventory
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
  - RegisterChange
  - CreateEntry
  - EntriesAreIdentical
  - OnAfterEntriesAreIdentical
  - ModifyFieldsWithinFilter
  - CopyTrackingFromSpec
  - OnAfterCopyTrackingFromSpec
  - InitItemLedgEntry
  - CopyTrackingFromItemJnlLine
  - OnAfterCopyTrackingFromItemJnlLine
  - TransferFields
---

# Carry item tracking line fields to item ledger entries

> A value typed per lot or serial on the Item Tracking Lines page travels through four records: the page's temporary Tracking Specification, the source line's Reservation Entry rows, the split Item Journal Line, and the Item Ledger Entry. Each hop uses a different mechanism:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-item-tracking-line-fields-to-item-ledger-entries.md) · microsoft layer · inventory · BC all · tier official · derived

## Description

A value typed per lot or serial on the Item Tracking Lines page travels through four records: the page's temporary `Tracking Specification`, the source line's `Reservation Entry` rows, the split `Item Journal Line`, and the `Item Ledger Entry`. Each hop uses a different mechanism:

- **Page to reservation entry, new line.** `RegisterChange` builds the entry with `"Create Reserv. Entry"` and raises `OnCreateReservEntryExtraFields(var InsertReservEntry, OldTrackingSpecification, NewTrackingSpecification)` before `CreateEntry`.
- **Page to reservation entry, changed line.** The page decides whether a line changed with `EntriesAreIdentical`, which compares standard fields only, and raises `OnAfterEntriesAreIdentical`. Fields shared by a lot are written back in `ModifyFieldsWithinFilter`, which raises `OnAfterMoveFields(var TrkgSpec, var ReservEntry)`.
- **Reservation entry to page, and to posting.** The page loads entries with `TransferFields(ReservEntry)`. Posting builds its tracking specifications in `"Item Tracking Management".SumUpItemTracking`, also with `TransferFields(ReservEntry)`, summed per lot and serial.
- **Specification to journal line to ledger entry.** `Item Jnl.-Post Line` splits the line and calls `CopyTrackingFromSpec`, which raises `OnAfterCopyTrackingFromSpec` on `Item Journal Line`. `InitItemLedgEntry` calls `CopyTrackingFromItemJnlLine`, which raises `OnAfterCopyTrackingFromItemJnlLine` on `Item Ledger Entry`.

## Best Practice

Give the field the same number and type on `Tracking Specification` and `Reservation Entry`, so both `TransferFields` hops carry it. Add it to `Item Journal Line` and `Item Ledger Entry`. Then subscribe to the five events above: copy on creation, report a difference in `IdenticalArray[2]` when the custom field differs, copy on modification, copy into the split journal line, and copy into the ledger entry.

Because posting sums reservation entries per lot and serial, a value that differs between entries of the same lot keeps only the first entry's value. Use this path for a value that belongs to the tracked unit. When the value describes the lot itself and never differs per document, store it on `Lot No. Information`, keyed by item, variant and lot, and read it from there instead of copying it through posting.

See sample: [`carry-item-tracking-line-fields-to-item-ledger-entries.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-item-tracking-line-fields-to-item-ledger-entries.good.al).

## Anti Pattern

Add the field to `Tracking Specification` and the page only, or give it a different number on `Reservation Entry`. The value is lost when the page closes or when posting rebuilds the specifications. Patching `Item Ledger Entry` after posting by lot number edits a posted entry; see [post item ledger changes through item journals](../scm/post-item-ledger-changes-through-item-journals.md).

See sample: [`carry-item-tracking-line-fields-to-item-ledger-entries.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-item-tracking-line-fields-to-item-ledger-entries.bad.al).

## References

- [Item Tracking Lines page, RegisterChange, EntriesAreIdentical and ModifyFieldsWithinFilter](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/ItemTrackingLines.Page.al).
- [Item Tracking Management, SumUpItemTracking](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/ItemTrackingManagement.Codeunit.al).
- [Item Jnl.-Post Line, split and InitItemLedgEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Posting/ItemJnlPostLine.Codeunit.al).
- [Design details: item tracking and reservations](https://learn.microsoft.com/en-us/dynamics365/business-central/design-details-item-tracking-and-reservations).

## Examples

- [Good: carry-item-tracking-line-fields-to-item-ledger-entries.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-item-tracking-line-fields-to-item-ledger-entries.good.al)
- [Bad: carry-item-tracking-line-fields-to-item-ledger-entries.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-item-tracking-line-fields-to-item-ledger-entries.bad.al)

## Names

- [table 336 "Tracking Specification"](../../../../objects/table/336.md) (possibly related: a code span names it)
- [table 337 "Reservation Entry"](../../../../objects/table/337.md) (possibly related: a code span names it)
- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)
- [table 32 "Item Ledger Entry"](../../../../objects/table/32.md) (possibly related: a code span names it)
- [codeunit 99000830 "Create Reserv. Entry"](../../../../objects/codeunit/99000830.md) (possibly related: a code span names it)
- [codeunit 22 "Item Jnl.-Post Line"](../../../../objects/codeunit/22.md) (possibly related: a code span names it)
- [table 6505 "Lot No. Information"](../../../../objects/table/6505.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
