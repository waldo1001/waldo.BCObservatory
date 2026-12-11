---
id: guideline/microsoft/knowledge/warehouse/carry-fields-to-warehouse-entries-through-the-warehouse-journal-line
type: guideline
title: Carry fields to warehouse entries through the warehouse journal line
summary: Every Warehouse Entry is created by "Whse. Jnl.-Register Line" from a Warehouse Journal Line. The entry is initialized field by field, not with TransferFields, and OnBeforeInsertWhseEntry runs just before the insert with the entry by var and the journal line.
tier: official
language: en
tags:
  - warehouse-entry
  - warehouse-journal-line
  - whse-jnl-register-line
  - onbeforeinsertwhseentry
  - wms-management
  - oncreatewhsejnlline
  - onaftercreatewhsejnlline
  - item-journal-line
  - bin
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
  input_hash: 94470b1d08e42b5c79973f6623b6de5fcf60d635
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.md
    title: "microsoft/BCQuality: Carry fields to warehouse entries through the warehouse journal line"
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
    - to: object/table/7312
      title: table 7312 "Warehouse Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7301
      title: codeunit 7301 "Whse. Jnl.-Register Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7311
      title: table 7311 "Warehouse Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/83
      title: table 83 "Item Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7302
      title: codeunit 7302 "WMS Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/warehouse/carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.md
layer: microsoft
kind: rule
domain: warehouse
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
  - TransferFields
  - OnBeforeInsertWhseEntry
  - OnAfterCreateWhseJnlLine
  - CreateWhseJnlLine
---

# Carry fields to warehouse entries through the warehouse journal line

> Every Warehouse Entry is created by "Whse. Jnl.-Register Line" from a Warehouse Journal Line. The entry is initialized field by field, not with TransferFields, and OnBeforeInsertWhseEntry runs just before the insert with the entry by var and the journal line.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

Every `Warehouse Entry` is created by `"Whse. Jnl.-Register Line"` from a `Warehouse Journal Line`. The entry is initialized field by field, not with `TransferFields`, and `OnBeforeInsertWhseEntry` runs just before the insert with the entry by `var` and the journal line. A custom field reaches the entry only if it is on the warehouse journal line and a subscriber copies it.

How the value gets onto the warehouse journal line depends on the path. When a sales or purchase document is posted at a location that uses bins, the posting routine builds the warehouse journal line from the item journal line through `"WMS Management".CreateWhseJnlLine`, which ends with `OnAfterCreateWhseJnlLine` passing the journal line by `var` and the `Item Journal Line`. Splitting that line by item tracking copies the whole record, so extension fields survive. Warehouse journals and the registering of warehouse activities such as picks and put-aways build their journal lines in other code.

## Best Practice

Add the field to `Warehouse Journal Line` and `Warehouse Entry`, and copy it in `OnBeforeInsertWhseEntry` on `"Whse. Jnl.-Register Line"`. That subscriber covers every path that creates warehouse entries. For document posting, put the value on the item journal line first, as carry sales line fields to the item ledger describes, then copy it to the warehouse journal line in `OnAfterCreateWhseJnlLine` on `"WMS Management"`.

For any other path the feature needs, such as registering a pick, confirm in the target version where its warehouse journal line is built before designing the subscriber; do not assume it passes through `CreateWhseJnlLine`. Warehouse and item ledgers must stay consistent; see [reconcile warehouse adjustments with the item ledger](../scm/reconcile-warehouse-adjustments-with-the-item-ledger.md).

See sample: [`carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.good.al).

## Anti Pattern

Find warehouse entries after posting by source document and `Modify` them, or set the field only on the warehouse receipt or shipment line and expect it to appear on the warehouse entries. The entries are built from warehouse journal lines, not from warehouse document lines, and editing posted entries afterwards bypasses the register.

See sample: [`carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.bad.al).

## References

- [Whse. Jnl.-Register Line, InitWhseEntry and InsertWhseEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Journal/WhseJnlRegisterLine.Codeunit.al).
- [WMS Management, CreateWhseJnlLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Journal/WMSManagement.Codeunit.al).
- [Item Tracking Management, SplitWhseJnlLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/ItemTrackingManagement.Codeunit.al).

## Examples

- [Good: carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.good.al)
- [Bad: carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.bad.al)

## Names

- [table 7312 "Warehouse Entry"](../../../../objects/table/7312.md) (possibly related: a code span names it)
- [codeunit 7301 "Whse. Jnl.-Register Line"](../../../../objects/codeunit/7301.md) (possibly related: a code span names it)
- [table 7311 "Warehouse Journal Line"](../../../../objects/table/7311.md) (possibly related: a code span names it)
- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)
- [codeunit 7302 "WMS Management"](../../../../objects/codeunit/7302.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
