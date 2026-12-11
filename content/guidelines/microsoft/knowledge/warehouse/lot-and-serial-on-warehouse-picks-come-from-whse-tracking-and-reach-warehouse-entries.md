---
id: guideline/microsoft/knowledge/warehouse/lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries
type: guideline
title: Lot and serial on warehouse picks come from warehouse tracking and reach warehouse entries
summary: "Create Pick sets Lot No. and Serial No. on pick lines from three sources, in this order:"
tier: official
language: en
tags:
  - warehouse-activity-line
  - create-pick
  - pick-according-to-fefo
  - whse-item-tracking-fefo
  - whse-activity-register
  - synchronizewhseitemtracking
  - warehouse-entry
  - bin-content
  - lot-no-filter
  - expiration-date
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
  input_hash: 70adb3178291dcf042bccf8089e13fd3c37a7846
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.md
    title: "microsoft/BCQuality: Lot and serial on warehouse picks come from warehouse tracking and reach warehouse entries"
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
    - to: object/table/6550
      title: table 6550 "Whse. Item Tracking Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7326
      title: codeunit 7326 "Whse. Item Tracking FEFO"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6505
      title: table 6505 "Lot No. Information"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7311
      title: table 7311 "Warehouse Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7301
      title: codeunit 7301 "Whse. Jnl.-Register Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7312
      title: table 7312 "Warehouse Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7302
      title: table 7302 "Bin Content"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/336
      title: table 336 "Tracking Specification"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/337
      title: table 337 "Reservation Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/32
      title: table 32 "Item Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7307
      title: codeunit 7307 "Whse.-Activity-Register"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/warehouse/lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.md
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
  - SetTempWhseItemTrkgLine
  - CheckWhseItemTrkgLine
  - CopyTrackingFromWhseActivityLine
  - OnBeforeWhseJnlRegisterLine
  - OnBeforeRegWhseItemTrkgLine
---

# Lot and serial on warehouse picks come from warehouse tracking and reach warehouse entries

> Create Pick sets Lot No. and Serial No. on pick lines from three sources, in this order:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

`Create Pick` sets `Lot No.` and `Serial No.` on pick lines from three sources, in this order:

1. **Source tracking.** The source line's `Whse. Item Tracking Line` rows are loaded with `SetTempWhseItemTrkgLine`. Their quantities become pick lines with those lots first.
2. **FEFO.** This applies to the untracked rest when the location has `Pick According to FEFO`, or the item tracking code has `Strict Expiration Posting`. In both cases the item must also have warehouse tracking. `"Whse. Item Tracking FEFO"` lists the available lots in expiration date order and skips lots that are blocked on `Lot No. Information`. With `Strict Expiration Posting`, lots that expired before the work date are left out.
3. **Nothing.** The remaining quantity gets pick lines with a blank lot. Serial-tracked items get one line per unit. The warehouse worker fills in the lot or serial number.

Validating `Lot No.` on a pick line checks that the item has warehouse tracking and that the lot is not reserved for another demand. When a pick is registered, `CheckWhseItemTrkgLine` requires a lot or serial on every non-place line of a warehouse-tracked item.

At a bin location, registration builds one `Warehouse Journal Line` per take or place line. `CopyTrackingFromWhseActivityLine` copies lot, serial, expiration and warranty dates to it. `"Whse. Jnl.-Register Line"` then copies them to the `Warehouse Entry`. `Bin Content` stores no lot. Its quantity fields are FlowFields over `Warehouse Entry`, filtered by `Lot No. Filter` and `Serial No. Filter`.

For picks for shipments, production, assembly and projects, registration builds a `Tracking Specification` per line and calls `"Item Tracking Management".SynchronizeWhseItemTracking`. That call writes the picked lots back to the source line's `Reservation Entry` rows. Posting the shipment then uses the picked lots.

## Best Practice

