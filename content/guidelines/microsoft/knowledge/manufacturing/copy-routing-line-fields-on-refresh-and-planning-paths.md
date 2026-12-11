---
id: guideline/microsoft/knowledge/manufacturing/copy-routing-line-fields-on-refresh-and-planning-paths
type: guideline
title: Copy routing line fields on both the refresh and the planning path
summary: A production order gets its Prod. Order Routing Line records from the master Routing Line in one of two ways. Every copy assigns named fields, so a custom routing field is not carried by itself.
tier: official
language: en
tags:
  - routing-line
  - prod-order-routing-line
  - planning-routing-line
  - calculate-prod-order
  - refresh-production-order
  - onaftercopyfromroutingline
  - onaftertransferfromroutingline
  - onaftercopyfromplanningroutingline
  - carry-out-action
  - work-center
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
  input_hash: dc0497faa463dfe756af12164c0be568fa12ed37
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/copy-routing-line-fields-on-refresh-and-planning-paths.md
    title: "microsoft/BCQuality: Copy routing line fields on both the refresh and the planning path"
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
    - to: object/table/5409
      title: table 5409 "Prod. Order Routing Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/99000764
      title: table 99000764 "Routing Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/99001025
      title: report 99001025 "Refresh Production Order"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000819
      title: codeunit 99000819 "Mfg. Planning Line Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/99000830
      title: table 99000830 "Planning Routing Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000773
      title: codeunit 99000773 "Calculate Prod. Order"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/manufacturing/copy-routing-line-fields-on-refresh-and-planning-paths.md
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
  - TransferRouting
  - InitProdOrderRoutingLine
  - TransferFromRoutingLine
  - OnAfterTransferFromRoutingLine
  - CopyFromPlanningRoutingLine
  - OnAfterCopyFromPlanningRoutingLine
  - OnAfterCopyFromRoutingLine
  - OnAfterTransferRoutingLine
  - OnAfterInsertEvent
---

# Copy routing line fields on both the refresh and the planning path

> A production order gets its Prod. Order Routing Line records from the master Routing Line in one of two ways. Every copy assigns named fields, so a custom routing field is not carried by itself.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/copy-routing-line-fields-on-refresh-and-planning-paths.md) · microsoft layer · manufacturing · BC all · tier official · derived

## Description

A production order gets its `Prod. Order Routing Line` records from the master `Routing Line` in one of two ways. Every copy assigns named fields, so a custom routing field is not carried by itself.

- Refresh. Report `Refresh Production Order` runs `Calculate Prod. Order.Calculate`, and `TransferRouting` reads the `Routing Line` records of the line's routing and version. `InitProdOrderRoutingLine` calls `Prod. Order Routing Line.CopyFromRoutingLine`, which ends with `OnAfterCopyFromRoutingLine(ProdOrderRoutingLine, RoutingLine)`. Then the line is inserted. A production order created on its page and refreshed goes this way.
- Planning. `Mfg. Planning Line Management` copies `Routing Line` to `Planning Routing Line` with `TransferFromRoutingLine`, which raises `OnAfterTransferFromRoutingLine`. When the planning line is carried out, `Mfg. Carry Out Action.TransferRouting` builds the order's routing lines from the `Planning Routing Line` records with `CopyFromPlanningRoutingLine`, which raises `OnAfterCopyFromPlanningRoutingLine`. This path never reads `Routing Line` and never runs `Calculate Prod. Order.TransferRouting`.

`TransferRouting` also exits when routing lines already exist for the same order, `Routing Reference No.` and `Routing No.`. Prod. order lines that share a routing reference share one set of routing lines.

When the refresh recalculates routings, it first deletes the order's existing routing lines and then builds them again from `Routing Line`. A value typed on a production order routing line is lost. A value copied from the routing comes back.

## Best Practice

Add the field to `Routing Line`, `Planning Routing Line` and `Prod. Order Routing Line`. Subscribe to three table events:

- `OnAfterCopyFromRoutingLine` on `Prod. Order Routing Line`, for refresh.
- `OnAfterTransferFromRoutingLine` on `Planning Routing Line`, for planning.
- `OnAfterCopyFromPlanningRoutingLine` on `Prod. Order Routing Line`, for carry-out.

All three run before the insert, so no `Modify` is needed. Status changes later copy the routing line by record assignment; see [production order status change copies whole records](production-order-status-change-copies-whole-records.md).

If users must be able to change the value per order, say so in the design. A refresh that recalculates routings resets it to the routing value.

See sample: [`copy-routing-line-fields-on-refresh-and-planning-paths.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/copy-routing-line-fields-on-refresh-and-planning-paths.good.al).

## Anti Pattern

Subscribe only to `OnAfterTransferRoutingLine` on `Calculate Prod. Order` and test with a manually created order. Every order created by carrying out the planning worksheet then has an empty field.

Filling the field in `OnAfterInsertEvent` of `Prod. Order Routing Line`, by looking up the `Routing Line`, is also wrong. It costs a `Modify` per operation. For orders from planning it reads the master routing instead of the planning routing lines the order was actually built from.

See sample: [`copy-routing-line-fields-on-refresh-and-planning-paths.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/copy-routing-line-fields-on-refresh-and-planning-paths.bad.al).

## References

- [Calculate Prod. Order: TransferRouting and InitProdOrderRoutingLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Document/CalculateProdOrder.Codeunit.al).
- [Prod. Order Routing Line: CopyFromRoutingLine and CopyFromPlanningRoutingLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Document/ProdOrderRoutingLine.Table.al).
- [Planning Routing Line: TransferFromRoutingLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Routing/PlanningRoutingLine.Table.al).
- [Mfg. Carry Out Action: TransferRouting](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Inventory/Requisition/MfgCarryOutAction.Codeunit.al).
- [Refresh Production Order report](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Document/RefreshProductionOrder.Report.al).

## Examples

- [Good: copy-routing-line-fields-on-refresh-and-planning-paths.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/copy-routing-line-fields-on-refresh-and-planning-paths.good.al)
- [Bad: copy-routing-line-fields-on-refresh-and-planning-paths.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/copy-routing-line-fields-on-refresh-and-planning-paths.bad.al)

## Names

- [table 5409 "Prod. Order Routing Line"](../../../../objects/table/5409.md) (possibly related: a code span names it)
- [table 99000764 "Routing Line"](../../../../objects/table/99000764.md) (possibly related: a code span names it)
- [report 99001025 "Refresh Production Order"](../../../../objects/report/99001025.md) (possibly related: a code span names it)
- [codeunit 99000819 "Mfg. Planning Line Management"](../../../../objects/codeunit/99000819.md) (possibly related: a code span names it)
- [table 99000830 "Planning Routing Line"](../../../../objects/table/99000830.md) (possibly related: a code span names it)
- [codeunit 99000773 "Calculate Prod. Order"](../../../../objects/codeunit/99000773.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
