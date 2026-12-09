---
id: guideline/microsoft/knowledge/warehouse/carry-warehouse-document-fields-to-posted-warehouse-documents
type: guideline
title: Carry warehouse document fields to posted warehouse documents
summary: "Posting a warehouse receipt or shipment creates posted warehouse documents, but not all of them the same way:"
tier: official
language: en
tags:
  - posted-whse-shipment-header
  - posted-whse-receipt-header
  - posted-whse-shipment-line
  - posted-whse-receipt-line
  - whse-post-shipment
  - whse-post-receipt
  - onbeforepostedwhseshptheaderinsert
  - transferfields
  - create-posted-header
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-09T00:15:55.909Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 71fc3c69d970be81512690e7b2d8e51ef4f3fc8f
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-warehouse-document-fields-to-posted-warehouse-documents.md
    title: "microsoft/BCQuality: Carry warehouse document fields to posted warehouse documents"
    date: "2026-12-08"
    commit: 42c14dbbc3d09fed5bd174e79d92660ba738cb97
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
  changes: []
  related:
    - to: object/codeunit/5760
      title: codeunit 5760 "Whse.-Post Receipt"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5763
      title: codeunit 5763 "Whse.-Post Shipment"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7318
      title: table 7318 "Posted Whse. Receipt Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7316
      title: table 7316 "Warehouse Receipt Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7319
      title: table 7319 "Posted Whse. Receipt Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7317
      title: table 7317 "Warehouse Receipt Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7323
      title: table 7323 "Posted Whse. Shipment Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7321
      title: table 7321 "Warehouse Shipment Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7322
      title: table 7322 "Posted Whse. Shipment Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7320
      title: table 7320 "Warehouse Shipment Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/warehouse/carry-warehouse-document-fields-to-posted-warehouse-documents.md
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
  - OnBeforePostedWhseShptHeaderInsert
---

# Carry warehouse document fields to posted warehouse documents

> Posting a warehouse receipt or shipment creates posted warehouse documents, but not all of them the same way:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-warehouse-document-fields-to-posted-warehouse-documents.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

Posting a warehouse receipt or shipment creates posted warehouse documents, but not all of them the same way:

| Target | How `Whse.-Post Receipt` / `Whse.-Post Shipment` fills it |
| --- | --- |
| `Posted Whse. Receipt Header` | `TransferFields` from `Warehouse Receipt Header` |
| `Posted Whse. Receipt Line` | `TransferFields` from `Warehouse Receipt Line` |
| `Posted Whse. Shipment Line` | `TransferFields` from `Warehouse Shipment Line` |
| `Posted Whse. Shipment Header` | Field by field from `Warehouse Shipment Header`; no `TransferFields` |

A field mirrored with the same number on the shipment header therefore stays blank on the posted shipment header, while the same design works for receipts and for shipment lines. In both codeunits the posted header is created only when the warehouse header's `Create Posted Header` is set; otherwise posting reuses the existing posted header and no insert event runs.

## Best Practice

For the three `TransferFields` targets, give the field the same number, name, type and length as on the warehouse document; no subscriber is needed. For `Posted Whse. Shipment Header`, add the field and copy it in `OnBeforePostedWhseShptHeaderInsert` on `"Whse.-Post Shipment"`, which passes the posted header by `var` and the warehouse shipment header. Because a reused posted header is not inserted again, plan the header value as the value at the first posting of that header, or ask the requester whether a later change must reach it.

The warehouse lines get the value from the source document line; see [carry source line fields to warehouse receipt and shipment lines](carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.md).

See sample: [`carry-warehouse-document-fields-to-posted-warehouse-documents.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-warehouse-document-fields-to-posted-warehouse-documents.good.al).

For values that must reach the posted sales shipment, purchase receipt or item ledger entries, see [carry warehouse shipment and receipt values to the source document before posting](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-warehouse-shipment-and-receipt-values-to-the-source-document-before-posting.md) and [warehouse shipment and receipt posting commits per source document](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/warehouse-shipment-and-receipt-posting-commits-per-source-document.md).

## Anti Pattern

Mirror the shipment header field by number on `Posted Whse. Shipment Header` and expect it to be copied, because it works for receipts and for sales posted headers. The posted shipment header stays blank. Patching it after posting with `Modify` adds a write and misses the reuse case.

See sample: [`carry-warehouse-document-fields-to-posted-warehouse-documents.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-warehouse-document-fields-to-posted-warehouse-documents.bad.al).

## References

- [Whse.-Post Shipment, CreatePostedShptHeader and CreatePostedShptLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Document/WhsePostShipment.Codeunit.al).
- [Whse.-Post Receipt, CreatePostedRcptHeader and CreatePostedRcptLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Document/WhsePostReceipt.Codeunit.al).

## Examples

- [Good: carry-warehouse-document-fields-to-posted-warehouse-documents.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-warehouse-document-fields-to-posted-warehouse-documents.good.al)
- [Bad: carry-warehouse-document-fields-to-posted-warehouse-documents.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-warehouse-document-fields-to-posted-warehouse-documents.bad.al)

## Names

- [codeunit 5760 "Whse.-Post Receipt"](../../../../objects/codeunit/5760.md) (possibly related: a code span names it)
- [codeunit 5763 "Whse.-Post Shipment"](../../../../objects/codeunit/5763.md) (possibly related: a code span names it)
- [table 7318 "Posted Whse. Receipt Header"](../../../../objects/table/7318.md) (possibly related: a code span names it)
- [table 7316 "Warehouse Receipt Header"](../../../../objects/table/7316.md) (possibly related: a code span names it)
- [table 7319 "Posted Whse. Receipt Line"](../../../../objects/table/7319.md) (possibly related: a code span names it)
- [table 7317 "Warehouse Receipt Line"](../../../../objects/table/7317.md) (possibly related: a code span names it)
- [table 7323 "Posted Whse. Shipment Line"](../../../../objects/table/7323.md) (possibly related: a code span names it)
- [table 7321 "Warehouse Shipment Line"](../../../../objects/table/7321.md) (possibly related: a code span names it)
- [table 7322 "Posted Whse. Shipment Header"](../../../../objects/table/7322.md) (possibly related: a code span names it)
- [table 7320 "Warehouse Shipment Header"](../../../../objects/table/7320.md) (possibly related: a code span names it)

---

From microsoft/BCQuality at 42c14db, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
