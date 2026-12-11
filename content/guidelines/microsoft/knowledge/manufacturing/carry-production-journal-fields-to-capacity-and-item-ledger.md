---
id: guideline/microsoft/knowledge/manufacturing/carry-production-journal-fields-to-capacity-and-item-ledger
type: guideline
title: Carry production journal fields to capacity and item ledger entries
summary: Posting an output line creates a Capacity Ledger Entry for the operation and, on the last operation, an Item Ledger Entry for the produced item. Posting a consumption line creates an Item Ledger Entry for the component.
tier: official
language: en
tags:
  - capacity-ledger-entry
  - item-ledger-entry
  - output
  - consumption
  - item-jnl-post-line
  - onbeforeinsertcapledgentry
  - onafterinititemledgentry
  - manufacturing
  - production-order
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
  input_hash: bf59ed3ee9f70db296e56cec7695d462e3cae2f1
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-production-journal-fields-to-capacity-and-item-ledger.md
    title: "microsoft/BCQuality: Carry production journal fields to capacity and item ledger entries"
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
    - to: object/table/5832
      title: table 5832 "Capacity Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/32
      title: table 32 "Item Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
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
repo_path: microsoft/knowledge/manufacturing/carry-production-journal-fields-to-capacity-and-item-ledger.md
layer: microsoft
kind: rule
domain: manufacturing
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
  - InsertCapLedgEntry
---

# Carry production journal fields to capacity and item ledger entries

> Posting an output line creates a Capacity Ledger Entry for the operation and, on the last operation, an Item Ledger Entry for the produced item. Posting a consumption line creates an Item Ledger Entry for the component.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-production-journal-fields-to-capacity-and-item-ledger.md) · microsoft layer · manufacturing · BC all · tier official · derived

## Description

Posting an output line creates a `Capacity Ledger Entry` for the operation and, on the last operation, an `Item Ledger Entry` for the produced item. Posting a consumption line creates an `Item Ledger Entry` for the component. All of them are created in `"Item Jnl.-Post Line"` from the `Item Journal Line`, field by field.

`InsertCapLedgEntry` initializes the capacity entry, assigns its fields one by one and raises `OnBeforeInsertCapLedgEntry(var CapLedgEntry; ItemJournalLine; LastOperation)` just before `Insert(true)`. Item ledger entries for output and consumption go through the same initialization as every other item posting and raise `OnAfterInitItemLedgEntry(var NewItemLedgEntry; var ItemJournalLine; var ItemLedgEntryNo)` before insert.

## Best Practice

Once the value is on the journal line (see [carry production order fields to output and consumption lines](carry-production-order-fields-to-output-and-consumption-journal-lines.md)), add the field to the entry tables the feature needs and copy it in those two events. Both are published by `"Item Jnl.-Post Line"`. The item ledger subscriber is shared with every other item posting, including sales, purchases and transfers, so read the journal line's value and leave the entry empty when the line carries none; see carry sales line fields to the item ledger.

Store the field on the entry only when users filter or report on it there; a related table keyed by the entry number avoids the cost on these high-volume tables, as [prefer a related table over stored fields on hot ledgers](../performance/prefer-related-table-over-extension-on-hot-ledgers.md) explains.

See sample: [`carry-production-journal-fields-to-capacity-and-item-ledger.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-production-journal-fields-to-capacity-and-item-ledger.good.al).

## Anti Pattern

Find the capacity or item ledger entries after posting by order number and `Modify` them. The entries are outputs of posting; the subscriber adds a write per entry and runs after the values were already final. See [post item ledger changes through item journals](../scm/post-item-ledger-changes-through-item-journals.md).

See sample: [`carry-production-journal-fields-to-capacity-and-item-ledger.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-production-journal-fields-to-capacity-and-item-ledger.bad.al).

## References

- [Item Jnl.-Post Line, InsertCapLedgEntry and OnAfterInitItemLedgEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Posting/ItemJnlPostLine.Codeunit.al).
- [Mfg. Item Jnl.-Post Line, output posting](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Inventory/Posting/MfgItemJnlPostLine.Codeunit.al).

## Examples

- [Good: carry-production-journal-fields-to-capacity-and-item-ledger.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-production-journal-fields-to-capacity-and-item-ledger.good.al)
- [Bad: carry-production-journal-fields-to-capacity-and-item-ledger.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-production-journal-fields-to-capacity-and-item-ledger.bad.al)

## Names

- [table 5832 "Capacity Ledger Entry"](../../../../objects/table/5832.md) (possibly related: a code span names it)
- [table 32 "Item Ledger Entry"](../../../../objects/table/32.md) (possibly related: a code span names it)
- [codeunit 22 "Item Jnl.-Post Line"](../../../../objects/codeunit/22.md) (possibly related: a code span names it)
- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
