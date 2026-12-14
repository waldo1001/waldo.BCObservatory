---
id: guideline/microsoft/knowledge/manufacturing/carry-production-order-fields-to-output-and-consumption-journal-lines
type: guideline
title: Carry production order fields to output and consumption lines on every path
summary: "Output and consumption are posted from Item Journal Line rows with Order Type Production. Those rows are built field by field, never with TransferFields, and four standard paths build them, each with its own event:"
tier: official
language: en
tags:
  - production-order
  - output-journal
  - consumption-journal
  - production-journal-mgt
  - output-jnl-expl-route
  - calc-consumption
  - copyfromprodorderline
  - copyfromprodordercomp
  - item-journal-line
  - manufacturing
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
  input_hash: 8b29ff4e1cab99816d7f872817ba1e4dd4748bce
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-production-order-fields-to-output-and-consumption-journal-lines.md
    title: "microsoft/BCQuality: Carry production order fields to output and consumption lines on every path"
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
    - to: object/table/83
      title: table 83 "Item Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/tableextension/99000758
      title: tableextension 99000758 "Mfg. Item Journal Line"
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
repo_path: microsoft/knowledge/manufacturing/carry-production-order-fields-to-output-and-consumption-journal-lines.md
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
  - TransferFields
  - CopyFromProdOrderLine
  - CopyFromProdOrderComp
  - OnAfterCopyFromProdOrderLine
  - OnAfterCopyFromProdOrderComp
  - ItemJournalLine
  - ProdOrderLine
---

# Carry production order fields to output and consumption lines on every path

> Output and consumption are posted from Item Journal Line rows with Order Type Production. Those rows are built field by field, never with TransferFields, and four standard paths build them, each with its own event:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-production-order-fields-to-output-and-consumption-journal-lines.md) · microsoft layer · manufacturing · BC all · tier official · derived

## Description

Output and consumption are posted from `Item Journal Line` rows with `Order Type` Production. Those rows are built field by field, never with `TransferFields`, and four standard paths build them, each with its own event:

- **Typed in the output or consumption journal.** Validating `Item No.` calls `CopyFromProdOrderLine` or `CopyFromProdOrderComp` on the `"Mfg. Item Journal Line"` table extension, which end with `OnAfterCopyFromProdOrderLine` and `OnAfterCopyFromProdOrderComp`. Subscribe with `ObjectType::Table` and `Database::"Item Journal Line"`.
- **Production Journal page** (`"Production Journal Mgt"`): `OnBeforeInsertOutputJnlLine(var ItemJournalLine; ProdOrderRtngLine; ProdOrderLine)` and `OnBeforeInsertConsumptionJnlLine(var ItemJournalLine; ProdOrderComp; ProdOrderLine; Level)`.
- **Explode Routing in the output journal** (`"Output Jnl.-Expl. Route"`): `OnBeforeOutputItemJnlLineInsert(var ItemJournalLine; LastOperation)`. It passes no production order line; read it with the line's `Order No.` and `Order Line No.`.
- **Calc. Consumption report**: `OnBeforeInsertItemJnlLine(var ItemJournalLine; ProdOrderComponent)`.

## Best Practice

Add the field to `Item Journal Line` and decide which paths the users of the feature run. Cover each of them with its event. Subscribers bind publisher parameters by name and may omit the ones they do not use, so a Production Journal subscriber that declares only `ItemJournalLine` and `ProdOrderLine` matches both events; see [adding a parameter to an event is not a breaking change](../events/adding-a-parameter-to-an-event-is-not-a-breaking-change.md). When typed consumption or Calc. Consumption passes a component, read the parent production order line using the component's status, order number and order line number. Keep the copy in one procedure that all subscribers call. From the journal line, carry the value to the entries as described in [carry production journal fields to capacity and item ledger entries](carry-production-journal-fields-to-capacity-and-item-ledger.md).

A path the request does not mention is a question for the requester, not one to skip silently: a value that appears only when users work from the Production Journal page is a defect the first time someone explodes a routing instead.

See sample: [`carry-production-order-fields-to-output-and-consumption-journal-lines.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-production-order-fields-to-output-and-consumption-journal-lines.good.al).

## Anti Pattern

Subscribe to only one path, usually the Production Journal page, and assume all output and consumption lines pass through it. Or give the journal line field the same number as the production order field and expect it to be copied: no path uses `TransferFields`, so the value stays empty without any error.

See sample: [`carry-production-order-fields-to-output-and-consumption-journal-lines.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-production-order-fields-to-output-and-consumption-journal-lines.bad.al).

## References

- [Mfg. Item Journal Line, CopyFromProdOrderLine and CopyFromProdOrderComp](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Inventory/Journal/MfgItemJournalLine.TableExt.al).
- [Mfg. Item Journal Mgt., the Item No. validation that calls them](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Inventory/Journal/MfgItemJournalMgt.Codeunit.al).
- [Production Journal Mgt](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Journal/ProductionJournalMgt.Codeunit.al).
- [Output Jnl.-Expl. Route](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Journal/OutputJnlExplRoute.Codeunit.al).
- [Calc. Consumption report](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Document/CalcConsumption.Report.al).

## Examples

- [Good: carry-production-order-fields-to-output-and-consumption-journal-lines.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-production-order-fields-to-output-and-consumption-journal-lines.good.al)
- [Bad: carry-production-order-fields-to-output-and-consumption-journal-lines.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-production-order-fields-to-output-and-consumption-journal-lines.bad.al)

## Names

- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)
- [tableextension 99000758 "Mfg. Item Journal Line"](../../../../objects/tableextension/99000758.md) (possibly related: a code span names it)
- [codeunit 5510 "Production Journal Mgt"](../../../../objects/codeunit/5510.md) (possibly related: a code span names it)
- [codeunit 5406 "Output Jnl.-Expl. Route"](../../../../objects/codeunit/5406.md) (possibly related: a code span names it)

## Changed by

- [#314 Measure and improve how agents discover knowledge (ADO 663696)](../../../../changes/bcquality/314.md), 2026-12-10
- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
