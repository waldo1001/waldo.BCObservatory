---
id: guideline/microsoft/knowledge/warehouse/posted-transfer-documents-copy-fields-one-by-one
type: guideline
title: Posted transfer documents copy fields one by one, not by field number
summary: Sales and purchase posting create posted documents with TransferFields, so a custom field with the same number on the posted table is copied automatically. Transfer posting works differently.
tier: official
language: en
tags:
  - transfer-header
  - transfer-line
  - transfer-shipment-header
  - transfer-receipt-header
  - direct-trans-header
  - copyfromtransferheader
  - copyfromtransferline
  - onaftercopyfromtransferheader
  - tableextension
  - field-number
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
  input_hash: bfe7350a0932285200f8562648841f244350f40d
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/posted-transfer-documents-copy-fields-one-by-one.md
    title: "microsoft/BCQuality: Posted transfer documents copy fields one by one, not by field number"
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
    - to: object/codeunit/5704
      title: codeunit 5704 "TransferOrder-Post Shipment"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5744
      title: table 5744 "Transfer Shipment Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5745
      title: table 5745 "Transfer Shipment Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5705
      title: codeunit 5705 "TransferOrder-Post Receipt"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5746
      title: table 5746 "Transfer Receipt Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5747
      title: table 5747 "Transfer Receipt Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5856
      title: codeunit 5856 "TransferOrder-Post Transfer"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5857
      title: table 5857 "Direct Trans. Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5856
      title: table 5856 "Direct Trans. Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5740
      title: table 5740 "Transfer Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/warehouse/posted-transfer-documents-copy-fields-one-by-one.md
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
  - CopyFromTransferHeader
  - CopyFromTransferLine
  - OnAfterCopyFromTransferHeader
  - OnAfterCopyFromTransferLine
  - OnInsertDirectTransHeaderOnBeforeDirectTransHeaderInsert
  - OnAfterTransferOrderPostShipment
---

# Posted transfer documents copy fields one by one, not by field number

> Sales and purchase posting create posted documents with TransferFields, so a custom field with the same number on the posted table is copied automatically. Transfer posting works differently.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/posted-transfer-documents-copy-fields-one-by-one.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

Sales and purchase posting create posted documents with `TransferFields`, so a custom field with the same number on the posted table is copied automatically. Transfer posting works differently. `TransferOrder-Post Shipment` fills `Transfer Shipment Header` with `CopyFromTransferHeader` and `Transfer Shipment Line` with `CopyFromTransferLine`; `TransferOrder-Post Receipt` does the same for `Transfer Receipt Header` and `Transfer Receipt Line`. These methods assign named fields one by one, so a custom field never reaches the posted transfer even when it has the same number.

Each method ends with an integration event raised before the record is inserted: `OnAfterCopyFromTransferHeader` on both posted header tables and `OnAfterCopyFromTransferLine` on both posted line tables. Direct transfers posted by `TransferOrder-Post Transfer` follow the same rule: `Direct Trans. Line` uses `CopyFromTransferLine` with `OnAfterCopyFromTransferLine`, and `Direct Trans. Header` is filled field by field, with `OnInsertDirectTransHeaderOnBeforeDirectTransHeaderInsert` raised before its insert.

## Best Practice

Add the field to each posted transfer table the plan needs, then copy it in a subscriber to the table's own copy event: `OnAfterCopyFromTransferHeader` on `Transfer Shipment Header` and on `Transfer Receipt Header`, and `OnAfterCopyFromTransferLine` on `Transfer Shipment Line` and `Transfer Receipt Line`. When direct transfers are in scope, also subscribe to `OnAfterCopyFromTransferLine` on `Direct Trans. Line` and to `OnInsertDirectTransHeaderOnBeforeDirectTransHeaderInsert` on `TransferOrder-Post Transfer`.

The record is not inserted yet when these events run, so assign the field without `Modify`. Do not reuse a sales or purchase design that relies on matching field numbers: on transfers it compiles and silently leaves the posted field blank. Posting itself must still go through the transfer codeunits; see [post transfers through shipment and receipt codeunits](../scm/post-transfers-through-shipment-and-receipt-codeunits.md).

See sample: [`posted-transfer-documents-copy-fields-one-by-one.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/posted-transfer-documents-copy-fields-one-by-one.good.al).

## Anti Pattern

Give the posted transfer tables a field with the same number as on `Transfer Header` and expect it to be filled, as it would be on sales documents. Or patch the posted header after posting with `Modify` from `OnAfterTransferOrderPostShipment`. The first leaves the field empty with no error; the second adds a write after the posting has been committed.

See sample: [`posted-transfer-documents-copy-fields-one-by-one.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/posted-transfer-documents-copy-fields-one-by-one.bad.al).

## References

- [TransferOrder-Post Shipment, posted header and lines built with CopyFrom methods](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Transfer/TransferOrderPostShipment.Codeunit.al).
- [Transfer Shipment Header, CopyFromTransferHeader and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Transfer/TransferShipmentHeader.Table.al).
- [TransferOrder-Post Receipt, posted header and lines built with CopyFrom methods](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Transfer/TransferOrderPostReceipt.Codeunit.al).
- [TransferOrder-Post Transfer, direct transfer header and lines](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Transfer/TransferOrderPostTransfer.Codeunit.al).

## Examples

- [Good: posted-transfer-documents-copy-fields-one-by-one.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/posted-transfer-documents-copy-fields-one-by-one.good.al)
- [Bad: posted-transfer-documents-copy-fields-one-by-one.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/posted-transfer-documents-copy-fields-one-by-one.bad.al)

## Names

- [codeunit 5704 "TransferOrder-Post Shipment"](../../../../objects/codeunit/5704.md) (possibly related: a code span names it)
- [table 5744 "Transfer Shipment Header"](../../../../objects/table/5744.md) (possibly related: a code span names it)
- [table 5745 "Transfer Shipment Line"](../../../../objects/table/5745.md) (possibly related: a code span names it)
- [codeunit 5705 "TransferOrder-Post Receipt"](../../../../objects/codeunit/5705.md) (possibly related: a code span names it)
- [table 5746 "Transfer Receipt Header"](../../../../objects/table/5746.md) (possibly related: a code span names it)
- [table 5747 "Transfer Receipt Line"](../../../../objects/table/5747.md) (possibly related: a code span names it)
- [codeunit 5856 "TransferOrder-Post Transfer"](../../../../objects/codeunit/5856.md) (possibly related: a code span names it)
- [table 5857 "Direct Trans. Line"](../../../../objects/table/5857.md) (possibly related: a code span names it)
- [table 5856 "Direct Trans. Header"](../../../../objects/table/5856.md) (possibly related: a code span names it)
- [table 5740 "Transfer Header"](../../../../objects/table/5740.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
