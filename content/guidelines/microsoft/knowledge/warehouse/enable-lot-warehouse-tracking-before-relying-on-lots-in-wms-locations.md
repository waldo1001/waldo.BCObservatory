---
id: guideline/microsoft/knowledge/warehouse/enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations
type: guideline
title: Enable lot warehouse tracking before relying on lots in WMS locations
summary: An item can be lot-tracked on documents and in the item ledger but not in the warehouse. The warehouse code reads only the warehouse flags on Item Tracking Code. "Item Tracking Management".GetWhseItemTrkgSetup fills Item Tracking Setup through CopyTrackingFromItemTrackingCodeWarehouseTracking.
tier: official
language: en
tags:
  - item-tracking-code
  - lot-warehouse-tracking
  - sn-warehouse-tracking
  - strict-expiration-posting
  - getwhseitemtrkgsetup
  - item-tracking-setup
  - itemtrkgismanagedbywhse
  - warehouse-entry
  - put-away
  - fefo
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
  input_hash: 52498ee569a091194fc17476c29d1022094ff26b
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.md
    title: "microsoft/BCQuality: Enable lot warehouse tracking before relying on lots in WMS locations"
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
    - to: object/table/6502
      title: table 6502 "Item Tracking Code"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6565
      title: table 6565 "Item Tracking Setup"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5767
      title: table 5767 "Warehouse Activity Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7311
      title: table 7311 "Warehouse Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6550
      title: table 6550 "Whse. Item Tracking Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/warehouse/enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.md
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
  - CopyTrackingFromItemTrackingCodeWarehouseTracking
  - CheckWhseItemTrkgSetup
  - SplitPostedWhseRcptLine
  - TestNoWhseEntriesExist
  - ItemTrkgIsManagedByWhse
  - GetWhseItemTrkgSetup
---

# Enable lot warehouse tracking before relying on lots in WMS locations

> An item can be lot-tracked on documents and in the item ledger but not in the warehouse. The warehouse code reads only the warehouse flags on Item Tracking Code. "Item Tracking Management".GetWhseItemTrkgSetup fills Item Tracking Setup through CopyTrackingFromItemTrackingCodeWarehouseTracking.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

An item can be lot-tracked on documents and in the item ledger but not in the warehouse. The warehouse code reads only the warehouse flags on `Item Tracking Code`. `"Item Tracking Management".GetWhseItemTrkgSetup` fills `Item Tracking Setup` through `CopyTrackingFromItemTrackingCodeWarehouseTracking`. That method sets `Lot No. Required` from `Lot Warehouse Tracking` and `Serial No. Required` from `SN Warehouse Tracking`.

When these flags are off:

- Validating `Lot No.` on a `Warehouse Activity Line` or `Warehouse Journal Line` raises an error through `CheckWhseItemTrkgSetup`.
- `SplitPostedWhseRcptLine` does not split the posted receipt by lot. Put-away lines have no lot, so the warehouse entries and bin contents do not know which lot is in which bin.
- Warehouse shipments do not copy the source tracking into `Whse. Item Tracking Line`. Registration does not write picked lots back to the source line.
- `Create Pick` applies neither `Pick According to FEFO` nor `Strict Expiration Posting`, because both require warehouse tracking.

`Lot Warehouse Tracking` requires `Lot Specific Tracking`, and `SN Warehouse Tracking` requires `SN Specific Tracking`. Turning on the specific flag also turns on the warehouse flag, but the warehouse flag can be turned off again on its own. A code that tracks lots only on selected transaction types, such as purchase inbound, has `Lot Specific Tracking` off, so it can never use warehouse tracking. You cannot change either warehouse flag once warehouse entries exist for any item that uses the code (`TestNoWhseEntriesExist`).

When the flags are on, at a location that requires picking, the source line's tracking is managed by the warehouse once a shipment or pick exists (`ItemTrkgIsManagedByWhse`). The Item Tracking Lines page then locks the quantity fields and blocks deletes. Lots come from the pick.

`Strict Expiration Posting` changes warehouse behavior too. It turns on `Use Expiration Dates`, makes `Create Pick` use FEFO even without the location setting, and leaves out expired lots.

## Best Practice

When a feature needs lot or serial information in bins, picks or put-aways, include warehouse tracking on the item tracking code in the plan. Check it in setup validation. In code, branch on `GetWhseItemTrkgSetup` and the `Lot No. Required` and `Serial No. Required` fields it returns. Do not branch on `Item."Item Tracking Code" <> ''` or `Lot Specific Tracking`.

Decide the setting before the first warehouse posting, because it cannot change afterwards. For document-level assignment, see [assign lots on warehouse documents](assign-lots-on-warehouse-documents-through-the-table-each-document-reads.md). For picks, see [lot and serial on picks](lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.md).

See sample: [`enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.good.al).

## Anti Pattern

Treat an item as lot-tracked in the warehouse because it has an item tracking code with lot tracking on sales and purchases. The feature then sets `Lot No.` on pick lines, or reads it from warehouse entries. The first fails at validation. The second finds blank lots, because the put-away never split the receipt by lot.

See sample: [`enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.bad.al).

## References

- [Item Tracking Code, warehouse tracking fields and TestNoWhseEntriesExist](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/ItemTrackingCode.Table.al).
- [Item Tracking Setup, CopyTrackingFromItemTrackingCodeWarehouseTracking](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/ItemTrackingSetup.Table.al).
- [Item Tracking Management, GetWhseItemTrkgSetup, ItemTrkgIsManagedByWhse and SplitPostedWhseRcptLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/ItemTrackingManagement.Codeunit.al).
- [Create Pick, PickAccordingToFEFO and PickStrictExpirationPosting](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/CreatePick.Codeunit.al).
- [Whse.-Post Receipt, put-away creation with warehouse tracking](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Document/WhsePostReceipt.Codeunit.al).
- [Enable picking items by FEFO](https://learn.microsoft.com/en-us/dynamics365/business-central/warehouse-picking-by-fefo).

## Examples

- [Good: enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.good.al)
- [Bad: enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.bad.al)

## Names

- [table 6502 "Item Tracking Code"](../../../../objects/table/6502.md) (possibly related: a code span names it)
- [table 6565 "Item Tracking Setup"](../../../../objects/table/6565.md) (possibly related: a code span names it)
- [table 5767 "Warehouse Activity Line"](../../../../objects/table/5767.md) (possibly related: a code span names it)
- [table 7311 "Warehouse Journal Line"](../../../../objects/table/7311.md) (possibly related: a code span names it)
- [table 6550 "Whse. Item Tracking Line"](../../../../objects/table/6550.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
