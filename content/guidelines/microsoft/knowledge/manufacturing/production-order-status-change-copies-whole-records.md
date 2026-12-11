---
id: guideline/microsoft/knowledge/manufacturing/production-order-status-change-copies-whole-records
type: guideline
title: Production order status changes copy whole records
summary: A production order moves from Planned or Firm Planned to Released and then to Finished through "Prod. Order Status Management". Each step creates new rows in the same tables with the new Status, which is part of the primary key, and deletes the old rows.
tier: official
language: en
tags:
  - production-order
  - prod-order-line
  - prod-order-component
  - prod-order-routing-line
  - prod-order-status-management
  - change-status
  - finished-production-order
  - tableextension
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
  input_hash: e77c230bae8440f0772b0604ab7c632d174691aa
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/production-order-status-change-copies-whole-records.md
    title: "microsoft/BCQuality: Production order status changes copy whole records"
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
    - to: object/codeunit/5407
      title: codeunit 5407 "Prod. Order Status Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5405
      title: table 5405 "Production Order"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5406
      title: table 5406 "Prod. Order Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5409
      title: table 5409 "Prod. Order Routing Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5407
      title: table 5407 "Prod. Order Component"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/manufacturing/production-order-status-change-copies-whole-records.md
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
  - TransProdOrder
  - OnCopyFromProdOrder
  - OnCopyFromProdOrderLine
  - OnCopyFromProdOrderRoutingLine
  - OnCopyFromProdOrderComp
  - ToProdOrder
  - OnAfterTransProdOrder
---

# Production order status changes copy whole records

> A production order moves from Planned or Firm Planned to Released and then to Finished through "Prod. Order Status Management". Each step creates new rows in the same tables with the new Status, which is part of the primary key, and deletes the old rows.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/production-order-status-change-copies-whole-records.md) · microsoft layer · manufacturing · BC all · tier official · derived

## Description

A production order moves from Planned or Firm Planned to Released and then to Finished through `"Prod. Order Status Management"`. Each step creates new rows in the same tables with the new `Status`, which is part of the primary key, and deletes the old rows. `TransProdOrder` starts with `ToProdOrder := FromProdOrder`, and the line, routing line and component transfers start with the same record assignment (`ToProdOrderLine := FromProdOrderLine` and so on) before the new key values are set.

A record assignment copies every field of the record, including table extension fields. A custom field on `Production Order`, `Prod. Order Line`, `Prod. Order Routing Line` or `Prod. Order Component` therefore survives a status change with no extra code.

## Best Practice

Add the field once, on the production order table that owns it, and rely on the status change to carry it. No mirror table is needed, because a finished order lives in the same tables as a released one.

Use the copy events only to change a value on the way, for example to clear or recalculate it for the new status: `OnCopyFromProdOrder`, `OnCopyFromProdOrderLine`, `OnCopyFromProdOrderRoutingLine` and `OnCopyFromProdOrderComp` on `"Prod. Order Status Management"` run after the copy and before the new row is modified. A new header can get a new number from its number series in this step; read the new number from `ToProdOrder`, not from the old order.

See sample: [`production-order-status-change-copies-whole-records.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/production-order-status-change-copies-whole-records.good.al).

## Anti Pattern

Copy the field again in a subscriber to `OnAfterTransProdOrder` by reading the new order and calling `Modify`. The value is already there, the extra write costs a database call per order, and a subscriber that reads the old order by its old number after the change finds nothing, because the old rows are deleted.

See sample: [`production-order-status-change-copies-whole-records.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/production-order-status-change-copies-whole-records.bad.al).

## References

- [Prod. Order Status Management, TransProdOrder and the line, routing and component transfers](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Document/ProdOrderStatusManagement.Codeunit.al).

## Examples

- [Good: production-order-status-change-copies-whole-records.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/production-order-status-change-copies-whole-records.good.al)
- [Bad: production-order-status-change-copies-whole-records.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/production-order-status-change-copies-whole-records.bad.al)

## Names

- [codeunit 5407 "Prod. Order Status Management"](../../../../objects/codeunit/5407.md) (possibly related: a code span names it)
- [table 5405 "Production Order"](../../../../objects/table/5405.md) (possibly related: a code span names it)
- [table 5406 "Prod. Order Line"](../../../../objects/table/5406.md) (possibly related: a code span names it)
- [table 5409 "Prod. Order Routing Line"](../../../../objects/table/5409.md) (possibly related: a code span names it)
- [table 5407 "Prod. Order Component"](../../../../objects/table/5407.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
