---
id: guideline/microsoft/knowledge/warehouse/assign-lots-on-warehouse-documents-through-the-table-each-document-reads
type: guideline
title: Assign lots on warehouse documents through the table each document reads
summary: "Warehouse documents do not keep lot and serial numbers in one place. Each document reads its own store:"
tier: official
language: en
tags:
  - whse-item-tracking-line
  - reservation-entry
  - warehouse-shipment-line
  - warehouse-journal-line
  - createwhseitemtrackinglines
  - whse-jnl-register-batch
  - lot-no
  - serial-no
  - item-tracking
  - warehouse-activity-line
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-09T00:15:05.212Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 61a7a371851e53a4f814763dcc40d0dfd40fd893
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/assign-lots-on-warehouse-documents-through-the-table-each-document-reads.md
    title: "microsoft/BCQuality: Assign lots on warehouse documents through the table each document reads"
    date: "2026-12-08"
    commit: 42c14dbbc3d09fed5bd174e79d92660ba738cb97
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/xmlport/xmlportinstance-setsource-method
  objects: []
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
  changes: []
  related:
    - to: object/table/7317
      title: table 7317 "Warehouse Receipt Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7321
      title: table 7321 "Warehouse Shipment Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/337
      title: table 337 "Reservation Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6550
      title: table 6550 "Whse. Item Tracking Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/7318
      title: report 7318 "Whse.-Shipment - Create Pick"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7304
      title: codeunit 7304 "Whse. Jnl.-Register Batch"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5767
      title: table 5767 "Warehouse Activity Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000830
      title: codeunit 99000830 "Create Reserv. Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7311
      title: table 7311 "Warehouse Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/warehouse/assign-lots-on-warehouse-documents-through-the-table-each-document-reads.md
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
  - OpenItemTrackingLines
  - CreateWhseItemTrackingLines
  - SetTempWhseItemTrkgLine
  - DeleteWhseItemTrackingLines
  - GetNextEntryNo
  - SetSource
---

# Assign lots on warehouse documents through the table each document reads

> Warehouse documents do not keep lot and serial numbers in one place. Each document reads its own store:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/assign-lots-on-warehouse-documents-through-the-table-each-document-reads.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

Warehouse documents do not keep lot and serial numbers in one place. Each document reads its own store:

- **Warehouse receipts and shipments.** The tracking belongs to the source line. `OpenItemTrackingLines` on `Warehouse Receipt Line` and `Warehouse Shipment Line` opens the item tracking of the purchase, sales or transfer line. The values are `Reservation Entry` rows of that source line.
- **Picks for a shipment.** When a shipment line is created, `CreateWhseItemTrackingLines` copies the source line's tracked entries into `Whse. Item Tracking Line` rows with `Source Type` = `Warehouse Shipment Line`. This only happens when the item has warehouse tracking. `Whse.-Shipment - Create Pick` passes these rows to `"Create Pick"` through `SetTempWhseItemTrkgLine`. It does not read `Reservation Entry`.
- **Warehouse journals, movement worksheets and internal picks or put-aways.** Tracking lives only in `Whse. Item Tracking Line`. For a warehouse journal line, the Whse. Item Tracking Lines page keys the rows like this: `Source ID` = journal batch name, `Source Batch Name` = journal template name, `Source Ref. No.` = line number. `Whse. Jnl.-Register Batch` reads them for a tracked item. If their `Qty. to Handle (Base)` does not add up to the line quantity, it raises an error.
- **Picks, put-aways and movements.** `Lot No.` and `Serial No.` are plain fields on `Warehouse Activity Line`, one value per line.

## Best Practice

Write tracking into the table the target document reads:

