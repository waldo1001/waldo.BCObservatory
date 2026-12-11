---
id: guideline/microsoft/knowledge/warehouse/exclude-lots-from-warehouse-picks-through-lot-no-information
type: guideline
title: Exclude lots from warehouse picks through Lot No. Information
summary: The warehouse already decides per lot whether stock can be picked, and it reads that decision from Lot No. Information, keyed by item, variant and lot. A lot with Blocked set is skipped by "Whse. Item Tracking FEFO" when it suggests lots.
tier: official
language: en
tags:
  - lot-no-information
  - whse-item-tracking-fefo
  - onafterisitemtrackingblocked
  - oncheckwhseitemtrkglineonbeforetesttracking
  - onbeforevalidatelotno
  - warehouse-activity-line
  - create-pick
  - quarantine
  - blocked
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
  input_hash: 16e1b839f83acc0779e75c6bfdca48443b4b3d6c
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/exclude-lots-from-warehouse-picks-through-lot-no-information.md
    title: "microsoft/BCQuality: Exclude lots from warehouse picks through Lot No. Information"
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
    - to: object/table/6505
      title: table 6505 "Lot No. Information"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7326
      title: codeunit 7326 "Whse. Item Tracking FEFO"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7302
      title: table 7302 "Bin Content"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5767
      title: table 5767 "Warehouse Activity Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7307
      title: codeunit 7307 "Whse.-Activity-Register"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7312
      title: table 7312 "Warehouse Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/warehouse/exclude-lots-from-warehouse-picks-through-lot-no-information.md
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
  - CalcQtyWithBlockedItemTracking
  - IsBlocked
  - OnBeforeInsertWhseEntry
---

# Exclude lots from warehouse picks through Lot No. Information

> The warehouse already decides per lot whether stock can be picked, and it reads that decision from Lot No. Information, keyed by item, variant and lot. A lot with Blocked set is skipped by "Whse. Item Tracking FEFO" when it suggests lots.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/exclude-lots-from-warehouse-picks-through-lot-no-information.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

The warehouse already decides per lot whether stock can be picked, and it reads that decision from `Lot No. Information`, keyed by item, variant and lot. A lot with `Blocked` set is skipped by `"Whse. Item Tracking FEFO"` when it suggests lots. It is also left out of the pickable quantity, because `Bin Content` subtracts blocked lots in `CalcQtyWithBlockedItemTracking`.

A custom per-lot attribute, such as a quality status that only stops picking, can join that decision through verified events:

- `OnAfterIsItemTrackingBlocked(var ReservEntry, ItemNo, VariantCode, LotNo, var IsBlocked, ItemTrackingSetup)` on `"Whse. Item Tracking FEFO"`. Setting `IsBlocked` keeps the lot out of the FEFO suggestions that `Create Pick` uses.
- `OnBeforeValidateLotNo(var WarehouseActivityLine)` on `Warehouse Activity Line`. It runs when a lot is entered on a pick line by hand or by a scanner.
- `OnCheckWhseItemTrkgLineOnBeforeTestTracking(WarehouseActivityLine, var WhseItemTrackingSetup)` on `"Whse.-Activity-Register"`. It runs before a pick or inventory movement is registered, once per non-place line of an item with warehouse tracking.

FEFO runs only when the location has `Pick According to FEFO` or the item tracking code has `Strict Expiration Posting`, and the item has warehouse tracking. Without FEFO, lots come from the source tracking or are typed on the pick line, so the FEFO event alone is not enough.

## Best Practice

If the lot must not be used anywhere, set `Blocked` on `Lot No. Information` and write no code. If the attribute must stop warehouse picking only, add it to `Lot No. Information` with a table extension. Read it by item, variant and lot when needed. Do not copy it into warehouse or ledger entries: the status changes after the stock is posted. The same rule appears in [carry item tracking line fields to item ledger entries](../inventory/carry-item-tracking-line-fields-to-item-ledger-entries.md).

Then subscribe to all three events. The FEFO event keeps the lot out of suggestions. The validation event rejects it when typed. The registration event is a final check that also covers lines created before the status changed. This requires warehouse tracking; see [warehouse tracking settings](enable-lot-warehouse-tracking-before-relying-on-lots-in-wms-locations.md).

See sample: [`exclude-lots-from-warehouse-picks-through-lot-no-information.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/exclude-lots-from-warehouse-picks-through-lot-no-information.good.al).

## Anti Pattern

Copy the quality status onto `Warehouse Entry` in `OnBeforeInsertWhseEntry` and filter on it in custom code. `Create Pick` never reads that field, and the copied value goes stale when the lot is released. Deleting pick lines with the lot after `Create Pick` is no better: it leaves the shipment partly unpicked and skips the warehouse's own availability logic.

See sample: [`exclude-lots-from-warehouse-picks-through-lot-no-information.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/exclude-lots-from-warehouse-picks-through-lot-no-information.bad.al).

## References

- [Whse. Item Tracking FEFO, IsItemTrackingBlocked and OnAfterIsItemTrackingBlocked](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Tracking/WhseItemTrackingFEFO.Codeunit.al).
- [Warehouse Activity Line, Lot No. validation and OnBeforeValidateLotNo](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/WarehouseActivityLine.Table.al).
- [Whse.-Activity-Register, CheckWhseItemTrkgLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/WhseActivityRegister.Codeunit.al).
- [Bin Content, CalcQtyWithBlockedItemTracking](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Structure/BinContent.Table.al).
- [Lot No. Information](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/LotNoInformation.Table.al).
- [Pick items for warehouse shipment, blocked lots and pickable quantity](https://learn.microsoft.com/en-us/dynamics365/business-central/warehouse-how-to-pick-items-for-warehouse-shipment).

## Examples

- [Good: exclude-lots-from-warehouse-picks-through-lot-no-information.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/exclude-lots-from-warehouse-picks-through-lot-no-information.good.al)
- [Bad: exclude-lots-from-warehouse-picks-through-lot-no-information.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/exclude-lots-from-warehouse-picks-through-lot-no-information.bad.al)

## Names

- [table 6505 "Lot No. Information"](../../../../objects/table/6505.md) (possibly related: a code span names it)
- [codeunit 7326 "Whse. Item Tracking FEFO"](../../../../objects/codeunit/7326.md) (possibly related: a code span names it)
- [table 7302 "Bin Content"](../../../../objects/table/7302.md) (possibly related: a code span names it)
- [table 5767 "Warehouse Activity Line"](../../../../objects/table/5767.md) (possibly related: a code span names it)
- [codeunit 7307 "Whse.-Activity-Register"](../../../../objects/codeunit/7307.md) (possibly related: a code span names it)
- [table 7312 "Warehouse Entry"](../../../../objects/table/7312.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
