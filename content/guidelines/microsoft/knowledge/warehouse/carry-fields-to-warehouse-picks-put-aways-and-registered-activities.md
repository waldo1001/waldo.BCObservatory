---
id: guideline/microsoft/knowledge/warehouse/carry-fields-to-warehouse-picks-put-aways-and-registered-activities
type: guideline
title: Carry fields to warehouse picks, put-aways and registered activities
summary: "A custom field on a warehouse shipment or receipt line does not reach a pick or put-away by itself. Each hop uses its own mechanism:"
tier: official
language: en
tags:
  - warehouse-activity-line
  - registered-whse-activity-line
  - create-pick
  - create-put-away
  - onaftertransferfromshptline
  - onbeforewhseactivlineinsert
  - whse-activity-register
  - onbeforewhsejnlregisterline
  - posted-whse-receipt-line
  - warehouse-entry
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-09T00:15:33.331Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: d83cc1b179cd92b61dbe7d2edb90836e0fcf4fe4
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-to-warehouse-picks-put-aways-and-registered-activities.md
    title: "microsoft/BCQuality: Carry fields to warehouse picks, put-aways and registered activities"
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
    - to: object/table/7321
      title: table 7321 "Warehouse Shipment Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5767
      title: table 5767 "Warehouse Activity Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7319
      title: table 7319 "Posted Whse. Receipt Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7313
      title: codeunit 7313 "Create Put-away"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5773
      title: table 5773 "Registered Whse. Activity Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7307
      title: codeunit 7307 "Whse.-Activity-Register"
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
    - to: object/table/7317
      title: table 7317 "Warehouse Receipt Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7312
      title: table 7312 "Warehouse Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/warehouse/carry-fields-to-warehouse-picks-put-aways-and-registered-activities.md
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
  - TransferFromShptLine
  - CreateNewWhseActivity
  - TransferFields
  - CreateRegActivLine
  - RegisterWhseJnlLine
  - TransferFromPickWkshLine
  - TransferFromIntPickLine
  - OnAfterTransferFromShptLine
  - OnBeforeWhseActivLineInsert
  - OnBeforeWhseJnlRegisterLine
  - OnBeforeInsertWhseEntry
---

# Carry fields to warehouse picks, put-aways and registered activities

> A custom field on a warehouse shipment or receipt line does not reach a pick or put-away by itself. Each hop uses its own mechanism:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-to-warehouse-picks-put-aways-and-registered-activities.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

A custom field on a warehouse shipment or receipt line does not reach a pick or put-away by itself. Each hop uses its own mechanism:

| Hop | Mechanism |
| --- | --- |
| `Warehouse Shipment Line` to `Warehouse Activity Line` (pick) | `"Create Pick"` builds each take and place line through `TransferFromShptLine`, field by field, which raises `OnAfterTransferFromShptLine(var WarehouseActivityLine, WarehouseShipmentLine)` on `Warehouse Activity Line` |
| `Posted Whse. Receipt Line` to `Warehouse Activity Line` (put-away) | `"Create Put-away"` fills each line field by field in `CreateNewWhseActivity` and raises `OnBeforeWhseActivLineInsert(var WarehouseActivityLine, PostedWhseRcptLine)` before the insert |
| `Warehouse Activity Line` to `Registered Whse. Activity Line` | `"Whse.-Activity-Register"` uses `TransferFields` in `CreateRegActivLine` |
| `Warehouse Activity Line` to `Warehouse Journal Line` | `RegisterWhseJnlLine` assigns fields one by one and raises `OnBeforeWhseJnlRegisterLine(var WarehouseJournalLine, WarehouseActivityLine)` before it runs `"Whse. Jnl.-Register Line"` |

Put-aways are created from the posted receipt line, not from the open `Warehouse Receipt Line`. Receipt posting copies the receipt line to the posted line with `TransferFields`, so the value must be on the posted line with the same field number.

Registration writes warehouse entries only at locations with `Bin Mandatory`, one per take or place line. Picks from a pick worksheet or an internal pick use other builders: `TransferFromPickWkshLine` and `TransferFromIntPickLine`, each with its own `OnAfterTransferFrom...` event.

