---
id: guideline/microsoft/knowledge/inventory/carry-demand-fields-through-planning-lines-to-supply-orders
type: guideline
title: Carry demand fields through planning lines to supply orders
summary: A purchase or production order created by carry-out sees only the Requisition Line. It never reads the sales line that caused the demand. Each hop copies named fields, so a custom sales line field reaches the supply order only if an extension copies it at every hop.
tier: official
language: en
tags:
  - requisition-line
  - inventory-profile
  - calculate-plan
  - order-planning
  - req-wksh-make-order
  - carry-out-action
  - onmaintainplanninglineonbeforereqlineinsert
  - onaftertransferfromunplanneddemand
  - onafterinitpurchorderline
  - oninsertprodorderlinewithreqline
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
  input_hash: 030d6a3d109f3bb175cd212309b765f90350d979
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-demand-fields-through-planning-lines-to-supply-orders.md
    title: "microsoft/BCQuality: Carry demand fields through planning lines to supply orders"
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
    - to: object/table/246
      title: table 246 "Requisition Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000854
      title: codeunit 99000854 "Inventory Profile Offsetting"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/99000853
      title: table 99000853 "Inventory Profile"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5522
      title: codeunit 5522 "Order Planning Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5520
      title: table 5520 "Unplanned Demand"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/333
      title: codeunit 333 "Req. Wksh.-Make Order"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/99001020
      title: report 99001020 "Carry Out Action Msg. - Plan."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000813
      title: codeunit 99000813 "Carry Out Action"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000818
      title: codeunit 99000818 "Mfg. Carry Out Action"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5406
      title: table 5406 "Prod. Order Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000862
      title: codeunit 99000862 "Sales Line Invt. Profile"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/inventory/carry-demand-fields-through-planning-lines-to-supply-orders.md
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
  - OnAfterTransferInventoryProfileFromSalesLine
  - MaintainPlanningLine
  - OnMaintainPlanningLineOnBeforeReqLineInsert
  - DemandInvtProfile
  - OnAfterTransferFromUnplannedDemand
  - InitPurchOrderLine
  - InsertProductionOrder
  - OnInsertProdOrderWithReqLine
  - InsertProdOrderLine
  - OnInsertProdOrderLineWithReqLine
  - OnAfterInitPurchOrderLine
  - CheckInsert
  - OnBeforeCheckInsertFinalizePurchaseOrderHeader
  - OnAfterPurchOrderLineInsert
---

# Carry demand fields through planning lines to supply orders

> A purchase or production order created by carry-out sees only the Requisition Line. It never reads the sales line that caused the demand. Each hop copies named fields, so a custom sales line field reaches the supply order only if an extension copies it at every hop.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-demand-fields-through-planning-lines-to-supply-orders.md) · microsoft layer · inventory · BC all · tier official · derived

## Description

A purchase or production order created by carry-out sees only the `Requisition Line`. It never reads the sales line that caused the demand. Each hop copies named fields, so a custom sales line field reaches the supply order only if an extension copies it at every hop.

How the requisition line is filled depends on the route:

- Calculate Plan (planning worksheet or requisition worksheet). The planning engine `Inventory Profile Offsetting` reads demand into `Inventory Profile` records. For sales lines this is `Sales Line Invt. Profile.TransferInventoryProfileFromSalesLine`, which ends with `OnAfterTransferInventoryProfileFromSalesLine`. `MaintainPlanningLine` then creates the requisition line from the supply profile and raises `OnMaintainPlanningLineOnBeforeReqLineInsert`, passing `DemandInvtProfile`. The engine does not fill `Demand Order No.` on these lines.
- Order Planning. `Order Planning Mgt.` builds `Unplanned Demand` records and calls `Requisition Line.TransferFromUnplannedDemand`. This sets `Demand Type`, `Demand Subtype`, `Demand Order No.` and `Demand Line No.`, then raises `OnAfterTransferFromUnplannedDemand`.
- Get Sales Orders for drop shipments and special orders. See carry sales line fields to drop shipment and special order purchase lines.

Carry-out then builds the supply order from the requisition line:

- Purchase. `Req. Wksh.-Make Order` (codeunit 333) runs `InitPurchOrderLine`, which ends with `OnAfterInitPurchOrderLine(PurchaseLine, RequisitionLine)` before the insert. Report `Carry Out Action Msg. - Plan.` also uses this codeunit, so the planning worksheet and Order Planning share this hop.
- Production. `Carry Out Action` (codeunit 99000813) hands production lines to `Mfg. Carry Out Action`. `InsertProductionOrder` raises `OnInsertProdOrderWithReqLine` for a new header, and `InsertProdOrderLine` raises `OnInsertProdOrderLineWithReqLine` before the `Prod. Order Line` insert.

## Best Practice

Add the field to `Sales Line`, `Inventory Profile`, `Requisition Line` and each target table. Then subscribe once per hop:

