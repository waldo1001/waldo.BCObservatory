---
id: guideline/microsoft/knowledge/inventory/carry-item-journal-fields-to-item-and-phys-inventory-ledger
type: guideline
title: Carry item journal fields to item and physical inventory ledger entries
summary: Item Jnl.-Post Line posts every item journal line, including physical inventory journal lines. A tracked line is first split into one line per lot or serial; the split copies the whole Item Journal Line record, so table extension fields on the journal line survive it.
tier: official
language: en
tags:
  - item-journal-line
  - phys-inventory-journal
  - phys-inventory-ledger-entry
  - item-ledger-entry
  - onbeforeinsertphysinvtledgentry
  - onafterinititemledgentry
  - insertphysinventoryentry
  - item-jnl-post-line
  - inventory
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
  input_hash: 773d10124fbbd3b96889f5435284f6c7c1090fd9
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-item-journal-fields-to-item-and-phys-inventory-ledger.md
    title: "microsoft/BCQuality: Carry item journal fields to item and physical inventory ledger entries"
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
    - to: object/codeunit/22
      title: codeunit 22 "Item Jnl.-Post Line"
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
repo_path: microsoft/knowledge/inventory/carry-item-journal-fields-to-item-and-phys-inventory-ledger.md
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
  - InitItemLedgEntry
  - OnAfterInitItemLedgEntry
  - InsertPhysInventoryEntry
  - ItemJournalLine
  - LastSplitItemJournalLine
  - OnBeforeInsertPhysInvtLedgEntry
---

# Carry item journal fields to item and physical inventory ledger entries

> Item Jnl.-Post Line posts every item journal line, including physical inventory journal lines. A tracked line is first split into one line per lot or serial; the split copies the whole Item Journal Line record, so table extension fields on the journal line survive it.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-item-journal-fields-to-item-and-phys-inventory-ledger.md) · microsoft layer · inventory · BC all · tier official · derived

## Description

`Item Jnl.-Post Line` posts every item journal line, including physical inventory journal lines. A tracked line is first split into one line per lot or serial; the split copies the whole `Item Journal Line` record, so table extension fields on the journal line survive it. Each split line then produces an `Item Ledger Entry` through `InitItemLedgEntry`, which assigns named fields one by one and raises `OnAfterInitItemLedgEntry` before the insert.

A physical inventory line also produces one `Phys. Inventory Ledger Entry`. `InsertPhysInventoryEntry` builds it field by field from the original, unsplit journal line and raises `OnBeforeInsertPhysInvtLedgEntry(var PhysInventoryLedgerEntry, ItemJournalLine, LastSplitItemJournalLine)` before `Insert(true)`. The `ItemJournalLine` parameter is the original line; `LastSplitItemJournalLine` is only the last split part.

## Best Practice

Add the field to `Item Journal Line` and to each ledger table the plan needs. Copy it to the item ledger entry in `OnAfterInitItemLedgEntry` on `Item Jnl.-Post Line`, the same subscriber that document posting uses; see carry sales line fields to the item ledger. Copy it to the physical inventory ledger entry in `OnBeforeInsertPhysInvtLedgEntry`, reading from the `ItemJournalLine` parameter.

Values entered for each counted lot belong to the item tracking lines, not to the journal line; see [carry item tracking line fields to item ledger entries](carry-item-tracking-line-fields-to-item-ledger-entries.md). Post inventory changes only through item journals; see [post item ledger changes through item journals](../scm/post-item-ledger-changes-through-item-journals.md).

See sample: [`carry-item-journal-fields-to-item-and-phys-inventory-ledger.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-item-journal-fields-to-item-and-phys-inventory-ledger.good.al).

## Anti Pattern

Give the field the same number on `Phys. Inventory Ledger Entry` and expect it to be copied: the entry is built field by field, so it stays empty. Do not treat a quantity or lot/serial value from `LastSplitItemJournalLine` as representing the whole count. An extension field copied unchanged to each split, like `Count Team Code`, is not lost when read from the last split. The bad sample's defect is patching posted item ledger entries by document number rather than copying the value during posting.

See sample: [`carry-item-journal-fields-to-item-and-phys-inventory-ledger.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-item-journal-fields-to-item-and-phys-inventory-ledger.bad.al).

## References

- [Item Jnl.-Post Line, InitItemLedgEntry, split and InsertPhysInventoryEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Posting/ItemJnlPostLine.Codeunit.al).
- [Phys. Inventory Ledger Entry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Counting/Journal/PhysInventoryLedgerEntry.Table.al).
- [Count, adjust and reclassify inventory using journals](https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-count-adjust-reclassify).

## Examples

- [Good: carry-item-journal-fields-to-item-and-phys-inventory-ledger.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-item-journal-fields-to-item-and-phys-inventory-ledger.good.al)
- [Bad: carry-item-journal-fields-to-item-and-phys-inventory-ledger.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-item-journal-fields-to-item-and-phys-inventory-ledger.bad.al)

## Names

- [codeunit 22 "Item Jnl.-Post Line"](../../../../objects/codeunit/22.md) (possibly related: a code span names it)
- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)
- [table 32 "Item Ledger Entry"](../../../../objects/table/32.md) (possibly related: a code span names it)
- [table 281 "Phys. Inventory Ledger Entry"](../../../../objects/table/281.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
