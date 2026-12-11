---
id: guideline/microsoft/knowledge/sales-purchase/get-return-receipt-lines-copies-custom-fields-from-the-return-order-line
type: guideline
title: Get Return Receipt Lines copies custom fields from the return order line
summary: Posting a return order with receive only creates a Return Receipt Line; for purchases, ship only creates a Return Shipment Line. Those posted lines get custom fields by TransferFields, as mirror sales fields on every TransferFields target explains.
tier: official
language: en
tags:
  - return-receipt-line
  - return-shipment-line
  - insertinvlinefromretrcptline
  - insertinvlinefromretshptline
  - onaftercopyfieldsfromreturnreceiptline
  - onaftercopyfieldsfromreturnshipmentline
  - get-return-receipt-lines
  - sales-cr-memo
  - purchase-cr-memo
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
  input_hash: a62cffb438380770a09e82641ec15f8b6f8e4f44
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/get-return-receipt-lines-copies-custom-fields-from-the-return-order-line.md
    title: "microsoft/BCQuality: Get Return Receipt Lines copies custom fields from the return order line"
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
    - to: object/table/6661
      title: table 6661 "Return Receipt Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6651
      title: table 6651 "Return Shipment Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/page/6638
      title: page 6638 "Get Return Receipt Lines"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/6638
      title: codeunit 6638 "Sales-Get Return Receipts"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/page/6648
      title: page 6648 "Get Return Shipment Lines"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/6648
      title: codeunit 6648 "Purch.-Get Return Shipments"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/get-return-receipt-lines-copies-custom-fields-from-the-return-order-line.md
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
  - InsertInvLineFromRetRcptLine
  - InsertInvLineFromRetShptLine
  - OnAfterInsertEvent
---

# Get Return Receipt Lines copies custom fields from the return order line

> Posting a return order with receive only creates a Return Receipt Line; for purchases, ship only creates a Return Shipment Line. Those posted lines get custom fields by TransferFields, as mirror sales fields on every TransferFields target explains.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/get-return-receipt-lines-copies-custom-fields-from-the-return-order-line.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

Posting a return order with receive only creates a `Return Receipt Line`; for purchases, ship only creates a `Return Shipment Line`. Those posted lines get custom fields by `TransferFields`, as [mirror sales fields on every TransferFields target](mirror-sales-fields-on-every-transferfields-target.md) explains. The credit memo is created later with `Get Return Receipt Lines` (`Sales-Get Return Receipts`) or `Get Return Shipment Lines` (`Purch.-Get Return Shipments`).

That second step does not copy from the posted line. `InsertInvLineFromRetRcptLine` on `Return Receipt Line` reads the open return order line with `Get` and assigns it to the new credit memo line. It then sets a fixed list of fields from the posted line, such as `Variant Code`, `Location Code` and `Return Reason Code`, and resets the quantities. `InsertInvLineFromRetShptLine` on `Return Shipment Line` does the same for purchases.

So a custom field on the credit memo line carries the current value of the return order line. A value written only to the posted receipt line, for example during posting, is not copied. A value changed on the return order after the receipt also reaches the credit memo. If the return order line no longer exists, the routine raises an error for a normal line.

Each routine raises an event after its fixed field list and before the quantity is validated and the line is inserted: `OnAfterCopyFieldsFromReturnReceiptLine(var ReturnReceiptLine; var SalesLine)` on `Return Receipt Line`, and `OnAfterCopyFieldsFromReturnShipmentLine(var ReturnShipmentLine; var PurchaseLine)` on `Return Shipment Line`.

## Best Practice

Decide which value the credit memo must carry. When it must be the received or shipped value, mirror the field on the posted return line and copy it in the event: assign it from the posted line to the new line, without `Modify`. When it should follow the return order line, no subscriber is needed.

Test a return order that is received in two parts and invoiced through `Get Return Receipt Lines`, and change the field on the return order between the receipts.

Lines copied with `Get Posted Document Lines to Reverse` or Copy Document take another path; see [Copy Document drops custom line fields when it recalculates lines](copy-document-recalculate-lines-drops-custom-line-fields.md).

See sample: [`get-return-receipt-lines-copies-custom-fields-from-the-return-order-line.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/get-return-receipt-lines-copies-custom-fields-from-the-return-order-line.good.al).

## Anti Pattern

Mirror the field on `Return Receipt Line`, test the posted receipt, and assume the credit memo line is filled from it. Then patch the credit memo line in a subscriber to `OnAfterInsertEvent` with `Modify`, which adds a write and still misses the purchase side.

See sample: [`get-return-receipt-lines-copies-custom-fields-from-the-return-order-line.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/get-return-receipt-lines-copies-custom-fields-from-the-return-order-line.bad.al).

## References

- [Return Receipt Line, InsertInvLineFromRetRcptLine and its events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/History/ReturnReceiptLine.Table.al).
- [Return Shipment Line, InsertInvLineFromRetShptLine and its events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/History/ReturnShipmentLine.Table.al).
- [Sales-Get Return Receipts, CreateInvLines](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Document/SalesGetReturnReceipts.Codeunit.al).
- [Purch.-Get Return Shipments](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Document/PurchGetReturnShipments.Codeunit.al).

## Examples

- [Good: get-return-receipt-lines-copies-custom-fields-from-the-return-order-line.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/get-return-receipt-lines-copies-custom-fields-from-the-return-order-line.good.al)
- [Bad: get-return-receipt-lines-copies-custom-fields-from-the-return-order-line.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/get-return-receipt-lines-copies-custom-fields-from-the-return-order-line.bad.al)

## Names

- [table 6661 "Return Receipt Line"](../../../../objects/table/6661.md) (possibly related: a code span names it)
- [table 6651 "Return Shipment Line"](../../../../objects/table/6651.md) (possibly related: a code span names it)
- [page 6638 "Get Return Receipt Lines"](../../../../objects/page/6638.md) (possibly related: a code span names it)
- [codeunit 6638 "Sales-Get Return Receipts"](../../../../objects/codeunit/6638.md) (possibly related: a code span names it)
- [page 6648 "Get Return Shipment Lines"](../../../../objects/page/6648.md) (possibly related: a code span names it)
- [codeunit 6648 "Purch.-Get Return Shipments"](../../../../objects/codeunit/6648.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