- `OnAfterTransferInventoryProfileFromSalesLine` on `Sales Line Invt. Profile`: copy the sales value to the profile.
- `OnMaintainPlanningLineOnBeforeReqLineInsert` on `Inventory Profile Offsetting`: copy from `DemandInvtProfile` to the requisition line. First check that `DemandInvtProfile."Source Type"` is `Database::"Sales Line"`. Some call sites pass a supply profile in that parameter.
- `OnAfterTransferFromUnplannedDemand` on `Requisition Line`: when `UnplannedDemand."Demand Type"` is `Sales`, get the sales line from the demand keys and copy the value.
- `OnAfterInitPurchOrderLine` on `Req. Wksh.-Make Order` and `OnInsertProdOrderLineWithReqLine` on `Mfg. Carry Out Action`: copy from the requisition line. Both run before the insert, so assign without `Modify`.

A planning line maps to one demand only when the item's reordering policy is Order. With Lot-for-Lot, Fixed Reorder Qty. or Maximum Qty., one line can cover several demands. The event sees only the demand that created the line, and later demands merge into it without raising it. Say in the design which demand wins, or limit the feature to Order items.

A header field needs more care. `Req. Wksh.-Make Order` groups lines into one purchase header by vendor, currency, ship-to and similar fields. If the value must split orders, set `CheckInsert` in `OnBeforeCheckInsertFinalizePurchaseOrderHeader`. Carry-out must still run through the standard workflow; see [carry out requisition actions through the standard workflow](../scm/carry-out-requisition-actions-through-the-standard-workflow.md). Routing fields have their own planning path; see copy routing line fields on both the refresh and the planning path.

See sample: [`carry-demand-fields-through-planning-lines-to-supply-orders.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-demand-fields-through-planning-lines-to-supply-orders.good.al).

## Anti Pattern

Look up the sales line from `Demand Order No.` when the purchase line is created, and test only with Order Planning. Lines from Calculate Plan have no demand reference, so the field stays blank on most planned orders. `Copy to Req. Wksh` in the carry-out options also clears the demand fields on the copied line. Patching the purchase line in `OnAfterPurchOrderLineInsert` with `Modify` adds a write per line and still has no source.

See sample: [`carry-demand-fields-through-planning-lines-to-supply-orders.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-demand-fields-through-planning-lines-to-supply-orders.bad.al).

## References

- [Sales Line Invt. Profile, TransferInventoryProfileFromSalesLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Document/SalesLineInvtProfile.Codeunit.al).
- [Inventory Profile Offsetting, MaintainPlanningLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/InventoryProfileOffsetting.Codeunit.al).
- [Requisition Line, TransferFromUnplannedDemand](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Requisition/RequisitionLine.Table.al).
- [Req. Wksh.-Make Order, InitPurchOrderLine and header grouping](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Requisition/ReqWkshMakeOrder.Codeunit.al).
- [Carry Out Action, CarryOutToReqWksh](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Requisition/CarryOutAction.Codeunit.al).
- [Mfg. Carry Out Action, InsertProductionOrder and InsertProdOrderLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Inventory/Requisition/MfgCarryOutAction.Codeunit.al).

## Examples

- [Good: carry-demand-fields-through-planning-lines-to-supply-orders.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-demand-fields-through-planning-lines-to-supply-orders.good.al)
- [Bad: carry-demand-fields-through-planning-lines-to-supply-orders.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/carry-demand-fields-through-planning-lines-to-supply-orders.bad.al)

## Names

- [table 246 "Requisition Line"](../../../../objects/table/246.md) (possibly related: a code span names it)
- [codeunit 99000854 "Inventory Profile Offsetting"](../../../../objects/codeunit/99000854.md) (possibly related: a code span names it)
- [table 99000853 "Inventory Profile"](../../../../objects/table/99000853.md) (possibly related: a code span names it)
- [codeunit 5522 "Order Planning Mgt."](../../../../objects/codeunit/5522.md) (possibly related: a code span names it)
- [table 5520 "Unplanned Demand"](../../../../objects/table/5520.md) (possibly related: a code span names it)
- [codeunit 333 "Req. Wksh.-Make Order"](../../../../objects/codeunit/333.md) (possibly related: a code span names it)
- [report 99001020 "Carry Out Action Msg. - Plan."](../../../../objects/report/99001020.md) (possibly related: a code span names it)
- [codeunit 99000813 "Carry Out Action"](../../../../objects/codeunit/99000813.md) (possibly related: a code span names it)
- [codeunit 99000818 "Mfg. Carry Out Action"](../../../../objects/codeunit/99000818.md) (possibly related: a code span names it)
- [table 5406 "Prod. Order Line"](../../../../objects/table/5406.md) (possibly related: a code span names it)
- [codeunit 99000862 "Sales Line Invt. Profile"](../../../../objects/codeunit/99000862.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
