---
id: guideline/microsoft/knowledge/sales-purchase/carry-sales-line-fields-to-drop-shipment-and-special-order-purchase-lines
type: guideline
title: Carry sales line fields to drop shipment and special order purchase lines
summary: A purchase line linked to a sales line for a drop shipment or a special order is never created with TransferFields. There are two routes, and they copy different things.
tier: official
language: en
tags:
  - drop-shipment
  - special-order
  - purch-get-drop-shpt
  - dist-integration
  - transfldsfromsalestopurchline
  - onaftertransfldsfromsalestopurchline
  - requisition-line
  - req-wksh-make-order
  - onafterinsertreqwkshline
  - onafterinitpurchorderline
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
  input_hash: 5ea2f0a3d5dd89a1e2fa060fde602c7edc48a8bb
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-line-fields-to-drop-shipment-and-special-order-purchase-lines.md
    title: "microsoft/BCQuality: Carry sales line fields to drop shipment and special order purchase lines"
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
    - change/bcquality/296
  related:
    - to: object/codeunit/76
      title: codeunit 76 "Purch.-Get Drop Shpt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5702
      title: codeunit 5702 "Dist. Integration"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/6620
      title: codeunit 6620 "Copy Document Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/698
      title: report 698 "Get Sales Orders"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/246
      title: table 246 "Requisition Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/333
      title: codeunit 333 "Req. Wksh.-Make Order"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1314
      title: codeunit 1314 "Purch. Doc. From Sales Doc."
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/carry-sales-line-fields-to-drop-shipment-and-special-order-purchase-lines.md
layer: microsoft
kind: rule
domain: sales-purchase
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
  - GetSpecialOrders
  - TransfldsFromSalesToPurchLine
  - OnAfterTransfldsFromSalesToPurchLine
  - FromSalesLine
  - ToPurchaseLine
  - OnBeforeInsertReqWkshLine
  - OnAfterInitPurchOrderLine
  - OnAfterPurchaseLineInsert
---

# Carry sales line fields to drop shipment and special order purchase lines

> A purchase line linked to a sales line for a drop shipment or a special order is never created with TransferFields. There are two routes, and they copy different things.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-line-fields-to-drop-shipment-and-special-order-purchase-lines.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

A purchase line linked to a sales line for a drop shipment or a special order is never created with `TransferFields`. There are two routes, and they copy different things.

From the purchase order, `Get Sales Order` runs `Purch.-Get Drop Shpt.` and `Get Special Order` runs `GetSpecialOrders` in `Dist. Integration`. Both call `TransfldsFromSalesToPurchLine` on `Copy Document Mgt.`. Despite its name, that method validates a short list of fields one by one: type, number, variant, location, unit of measure, quantity, descriptions and dimensions. It ends with `OnAfterTransfldsFromSalesToPurchLine`, raised before the purchase line is inserted.

From the requisition worksheet, the `Get Sales Orders` report creates `Requisition Line` records from the sales lines, and `Req. Wksh.-Make Order` later creates the purchase lines from those requisition lines. This route never calls `TransfldsFromSalesToPurchLine`, and the purchase line sees only the requisition line, not the sales line. The `Create Purchase Order` action on a sales order (`Purch. Doc. From Sales Doc.`) also builds requisition lines, but not with `Get Sales Orders`; if users rely on it, test that path separately.

## Best Practice

For the purchase order route, subscribe to `OnAfterTransfldsFromSalesToPurchLine` and copy the value from `FromSalesLine` to `ToPurchaseLine`. One subscriber covers both drop shipments and special orders.

For the requisition route, add the field to `Requisition Line`. Copy it from the sales line in `OnBeforeInsertReqWkshLine` on the `Get Sales Orders` report, then from the requisition line to the purchase line in `OnAfterInitPurchOrderLine` on `Req. Wksh.-Make Order`. Both events run before the insert, so assign without `Modify`.

Test both routes, for a drop shipment and for a special order.

See sample: [`carry-sales-line-fields-to-drop-shipment-and-special-order-purchase-lines.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-line-fields-to-drop-shipment-and-special-order-purchase-lines.good.al).

## Anti Pattern

Give `Purchase Line` a field with the same number as on `Sales Line` and expect it to be copied. Or subscribe only to `OnAfterPurchaseLineInsert` on `Purch.-Get Drop Shpt.` and `Modify` the line. The first copies nothing. The second covers only one of the routes and adds a write per line.

See sample: [`carry-sales-line-fields-to-drop-shipment-and-special-order-purchase-lines.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-line-fields-to-drop-shipment-and-special-order-purchase-lines.bad.al).

## References

- [Copy Document Mgt., TransfldsFromSalesToPurchLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Utilities/CopyDocumentMgt.Codeunit.al).
- [Purch.-Get Drop Shpt.](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Document/PurchGetDropShpt.Codeunit.al).
- [Dist. Integration, GetSpecialOrders](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/DistIntegration.Codeunit.al).
- [Get Sales Orders report, InsertReqWkshLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Document/GetSalesOrders.Report.al).
- [Req. Wksh.-Make Order, InitPurchOrderLine and InsertPurchOrderLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Requisition/ReqWkshMakeOrder.Codeunit.al).
- [Purch. Doc. From Sales Doc., CreatePurchaseOrder](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Document/PurchDocFromSalesDoc.Codeunit.al).

## Examples

- [Good: carry-sales-line-fields-to-drop-shipment-and-special-order-purchase-lines.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-line-fields-to-drop-shipment-and-special-order-purchase-lines.good.al)
- [Bad: carry-sales-line-fields-to-drop-shipment-and-special-order-purchase-lines.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-line-fields-to-drop-shipment-and-special-order-purchase-lines.bad.al)

## Names

- [codeunit 76 "Purch.-Get Drop Shpt."](../../../../objects/codeunit/76.md) (possibly related: a code span names it)
- [codeunit 5702 "Dist. Integration"](../../../../objects/codeunit/5702.md) (possibly related: a code span names it)
- [codeunit 6620 "Copy Document Mgt."](../../../../objects/codeunit/6620.md) (possibly related: a code span names it)
- [report 698 "Get Sales Orders"](../../../../objects/report/698.md) (possibly related: a code span names it)
- [table 246 "Requisition Line"](../../../../objects/table/246.md) (possibly related: a code span names it)
- [codeunit 333 "Req. Wksh.-Make Order"](../../../../objects/codeunit/333.md) (possibly related: a code span names it)
- [codeunit 1314 "Purch. Doc. From Sales Doc."](../../../../objects/codeunit/1314.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
