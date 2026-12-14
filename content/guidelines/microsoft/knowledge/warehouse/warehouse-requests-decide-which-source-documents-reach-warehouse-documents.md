---
id: guideline/microsoft/knowledge/warehouse/warehouse-requests-decide-which-source-documents-reach-warehouse-documents
type: guideline
title: Warehouse requests decide which source documents reach warehouse documents
summary: Warehouse shipments, receipts and inventory picks and put-aways never search sales, purchase or transfer lines directly. They read Warehouse Request (table 5765).
tier: official
language: en
tags:
  - warehouse-request
  - get-source-documents
  - warehouse-source-filter
  - whse-sales-release
  - whse-purch-release
  - whse-transfer-release
  - onbeforecreatewhserequest
  - onsetfiltersonsourcetables
  - onaftersetsaleslinefilters
  - release
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-14T00:16:23.065Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 9886225c78c30492d2aa46104d7c31fc8dfb88e7
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/warehouse-requests-decide-which-source-documents-reach-warehouse-documents.md
    title: "microsoft/BCQuality: Warehouse requests decide which source documents reach warehouse documents"
    date: "2026-12-10"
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
    - change/bcquality/314
    - change/bcquality/295
  related:
    - to: object/table/5765
      title: table 5765 "Warehouse Request"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/5753
      title: report 5753 "Get Source Documents"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/5708
      title: report 5708 "Create Warehouse Shipment"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5752
      title: codeunit 5752 "Get Source Doc. Outbound"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5751
      title: codeunit 5751 "Get Source Doc. Inbound"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/7323
      title: report 7323 "Create Invt Put-away/Pick/Mvmt"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5771
      title: codeunit 5771 "Whse.-Sales Release"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5772
      title: codeunit 5772 "Whse.-Purch. Release"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5773
      title: codeunit 5773 "Whse.-Transfer Release"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5771
      title: table 5771 "Warehouse Source Filter"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/page/5786
      title: page 5786 "Source Document Filter Card"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/page/5793
      title: page 5793 "Source Documents"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/enum/5770
      title: enum 5770 "Warehouse Request Source Document"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/warehouse/warehouse-requests-decide-which-source-documents-reach-warehouse-documents.md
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
  - OnBeforeCreateWhseRequest
  - OnSetFiltersOnSourceTables
  - GetSingleOutboundDoc
  - OnGetSingleOutboundDocOnAfterSetFilters
  - OnAfterSetSalesLineFilters
  - OnAfterSetPurchLineFilters
  - OnAfterSalesHeaderOnAfterGetRecord
  - SkipRecord
  - OnModify
---

# Warehouse requests decide which source documents reach warehouse documents

> Warehouse shipments, receipts and inventory picks and put-aways never search sales, purchase or transfer lines directly. They read Warehouse Request (table 5765).

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/warehouse-requests-decide-which-source-documents-reach-warehouse-documents.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

Warehouse shipments, receipts and inventory picks and put-aways never search sales, purchase or transfer lines directly. They read `Warehouse Request` (table 5765). Report `Get Source Documents` (5753) iterates `Warehouse Request` records with `Document Status` Released and `Completely Handled` false, and only then reads the source lines of each one. `Create Warehouse Shipment` on a sales order goes through `Get Source Doc. Outbound` (5752), and `Create Warehouse Receipt` on a purchase order through `Get Source Doc. Inbound` (5751). Both filter `Warehouse Request` and run the same report. Report `Create Invt Put-away/Pick/Mvmt` also starts from `Warehouse Request`.

A request exists only after release. `Whse.-Sales Release` (5771), `Whse.-Purch. Release` (5772) and `Whse.-Transfer Release` (5773) create one request per document, location and direction, and only when the location requires shipment or pick, or receipt or put-away. They assign header fields one by one, raise `OnBeforeCreateWhseRequest`, then insert, or modify if it exists. Reopening sets the request back to Open, and releasing again rewrites it.

A filter or field the warehouse should use must therefore be on `Warehouse Request`. A field on `Sales Header` is invisible to `Get Source Documents`.

## Best Practice

For a header-level value, such as a delivery route, add the field to `Warehouse Request` and copy it in each release codeunit the feature needs:

- `OnBeforeCreateWhseRequest` on `Whse.-Sales Release`, with the `Sales Header` and the first `Sales Line` of that location.
- `OnBeforeCreateWhseRequest` on `Whse.-Purch. Release`, with the `Purchase Header`.
- `OnBeforeCreateWhseRequest` on `Whse.-Transfer Release`, raised for both the inbound and the outbound request.

Subscribe only in the release codeunits whose documents carry the value. A value that exists only on `Sales Header`, such as a delivery route, needs only the `Whse.-Sales Release` subscriber. Requests from the other releases keep the field blank and are excluded only while a user filters on it, which is the intended result. Do not report missing purchase or transfer subscribers for such a value.

