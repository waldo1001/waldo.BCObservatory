---
id: guideline/microsoft/knowledge/inventory/item-reclassification-posts-two-entries-from-one-journal-line
type: guideline
title: Item reclassification posts two entries from one journal line
summary: A line in the item reclassification journal is an Item Journal Line with Entry Type set to Transfer. Item Jnl.-Post Line turns it into two kinds of item ledger entries. The negative entry is built by InitItemLedgEntry at Location Code.
tier: official
language: en
tags:
  - item-reclassification-journal
  - item-journal-line
  - entry-type-transfer
  - new-location-code
  - inserttransferentry
  - onafterinititemledgentry
  - onbeforeinserttransferentry
  - item-ledger-entry
  - item-jnl-post-line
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
  input_hash: a46033959b8cdfd1549d51414bc06d77a09fe178
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/item-reclassification-posts-two-entries-from-one-journal-line.md
    title: "microsoft/BCQuality: Item reclassification posts two entries from one journal line"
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
    - to: object/table/83
      title: table 83 "Item Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/22
      title: codeunit 22 "Item Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/32
      title: table 32 "Item Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/inventory/item-reclassification-posts-two-entries-from-one-journal-line.md
layer: microsoft
kind: rule
domain: inventory
bc_version:
  - 28..
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - InitItemLedgEntry
  - InsertTransferEntry
  - OnAfterInitItemLedgEntry
  - OnBeforeInsertTransferEntry
---

# Item reclassification posts two entries from one journal line

> A line in the item reclassification journal is an Item Journal Line with Entry Type set to Transfer. Item Jnl.-Post Line turns it into two kinds of item ledger entries. The negative entry is built by InitItemLedgEntry at Location Code.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/item-reclassification-posts-two-entries-from-one-journal-line.md) · microsoft layer · inventory · BC 28.. · tier official · derived

## Description

A line in the item reclassification journal is an `Item Journal Line` with `Entry Type` set to `Transfer`. `Item Jnl.-Post Line` turns it into two kinds of item ledger entries. The negative entry is built by `InitItemLedgEntry` at `Location Code`. After that entry is applied, `InsertTransferEntry` creates the positive entry. Unless the item uses average cost, it creates one positive entry for each entry the negative entry applies to, so one journal line can produce several positive entries.

In the BC28 and BC29 W1 Base Application, `InsertTransferEntry` also calls `InitItemLedgEntry`, so `OnAfterInitItemLedgEntry` runs for the negative entry and for every positive entry, with the same journal line. Use the event signature from the target symbols; the samples omit the unused entry-number parameter, which is `Integer` in those releases. Only after that event does `InsertTransferEntry` set the positive entry's values:

- `Quantity` becomes the applied quantity. `InitItemLedgEntry` gave every transfer entry the negated journal quantity, so for a normal positive journal line it is negative.
- `Location Code` comes from `New Location Code`.
- Lot and serial numbers come from `New Lot No.` and `New Serial No.`, and the expiration date from `New Item Expiration Date`.

It then raises `OnBeforeInsertTransferEntry(var NewItemLedgerEntry, var OldItemLedgerEntry, var ItemJournalLine)`. When the entry is inserted, it takes its dimensions from `New Dimension Set ID`.

## Best Practice

For a value that is the same on both sides, add the field to `Item Journal Line` and `Item Ledger Entry`. Copy it in `OnAfterInitItemLedgEntry`, the same subscriber that other item postings use; see [carry item journal fields to item and physical inventory ledger](carry-item-journal-fields-to-item-and-phys-inventory-ledger.md). It reaches the negative entry and all positive entries without extra code.

For a value that the reclassification changes, follow the standard `New ...` pattern. Add a second journal field, for example `New Storage Zone`. Copy the old value in `OnAfterInitItemLedgEntry`, then overwrite it with the new value in `OnBeforeInsertTransferEntry`, which runs only for the positive entries.

Transfer orders post through other codeunits but reach the same events; see [carry transfer line fields to the item ledger](../warehouse/carry-transfer-line-fields-to-item-ledger.md).

See sample: [`item-reclassification-posts-two-entries-from-one-journal-line.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/item-reclassification-posts-two-entries-from-one-journal-line.good.al).

## Anti Pattern

Tell the two sides apart inside `OnAfterInitItemLedgEntry` with `Quantity > 0` or `Location Code`. At that point every transfer entry of a normal line is still negative and still at the old location, so the new value is never used. Another mistake is to set the value on the negative entry and expect the positive entry to inherit it. The positive entry is built again from the journal line, not copied from the negative entry.

See sample: [`item-reclassification-posts-two-entries-from-one-journal-line.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/item-reclassification-posts-two-entries-from-one-journal-line.bad.al).

## References

- [Item Jnl.-Post Line, InitItemLedgEntry, ApplyItemLedgEntry and InsertTransferEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Posting/ItemJnlPostLine.Codeunit.al).
- [Item Ledger Entry, CopyTrackingFromNewItemJnlLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Ledger/ItemLedgerEntry.Table.al).
- [Item Journal Line, IsReclass](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Journal/ItemJournalLine.Table.al).

## Examples

- [Good: item-reclassification-posts-two-entries-from-one-journal-line.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/item-reclassification-posts-two-entries-from-one-journal-line.good.al)
- [Bad: item-reclassification-posts-two-entries-from-one-journal-line.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/item-reclassification-posts-two-entries-from-one-journal-line.bad.al)

## Names

- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)
- [codeunit 22 "Item Jnl.-Post Line"](../../../../objects/codeunit/22.md) (possibly related: a code span names it)
- [table 32 "Item Ledger Entry"](../../../../objects/table/32.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
