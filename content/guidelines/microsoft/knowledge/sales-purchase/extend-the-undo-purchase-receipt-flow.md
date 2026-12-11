---
id: guideline/microsoft/knowledge/sales-purchase/extend-the-undo-purchase-receipt-flow
type: guideline
title: Extend the standard Undo Receipt flow
summary: Use Undo Receipt to correct a posted purchase receipt before invoicing, rather than cancelling a posted purchase invoice. The action runs codeunit Undo Purchase Receipt Line on the selected Purch. Rcpt. Line records.
tier: official
language: en
tags:
  - undo-receipt
  - posted-purchase-receipt
  - purch-rcpt-line
  - undo-purchase-receipt-line
  - correction-line
  - partial-receipt
  - onbeforenewpurchrcptlineinsert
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
  input_hash: 9dd86a195ad4c78d438ffa124345a97bea75ee2f
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/extend-the-undo-purchase-receipt-flow.md
    title: "microsoft/BCQuality: Extend the standard Undo Receipt flow"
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
    - to: object/codeunit/5813
      title: codeunit 5813 "Undo Purchase Receipt Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/121
      title: table 121 "Purch. Rcpt. Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/extend-the-undo-purchase-receipt-flow.md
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
  - OnBeforeCheckPurchRcptLine
  - IsHandled
  - OnBeforeNewPurchRcptLineInsert
  - OnAfterUpdateOrderLine
---

# Extend the standard Undo Receipt flow

> Use Undo Receipt to correct a posted purchase receipt before invoicing, rather than cancelling a posted purchase invoice. The action runs codeunit Undo Purchase Receipt Line on the selected Purch. Rcpt. Line records.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/extend-the-undo-purchase-receipt-flow.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

Use **Undo Receipt** to correct a posted purchase receipt before invoicing, rather than cancelling a posted purchase invoice. The action runs codeunit `Undo Purchase Receipt Line` on the selected `Purch. Rcpt. Line` records. The codeunit checks the selected lines, reverses the inventory posting for item lines, inserts a corrective receipt line, and updates the source purchase order; it also corrects the posted warehouse receipt when applicable. The undo targets the selected receipt, not every receipt for the order line.

## Best Practice

For a new action that undoes a receipt, pass the intended receipt-line selection to `Undo Purchase Receipt Line` and let the codeunit perform its checks and updates. To add behavior to the existing action, subscribe to the codeunit rather than to the page action. Choose the event according to what the feature needs:

| Requirement | Event on `Undo Purchase Receipt Line` | Timing and data |
| --- | --- | --- |
| Add a business validation before undoing a line | `OnBeforeCheckPurchRcptLine` | Inspect the original `Purch. Rcpt. Line` and raise an error if your rule fails. Leave `IsHandled` unchanged so the standard checks still run. |
| Set custom values on the corrective receipt line | `OnBeforeNewPurchRcptLineInsert` | The new line has already been copied from the original and assigned its correction values. Set extension fields on `var NewPurchRcptLine` before the standard insert. |
| React to the source order line update | `OnAfterUpdateOrderLine` | The codeunit has updated the source `Purchase Line`. This event is per line; it is not an after-commit notification. |

The record copy already carries extension fields on `Purch. Rcpt. Line`. Keep business references that should identify both the original receipt and its correction. Clear fields that describe only the original record, such as an external message ID assigned when it was exported, in `OnBeforeNewPurchRcptLineInsert`. No extra `Modify` is needed.

See [`extend-the-undo-purchase-receipt-flow.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/extend-the-undo-purchase-receipt-flow.good.al).

## Anti Pattern

Reset `Quantity Received` on the order or delete the posted receipt line to emulate Undo Receipt. That does not reverse the inventory posting or record the correction, and resetting the order line can discard quantities from other valid receipts.

Treat an export message ID that identifies the original transmission as a shared business reference. An integration that uses a populated ID to skip previously exported lines will then skip the corrective line as well. See [`extend-the-undo-purchase-receipt-flow.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/extend-the-undo-purchase-receipt-flow.bad.al).

## Verification scenario

Order 10 units of an item, post two separate receipts of 3 and 2 without invoicing, and undo only the receipt for 2. With an otherwise standard setup, verify that the selected posted receipt has a corrective line for -2, the order still shows 3 received and 7 outstanding, and the item ledger reflects a net receipt of 3. If the extension clears an export message ID, verify that the corrective line has no ID and the original keeps its ID.

## References

- [Microsoft Learn: Undo a receipt or shipment posting](https://learn.microsoft.com/en-us/dynamics365/business-central/finance-how-reverse-journal-posting#to-undo-a-quantity-posting-on-a-posted-purchase-receipt-or-sales-shipment).
- [Microsoft Learn: Undo Purchase Receipt Line events](https://learn.microsoft.com/en-us/dynamics365/business-central/application/base-application/codeunit/microsoft.purchases.history.undo-purchase-receipt-line).
- [Base Application source: Undo Purchase Receipt Line](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/History/UndoPurchaseReceiptLine.Codeunit.al).

## Examples

- [Good: extend-the-undo-purchase-receipt-flow.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/extend-the-undo-purchase-receipt-flow.good.al)
- [Bad: extend-the-undo-purchase-receipt-flow.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/extend-the-undo-purchase-receipt-flow.bad.al)

## Names

- [codeunit 5813 "Undo Purchase Receipt Line"](../../../../objects/codeunit/5813.md) (possibly related: a code span names it)
- [table 121 "Purch. Rcpt. Line"](../../../../objects/table/121.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
