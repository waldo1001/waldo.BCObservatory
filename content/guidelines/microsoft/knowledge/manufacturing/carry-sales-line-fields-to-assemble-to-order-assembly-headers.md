---
id: guideline/microsoft/knowledge/manufacturing/carry-sales-line-fields-to-assemble-to-order-assembly-headers
type: guideline
title: Carry sales line fields to assemble-to-order assembly headers
summary: An assemble-to-order sales line owns an Assembly Header through table "Assemble-to-Order Link". When standard sales line fields change, Sales Line calls its public AutoAsmToOrder, which calls UpdateAsmFromSalesLine on the link.
tier: official
language: en
tags:
  - assemble-to-order
  - assemble-to-order-link
  - assembly-header
  - sales-line
  - autoasmtoorder
  - onbeforeasmheadermodify
  - onbeforeneedssynchronization
  - synchronizeasmfromsalesline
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
  input_hash: 96158a26a46a695a27ae57ad64bf10d621cc70ec
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-sales-line-fields-to-assemble-to-order-assembly-headers.md
    title: "microsoft/BCQuality: Carry sales line fields to assemble-to-order assembly headers"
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
    - to: object/table/900
      title: table 900 "Assembly Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/904
      title: table 904 "Assemble-to-Order Link"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/manufacturing/carry-sales-line-fields-to-assemble-to-order-assembly-headers.md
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
  - AutoAsmToOrder
  - UpdateAsmFromSalesLine
  - NeedsSynchronization
  - SynchronizeAsmFromSalesLine
  - OnBeforeAsmHeaderModify
  - OnValidate
  - OnBeforeNeedsSynchronization
---

# Carry sales line fields to assemble-to-order assembly headers

> An assemble-to-order sales line owns an Assembly Header through table "Assemble-to-Order Link". When standard sales line fields change, Sales Line calls its public AutoAsmToOrder, which calls UpdateAsmFromSalesLine on the link.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-sales-line-fields-to-assemble-to-order-assembly-headers.md) · microsoft layer · manufacturing · BC all · tier official · derived

## Description

An assemble-to-order sales line owns an `Assembly Header` through table `"Assemble-to-Order Link"`. When standard sales line fields change, `Sales Line` calls its public `AutoAsmToOrder`, which calls `UpdateAsmFromSalesLine` on the link. For a new link, the link inserts the assembly header and synchronizes it. For an existing one, it first asks `NeedsSynchronization`, which compares only standard fields: item, location, shipment date, variant, bin, dimensions, quantity, unit of measure, planning flexibility and reservation. If none differ, it exits without touching the assembly header.

Synchronization (`SynchronizeAsmFromSalesLine`) copies the standard values field by field and raises `OnBeforeAsmHeaderModify(var AssemblyHeader; var SalesLine)` just before `Modify(true)`.

## Best Practice

Add the field to `Assembly Header` and copy it from the sales line in `OnBeforeAsmHeaderModify` on table `"Assemble-to-Order Link"`. That covers the first creation and every later synchronization.

If a change to the custom field alone must reach an existing assembly order, two more steps are needed. In the sales line field's `OnValidate`, call `AutoAsmToOrder()`. Then subscribe to `OnBeforeNeedsSynchronization(AssemblyHeader; SalesLine; var Result; var IsHandled)` on the same table and, only when your field differs, set `Result := true` and `IsHandled := true`. Leave both untouched otherwise, so the standard comparison still decides for standard fields.

See sample: [`carry-sales-line-fields-to-assemble-to-order-assembly-headers.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-sales-line-fields-to-assemble-to-order-assembly-headers.good.al).

## Anti Pattern

Copy the field only in `OnBeforeAsmHeaderModify` and expect later changes to flow: an edit to the custom field alone leaves the assembly order with the old value, because `NeedsSynchronization` sees no standard difference. The opposite mistake is to answer `OnBeforeNeedsSynchronization` with `IsHandled := true` on every call, which replaces the standard comparison and stops item, quantity and date changes from reaching the assembly order.

See sample: [`carry-sales-line-fields-to-assemble-to-order-assembly-headers.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-sales-line-fields-to-assemble-to-order-assembly-headers.bad.al).

## References

- [Assemble-to-Order Link, UpdateAsm, NeedsSynchronization and SynchronizeAsmFromSalesLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Assembly/Document/AssembletoOrderLink.Table.al).
- [Sales Line, AutoAsmToOrder](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Document/SalesLine.Table.al).

## Examples

- [Good: carry-sales-line-fields-to-assemble-to-order-assembly-headers.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-sales-line-fields-to-assemble-to-order-assembly-headers.good.al)
- [Bad: carry-sales-line-fields-to-assemble-to-order-assembly-headers.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-sales-line-fields-to-assemble-to-order-assembly-headers.bad.al)

## Names

- [table 900 "Assembly Header"](../../../../objects/table/900.md) (possibly related: a code span names it)
- [table 904 "Assemble-to-Order Link"](../../../../objects/table/904.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
