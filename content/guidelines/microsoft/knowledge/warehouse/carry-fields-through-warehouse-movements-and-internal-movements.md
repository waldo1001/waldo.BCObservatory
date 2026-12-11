---
id: guideline/microsoft/knowledge/warehouse/carry-fields-through-warehouse-movements-and-internal-movements
type: guideline
title: Carry fields through warehouse movements and internal movements
summary: "Business Central has two kinds of bin-to-bin movement documents, and they are created and registered by different code:"
tier: official
language: en
tags:
  - internal-movement-line
  - invt-movement
  - registered-invt-movement-line
  - movement-worksheet
  - createinvtmvntwithoutsource
  - oncreateinvtmvntwithoutsourceonaftertransferfields
  - onaftertransferfrommovwkshline
  - whse-activity-register
  - warehouse-activity-line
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
  input_hash: 4c31e063f228f63aa37dbe9a1be68eaf0ba1f989
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-through-warehouse-movements-and-internal-movements.md
    title: "microsoft/BCQuality: Carry fields through warehouse movements and internal movements"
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
    - to: object/report/7305
      title: report 7305 "Whse.-Source - Create Document"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5773
      title: table 5773 "Registered Whse. Activity Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7322
      title: codeunit 7322 "Create Inventory Pick/Movement"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7345
      title: table 7345 "Registered Invt. Movement Line"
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
repo_path: microsoft/knowledge/warehouse/carry-fields-through-warehouse-movements-and-internal-movements.md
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
  - TransferFromMovWkshLine
  - CreateInvtMvntWithoutSource
  - CreatePickOrMoveLine
  - CreateRegActivLine
  - TransferFields
  - OnBeforeRegisteredInvtMovementLineInsert
  - RegisterWhseJnlLine
  - OnBeforeWhseJnlRegisterLine
  - OnCreateInvtMvntWithoutSourceOnAfterTransferFields
  - OnAfterTransferFromMovWkshLine
---

# Carry fields through warehouse movements and internal movements

> Business Central has two kinds of bin-to-bin movement documents, and they are created and registered by different code:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-through-warehouse-movements-and-internal-movements.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

Business Central has two kinds of bin-to-bin movement documents, and they are created and registered by different code:

| Source | Created by | Activity type | Registered into |
| --- | --- | --- | --- |
| Movement worksheet line | Report `"Whse.-Source - Create Document"` calls `"Create Pick"`, which builds lines with `TransferFromMovWkshLine` | `Movement` | `Registered Whse. Activity Line` |
| Internal movement line | The Internal Movement page calls `CreateInvtMvntWithoutSource` on `"Create Inventory Pick/Movement"` | `Invt. Movement` | `Registered Invt. Movement Line` |

Both builders assign fields one by one. `TransferFromMovWkshLine` ends with `OnAfterTransferFromMovWkshLine(var WarehouseActivityLine, WhseWorksheetLine)` on table `Warehouse Activity Line`. `CreateInvtMvntWithoutSource` raises `OnCreateInvtMvntWithoutSourceOnAfterTransferFields(var WarehouseActivityLine, InternalMovementLine)`. It then passes that line to `CreatePickOrMoveLine`, which inserts the take line and, at a bin location, a place line from the same record. Both lines therefore keep the value.

After creating the inventory movement, the codeunit deletes the handled internal movement lines, and the header when no lines remain. The new activity lines do not point back to the internal movement line.

`"Whse.-Activity-Register"` registers both types, but `CreateRegActivLine` branches on the activity type. An inventory movement goes to `Registered Invt. Movement Line` through `TransferFields`, with `OnBeforeRegisteredInvtMovementLineInsert`. All other types go to `Registered Whse. Activity Line`. At bin locations, both types post warehouse entries through the same `RegisterWhseJnlLine` and `OnBeforeWhseJnlRegisterLine`.

## Best Practice

Decide which movement documents the feature covers. For each one, add the field with the same number to `Warehouse Activity Line` and to the matching registered line table. Then copy it at creation time:

- Internal movements: subscribe to `OnCreateInvtMvntWithoutSourceOnAfterTransferFields` on `"Create Inventory Pick/Movement"`.
- Movement worksheets: subscribe to `OnAfterTransferFromMovWkshLine` on `Warehouse Activity Line`.

Registration then copies the value by `TransferFields`. For warehouse entries, copy it to the warehouse journal line in `OnBeforeWhseJnlRegisterLine`; see [carry fields to warehouse picks, put-aways and registered activities](carry-fields-to-warehouse-picks-put-aways-and-registered-activities.md). Use the activity type, not the location, to choose which registered table a report or page reads.

See sample: [`carry-fields-through-warehouse-movements-and-internal-movements.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-through-warehouse-movements-and-internal-movements.good.al).

## Anti Pattern

Extend only `Registered Whse. Activity Line` and expect it to hold internal movements. Those land in `Registered Invt. Movement Line`, so the field stays empty with no error. Another mistake is to read the internal movement during registration to fetch the value. By then the line is usually deleted, and the activity line has no reference to it.

See sample: [`carry-fields-through-warehouse-movements-and-internal-movements.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-through-warehouse-movements-and-internal-movements.bad.al).

## References

- [Create Inventory Pick/Movement, CreateInvtMvntWithoutSource and SetLineData](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/CreateInventoryPickMovement.Codeunit.al).
- [Internal Movement page, Create Inventory Movement action](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/InternalDocument/InternalMovement.Page.al).
- [Warehouse Activity Line, TransferFromMovWkshLine and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/WarehouseActivityLine.Table.al).
- [Whse.-Activity-Register, CreateRegActivLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/WhseActivityRegister.Codeunit.al).

## Examples

- [Good: carry-fields-through-warehouse-movements-and-internal-movements.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-through-warehouse-movements-and-internal-movements.good.al)
- [Bad: carry-fields-through-warehouse-movements-and-internal-movements.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-through-warehouse-movements-and-internal-movements.bad.al)

## Names

- [report 7305 "Whse.-Source - Create Document"](../../../../objects/report/7305.md) (possibly related: a code span names it)
- [table 5773 "Registered Whse. Activity Line"](../../../../objects/table/5773.md) (possibly related: a code span names it)
- [codeunit 7322 "Create Inventory Pick/Movement"](../../../../objects/codeunit/7322.md) (possibly related: a code span names it)
- [table 7345 "Registered Invt. Movement Line"](../../../../objects/table/7345.md) (possibly related: a code span names it)
- [table 5767 "Warehouse Activity Line"](../../../../objects/table/5767.md) (possibly related: a code span names it)
- [codeunit 7307 "Whse.-Activity-Register"](../../../../objects/codeunit/7307.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