Treat the pick line as the place where the lot is decided at a WMS location. To pre-select lots, track the source line before the pick is created; see [assign lots on warehouse documents](assign-lots-on-warehouse-documents-through-the-table-each-document-reads.md). For expiry-driven picking, turn on `Pick According to FEFO` instead of sorting lots in custom code.

When code sets a lot on an existing pick, identify the matching place line from the source line, quantity and previous tracking values before changing the take line. Validate the new lot on both lines. The sample handles a single matching place line and errors without updating either line if a match is missing or ambiguous. Each line produces its own warehouse entry, so the place line's lot is the one recorded in the destination bin. Verify that scanning L1 and then L2 updates both lines to L2. To read stock per lot and bin, use `Bin Content` with `Lot No. Filter`, or `Warehouse Entry`. `Item Ledger Entry` has no bin.

To carry a custom value with the registered lot, use two events on `"Whse.-Activity-Register"`. `OnBeforeWhseJnlRegisterLine` covers the warehouse entry; see [carry fields to picks and registered activities](carry-fields-to-warehouse-picks-put-aways-and-registered-activities.md). `OnBeforeRegWhseItemTrkgLine` gets the temporary `Tracking Specification` that is synchronized back to the source line.

See sample: [`lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.good.al).

## Anti Pattern

After a pick is registered, write the picked lot into the sales line's `Reservation Entry` rows yourself. Registration already did this, so the second write doubles or overrides the quantity to handle. Other traps: setting the lot only on the take line, which leaves the destination bin's entry without it, or computing lot-per-bin stock from item ledger entries.

See sample: [`lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.bad.al).

## References

- [Create Pick, CreateTempLine, PickAccordingToFEFO and CreateTempItemTrkgLines](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/CreatePick.Codeunit.al).
- [Whse. Item Tracking FEFO, SummarizeInventoryFEFO and InsertEntrySummaryFEFO](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Tracking/WhseItemTrackingFEFO.Codeunit.al).
- [Warehouse Activity Line, Lot No. and Serial No. validation](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/WarehouseActivityLine.Table.al).
- [Whse.-Activity-Register, RegisterWhseJnlLine, RegisterWhseItemTrkgLine and SyncItemTracking](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/WhseActivityRegister.Codeunit.al).
- [Item Tracking Management, SynchronizeWhseItemTracking](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/ItemTrackingManagement.Codeunit.al).
- [Bin Content, quantity FlowFields filtered by lot and serial](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Structure/BinContent.Table.al).
- [Enable picking items by FEFO](https://learn.microsoft.com/en-us/dynamics365/business-central/warehouse-picking-by-fefo).

## Examples

- [Good: lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.good.al)
- [Bad: lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/lot-and-serial-on-warehouse-picks-come-from-whse-tracking-and-reach-warehouse-entries.bad.al)

## Names

- [table 6550 "Whse. Item Tracking Line"](../../../../objects/table/6550.md) (possibly related: a code span names it)
- [codeunit 7326 "Whse. Item Tracking FEFO"](../../../../objects/codeunit/7326.md) (possibly related: a code span names it)
- [table 6505 "Lot No. Information"](../../../../objects/table/6505.md) (possibly related: a code span names it)
- [table 7311 "Warehouse Journal Line"](../../../../objects/table/7311.md) (possibly related: a code span names it)
- [codeunit 7301 "Whse. Jnl.-Register Line"](../../../../objects/codeunit/7301.md) (possibly related: a code span names it)
- [table 7312 "Warehouse Entry"](../../../../objects/table/7312.md) (possibly related: a code span names it)
- [table 7302 "Bin Content"](../../../../objects/table/7302.md) (possibly related: a code span names it)
- [table 336 "Tracking Specification"](../../../../objects/table/336.md) (possibly related: a code span names it)
- [table 337 "Reservation Entry"](../../../../objects/table/337.md) (possibly related: a code span names it)
- [table 32 "Item Ledger Entry"](../../../../objects/table/32.md) (possibly related: a code span names it)
- [codeunit 7307 "Whse.-Activity-Register"](../../../../objects/codeunit/7307.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