To filter by it, add the field to `Warehouse Source Filter` and to page `Source Document Filter Card`. Then apply it in `OnSetFiltersOnSourceTables` on `Warehouse Source Filter`, which passes the `Warehouse Request` filter record by `var` before it reaches the report. Picking a single document for a shipment goes through `GetSingleOutboundDoc` and the `Source Documents` list instead; filter that list in `OnGetSingleOutboundDocOnAfterSetFilters` on `Get Source Doc. Outbound`.

For a line-level condition, such as excluding lines with a hold flag, do not use `Warehouse Request`. It has one record per document and location. Use `OnAfterSetSalesLineFilters` or `OnAfterSetPurchLineFilters` on `Get Source Documents`.

The value is captured at release. If users can change it on a released document, plan a reopen and release, or update the request yourself. A custom document type needs its own `Warehouse Request Source Document` value, its own release logic and a report extension with a dataitem, like BaseApp's service module. Field copying to the warehouse lines is a separate step; see [carry source line fields to warehouse receipt and shipment lines](carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.md).

See sample: [`warehouse-requests-decide-which-source-documents-reach-warehouse-documents.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/warehouse-requests-decide-which-source-documents-reach-warehouse-documents.good.al).

## Anti Pattern

Add a route field to `Sales Header` only, and drop documents in `OnAfterSalesHeaderOnAfterGetRecord` on `Get Source Documents` by setting `SkipRecord`. The filter card cannot offer the option, the `Source Documents` list still shows every released document, and `Create Invt Put-away/Pick/Mvmt` ignores the rule. Writing `Warehouse Request` from a sales header `OnModify` subscriber fails the other way: it can create requests for open documents or for locations that do not use warehouse documents.

See sample: [`warehouse-requests-decide-which-source-documents-reach-warehouse-documents.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/warehouse-requests-decide-which-source-documents-reach-warehouse-documents.bad.al).

## References

- [Warehouse Request table](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Request/WarehouseRequest.Table.al).
- [Whse.-Sales Release, CreateWarehouseRequest](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Document/WhseSalesRelease.Codeunit.al).
- [Whse.-Purch. Release](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Document/WhsePurchRelease.Codeunit.al).
- [Whse.-Transfer Release](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Transfer/WhseTransferRelease.Codeunit.al).
- [Get Source Documents report](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Request/GetSourceDocuments.Report.al).
- [Warehouse Source Filter, SetFilters](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Request/WarehouseSourceFilter.Table.al).
- [Get Source Doc. Outbound](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Request/GetSourceDocOutbound.Codeunit.al).

## Examples

- [Good: warehouse-requests-decide-which-source-documents-reach-warehouse-documents.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/warehouse-requests-decide-which-source-documents-reach-warehouse-documents.good.al)
- [Bad: warehouse-requests-decide-which-source-documents-reach-warehouse-documents.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/warehouse-requests-decide-which-source-documents-reach-warehouse-documents.bad.al)

## Names

- [table 5765 "Warehouse Request"](../../../../objects/table/5765.md) (possibly related: a code span names it)
- [report 5753 "Get Source Documents"](../../../../objects/report/5753.md) (possibly related: a code span names it)
- [report 5708 "Create Warehouse Shipment"](../../../../objects/report/5708.md) (possibly related: a code span names it)
- [codeunit 5752 "Get Source Doc. Outbound"](../../../../objects/codeunit/5752.md) (possibly related: a code span names it)
- [codeunit 5751 "Get Source Doc. Inbound"](../../../../objects/codeunit/5751.md) (possibly related: a code span names it)
- [report 7323 "Create Invt Put-away/Pick/Mvmt"](../../../../objects/report/7323.md) (possibly related: a code span names it)
- [codeunit 5771 "Whse.-Sales Release"](../../../../objects/codeunit/5771.md) (possibly related: a code span names it)
- [codeunit 5772 "Whse.-Purch. Release"](../../../../objects/codeunit/5772.md) (possibly related: a code span names it)
- [codeunit 5773 "Whse.-Transfer Release"](../../../../objects/codeunit/5773.md) (possibly related: a code span names it)
- [table 5771 "Warehouse Source Filter"](../../../../objects/table/5771.md) (possibly related: a code span names it)
- [page 5786 "Source Document Filter Card"](../../../../objects/page/5786.md) (possibly related: a code span names it)
- [page 5793 "Source Documents"](../../../../objects/page/5793.md) (possibly related: a code span names it)
- [enum 5770 "Warehouse Request Source Document"](../../../../objects/enum/5770.md) (possibly related: a code span names it)

## Changed by

- [#314 Measure and improve how agents discover knowledge (ADO 663696)](../../../../changes/bcquality/314.md), 2026-12-10
- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
