---
id: guideline/microsoft/knowledge/warehouse/carry-source-line-fields-to-warehouse-receipt-and-shipment-lines
type: guideline
title: Carry source line fields to warehouse receipt and shipment lines
summary: When a user creates a warehouse shipment or receipt from a source document, the warehouse line is built field by field, not with TransferFields. "Sales Warehouse Mgt." builds a Warehouse Shipment Line from a Sales Line, and "Purchases Warehouse Mgt."
tier: official
language: en
tags:
  - warehouse-receipt-line
  - warehouse-shipment-line
  - sales-warehouse-mgt
  - purchases-warehouse-mgt
  - onbeforecreateshptlinefromsalesline
  - onpurchline2receiptlineonafterupdatereceiptline
  - whse-create-source-document
  - warehouse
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
  input_hash: a99965d84725c86d1de9b4c44ec500ff4daef153
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.md
    title: "microsoft/BCQuality: Carry source line fields to warehouse receipt and shipment lines"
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
    - to: object/codeunit/5991
      title: codeunit 5991 "Sales Warehouse Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7321
      title: table 7321 "Warehouse Shipment Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5992
      title: codeunit 5992 "Purchases Warehouse Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7317
      title: table 7317 "Warehouse Receipt Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/warehouse/carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.md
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
  - OnBeforeWhseShptLineInsert
  - OnBeforeCreateShptLineFromSalesLine
  - OnPurchLine2ReceiptLineOnAfterUpdateReceiptLine
  - OnAfterCreateShptLineFromSalesLine
  - OnAfterCreateRcptLineFromPurchLine
---

# Carry source line fields to warehouse receipt and shipment lines

> When a user creates a warehouse shipment or receipt from a source document, the warehouse line is built field by field, not with TransferFields. "Sales Warehouse Mgt." builds a Warehouse Shipment Line from a Sales Line, and "Purchases Warehouse Mgt."

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

When a user creates a warehouse shipment or receipt from a source document, the warehouse line is built field by field, not with `TransferFields`. `"Sales Warehouse Mgt."` builds a `Warehouse Shipment Line` from a `Sales Line`, and `"Purchases Warehouse Mgt."` builds a `Warehouse Receipt Line` from a `Purchase Line`. Both then call `"Whse. Create Source Document"` to insert the line. A custom field on the source line therefore does not reach the warehouse line unless an extension copies it.

Each source type raises its own events, with different naming styles. The insert events in `"Whse. Create Source Document"`, such as `OnBeforeWhseShptLineInsert`, receive only the warehouse line, not the source line.

## Best Practice

Add the field to the warehouse line with the same number and type as on the source line, and copy it in the source-specific event that runs just before the insert:

- Sales line to shipment line: `OnBeforeCreateShptLineFromSalesLine` on `"Sales Warehouse Mgt."`, which passes the shipment line by `var` and the sales line.
- Purchase line to receipt line: `OnPurchLine2ReceiptLineOnAfterUpdateReceiptLine` on `"Purchases Warehouse Mgt."`, which passes the receipt line by `var` and the purchase line.

Other sources, such as sales return orders, purchase return orders and transfers, build their warehouse lines in their own codeunits and raise their own events. Plan one subscriber per source type the feature needs, and confirm each event in the target version's symbols. Keeping the same field number lets the next hop, from warehouse line to posted warehouse line, copy the value by `TransferFields`; see [carry warehouse document fields to posted warehouse documents](carry-warehouse-document-fields-to-posted-warehouse-documents.md).

See sample: [`carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.good.al).

## Anti Pattern

Copy the value in `OnAfterCreateShptLineFromSalesLine` or `OnAfterCreateRcptLineFromPurchLine` and call `Modify`. Those events run after the line is inserted, so every warehouse line costs an extra write. Alternatively, subscribe to `OnBeforeWhseShptLineInsert` and read the source line again from the warehouse line's source fields, which adds a database read per line for data the source-specific event already passes.

See sample: [`carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.bad.al).

## References

- [Sales Warehouse Mgt., FromSalesLine2ShptLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Document/SalesWarehouseMgt.Codeunit.al).
- [Purchases Warehouse Mgt., PurchLine2ReceiptLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Document/PurchasesWarehouseMgt.Codeunit.al).
- [Whse. Create Source Document, line insert](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Request/WhseCreateSourceDocument.Codeunit.al).

## Examples

- [Good: carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.good.al)
- [Bad: carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.bad.al)

## Names

- [codeunit 5991 "Sales Warehouse Mgt."](../../../../objects/codeunit/5991.md) (possibly related: a code span names it)
- [table 7321 "Warehouse Shipment Line"](../../../../objects/table/7321.md) (possibly related: a code span names it)
- [codeunit 5992 "Purchases Warehouse Mgt."](../../../../objects/codeunit/5992.md) (possibly related: a code span names it)
- [table 7317 "Warehouse Receipt Line"](../../../../objects/table/7317.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