1. For a receipt or shipment, assign tracking on the source line with `Create Reserv. Entry`; see [assign lot and serial tracking from code](../inventory/assign-lot-and-serial-tracking-from-code-through-create-reserv-entry.md). Do this before the warehouse shipment is created, so `CreateWhseItemTrackingLines` copies it. If the shipment exists and no pick has been created, rebuild its rows with `DeleteWhseItemTrackingLines` and `CreateWhseItemTrackingLines` on the shipment line. The Item Tracking Lines page does the same on close.
2. For a warehouse journal line, insert `Whse. Item Tracking Line` rows the way the page does. Use `GetNextEntryNo`, then `SetSource` with the journal key above. Fill item, variant, location and `Qty. per Unit of Measure` from the line. Then validate `Lot No.` or `Serial No.` and `Quantity (Base)`. Validating the quantity also fills `Qty. to Handle (Base)`.
3. For a pick line, validate `Lot No.` or `Serial No.` on the activity line itself; see [lot and serial on picks and registration](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.md).

All of this requires warehouse tracking on the item tracking code; see [warehouse tracking settings](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.md).

See sample: [`assign-lots-on-warehouse-documents-through-the-table-each-document-reads.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/assign-lots-on-warehouse-documents-through-the-table-each-document-reads.good.al).

## Anti Pattern

Set `Lot No.` directly on a `Warehouse Journal Line` and register it. For a tracked item, the register batch checks the `Whse. Item Tracking Line` rows, finds none, and fails. Another trap is adding `Reservation Entry` rows to a sales line after its warehouse shipment exists and expecting the next pick to follow them. `Create Pick` reads the shipment's `Whse. Item Tracking Line` rows, which were copied when the shipment line was created.

See sample: [`assign-lots-on-warehouse-documents-through-the-table-each-document-reads.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/assign-lots-on-warehouse-documents-through-the-table-each-document-reads.bad.al).

## References

- [Whse. Item Tracking Line, SetSource and GetNextEntryNo](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Tracking/WhseItemTrackingLine.Table.al).
- [Whse. Item Tracking Lines page, SetFilters per source type](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Tracking/WhseItemTrackingLines.Page.al).
- [Warehouse Shipment Line, OpenItemTrackingLines and CreateWhseItemTrackingLines](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Document/WarehouseShipmentLine.Table.al).
- [Whse. Jnl.-Register Batch, CreateTrackingSpecification](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Journal/WhseJnlRegisterBatch.Codeunit.al).
- [Item Tracking Lines page, SynchronizeWarehouseItemTracking](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/ItemTrackingLines.Page.al).
- [Design details: item tracking in the warehouse](https://learn.microsoft.com/en-us/dynamics365/business-central/design-details-item-tracking-in-the-warehouse).

## Examples

- [Good: assign-lots-on-warehouse-documents-through-the-table-each-document-reads.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/assign-lots-on-warehouse-documents-through-the-table-each-document-reads.good.al)
- [Bad: assign-lots-on-warehouse-documents-through-the-table-each-document-reads.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/assign-lots-on-warehouse-documents-through-the-table-each-document-reads.bad.al)

## Names

- [Xmlport.SetSource(var InStream) Method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/xmlport/xmlportinstance-setsource-method) (names SetSource)
- [table 7317 "Warehouse Receipt Line"](../../../../objects/table/7317.md) (possibly related: a code span names it)
- [table 7321 "Warehouse Shipment Line"](../../../../objects/table/7321.md) (possibly related: a code span names it)
- [table 337 "Reservation Entry"](../../../../objects/table/337.md) (possibly related: a code span names it)
- [table 6550 "Whse. Item Tracking Line"](../../../../objects/table/6550.md) (possibly related: a code span names it)
- [report 7318 "Whse.-Shipment - Create Pick"](../../../../objects/report/7318.md) (possibly related: a code span names it)
- [codeunit 7304 "Whse. Jnl.-Register Batch"](../../../../objects/codeunit/7304.md) (possibly related: a code span names it)
- [table 5767 "Warehouse Activity Line"](../../../../objects/table/5767.md) (possibly related: a code span names it)
- [codeunit 99000830 "Create Reserv. Entry"](../../../../objects/codeunit/99000830.md) (possibly related: a code span names it)
- [table 7311 "Warehouse Journal Line"](../../../../objects/table/7311.md) (possibly related: a code span names it)

---

From microsoft/BCQuality at 42c14db, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