## Best Practice

Give the field the same number and type on `Warehouse Activity Line` and `Registered Whse. Activity Line`, so registration copies it with no subscriber. Then add one creation subscriber per source the feature needs:

- Picks from shipments: `OnAfterTransferFromShptLine` on table `Warehouse Activity Line`. It runs for every temporary take, place and breakbulk line, so all of them get the value.
- Put-aways from receipts: `OnBeforeWhseActivLineInsert` on `"Create Put-away"`, reading the posted receipt line.

When the value must reach warehouse entries, add it to `Warehouse Journal Line` and `Warehouse Entry`. Copy it in `OnBeforeWhseJnlRegisterLine` on `"Whse.-Activity-Register"`, then to the entry in `OnBeforeInsertWhseEntry`, as described in [carry fields to warehouse entries through the warehouse journal line](carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.md). The earlier hops are in [carry source line fields to warehouse receipt and shipment lines](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-source-line-fields-to-warehouse-receipt-and-shipment-lines.md) and [carry warehouse document fields to posted warehouse documents](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-warehouse-document-fields-to-posted-warehouse-documents.md).

See sample: [`carry-fields-to-warehouse-picks-put-aways-and-registered-activities.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-to-warehouse-picks-put-aways-and-registered-activities.good.al).

## Anti Pattern

Copy the value to the pick in `OnBeforeWhseActivLineInsert` on `"Create Pick"`. That event passes the activity line and header, not the shipment line, and breakbulk and place lines are inserted by other calls. Another mistake is to read the open `Warehouse Receipt Line` when creating a put-away: it can already be deleted after posting. Finding registered lines afterwards and calling `Modify` adds a write outside registration.

See sample: [`carry-fields-to-warehouse-picks-put-aways-and-registered-activities.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-to-warehouse-picks-put-aways-and-registered-activities.bad.al).

## References

- [Create Pick, CreateTempActivityLine and CreateWhseDocLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/CreatePick.Codeunit.al).
- [Warehouse Activity Line, TransferFromShptLine and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/WarehouseActivityLine.Table.al).
- [Create Put-away, CreateNewWhseActivity](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/CreatePutaway.Codeunit.al).
- [Whse.-Activity-Register, CreateRegActivLine and RegisterWhseJnlLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/WhseActivityRegister.Codeunit.al).

## Examples

- [Good: carry-fields-to-warehouse-picks-put-aways-and-registered-activities.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-to-warehouse-picks-put-aways-and-registered-activities.good.al)
- [Bad: carry-fields-to-warehouse-picks-put-aways-and-registered-activities.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-fields-to-warehouse-picks-put-aways-and-registered-activities.bad.al)

## Names

- [table 7321 "Warehouse Shipment Line"](../../../../objects/table/7321.md) (possibly related: a code span names it)
- [table 5767 "Warehouse Activity Line"](../../../../objects/table/5767.md) (possibly related: a code span names it)
- [table 7319 "Posted Whse. Receipt Line"](../../../../objects/table/7319.md) (possibly related: a code span names it)
- [codeunit 7313 "Create Put-away"](../../../../objects/codeunit/7313.md) (possibly related: a code span names it)
- [table 5773 "Registered Whse. Activity Line"](../../../../objects/table/5773.md) (possibly related: a code span names it)
- [codeunit 7307 "Whse.-Activity-Register"](../../../../objects/codeunit/7307.md) (possibly related: a code span names it)
- [table 7311 "Warehouse Journal Line"](../../../../objects/table/7311.md) (possibly related: a code span names it)
- [codeunit 7301 "Whse. Jnl.-Register Line"](../../../../objects/codeunit/7301.md) (possibly related: a code span names it)
- [table 7317 "Warehouse Receipt Line"](../../../../objects/table/7317.md) (possibly related: a code span names it)
- [table 7312 "Warehouse Entry"](../../../../objects/table/7312.md) (possibly related: a code span names it)

---

From microsoft/BCQuality at 42c14db, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
