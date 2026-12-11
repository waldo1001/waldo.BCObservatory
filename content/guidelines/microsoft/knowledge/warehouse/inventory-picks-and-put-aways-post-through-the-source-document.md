---
id: guideline/microsoft/knowledge/warehouse/inventory-picks-and-put-aways-post-through-the-source-document
type: guideline
title: Inventory picks and put-aways post through the source document
summary: "In basic warehousing, an inventory pick or put-away is a Warehouse Activity Line linked to its source line through Source Type, Source No. and Source Line No.. Creation and posting work as follows:"
tier: official
language: en
tags:
  - invt-pick
  - invt-put-away
  - whse-activity-post
  - posted-invt-pick-line
  - posted-invt-put-away-line
  - create-inventory-pick-movement
  - create-inventory-put-away
  - onbeforenewwhseactivlineinsertfromsales
  - onupdatesourcedocumentonbeforemodifysalesline
  - item-ledger-entry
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
  input_hash: 6429319dd19a0f2086efa55b4b130c8f6a4445b0
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/inventory-picks-and-put-aways-post-through-the-source-document.md
    title: "microsoft/BCQuality: Inventory picks and put-aways post through the source document"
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
    - to: object/table/5767
      title: table 5767 "Warehouse Activity Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7322
      title: codeunit 7322 "Create Inventory Pick/Movement"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7321
      title: codeunit 7321 "Create Inventory Put-away"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/page/7312
      title: page 7312 "Put-away Template"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7324
      title: codeunit 7324 "Whse.-Activity-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/80
      title: codeunit 80 "Sales-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/90
      title: codeunit 90 "Purch.-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7343
      title: table 7343 "Posted Invt. Pick Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7341
      title: table 7341 "Posted Invt. Put-away Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/warehouse/inventory-picks-and-put-aways-post-through-the-source-document.md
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
  - OnUpdateSourceDocumentOnBeforeModifySalesLine
  - OnUpdateSourceDocumentOnBeforePurchLineModify
  - TransferFields
  - CreateWhseJnlLine
  - OnAfterCreateWhseJnlLine
  - OnAfterInitWarehouseActivityLine
  - OnBeforeNewWhseActivLineInsertFromPurchase
---

# Inventory picks and put-aways post through the source document

> In basic warehousing, an inventory pick or put-away is a Warehouse Activity Line linked to its source line through Source Type, Source No. and Source Line No.. Creation and posting work as follows:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/inventory-picks-and-put-aways-post-through-the-source-document.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

In basic warehousing, an inventory pick or put-away is a `Warehouse Activity Line` linked to its source line through `Source Type`, `Source No.` and `Source Line No.`. Creation and posting work as follows:

- **Creation.** `"Create Inventory Pick/Movement"` builds pick lines from a `Sales Line` field by field, then raises `OnBeforeNewWhseActivLineInsertFromSales(var WarehouseActivityLine, var SalesLine, var WarehouseActivityHeader, var RemQtyToPickBase)`. `"Create Inventory Put-away"` builds put-away lines from a `Purchase Line` and raises its own `OnBeforeNewWhseActivLineInsertFromPurchase(var WarehouseActivityLine, PurchaseLine)`. The names repeat across the two codeunits, but the signatures differ. With the `Put-away Template` bin policy, `"Create Inventory Put-away"` creates lines in a second routine that raises only `OnAfterInitWarehouseActivityLine(var WarehouseActivityLine)`, without the source record.
- **Posting.** `"Whse.-Activity-Post"` sums the activity lines per source line into a temporary buffer. It writes quantity to ship or receive and the bin code back to the source line, then raises `OnUpdateSourceDocumentOnBeforeModifySalesLine` or `OnUpdateSourceDocumentOnBeforePurchLineModify` before `Modify`. It then runs `"Sales-Post"` or `"Purch.-Post"` on the source header.
- **Results.** Item ledger entries come from that source document posting, so from the sales or purchase line, not from the activity line. `Posted Invt. Pick Line` and `Posted Invt. Put-away Line` are copied from the activity line with `TransferFields`. At bin locations, `CreateWhseJnlLine` builds warehouse entries from each activity line and raises `OnAfterCreateWhseJnlLine`.

## Best Practice

Treat the source line as the carrier of any value that must reach item ledger entries. Copy it from the sales or purchase line to the item journal line as for any document posting; see carry sales line fields to the item ledger.

When the value must show on the inventory pick or put-away, add it to `Warehouse Activity Line` and copy it in the creation event of each source the feature needs. For put-aways at locations that use the put-away template policy, also subscribe to `OnAfterInitWarehouseActivityLine` and read the source line by its source fields. Give the field the same number on the posted inventory pick or put-away line, so `TransferFields` copies it.

When users enter the value on the activity line and it must reach the ledger, write it back in `OnUpdateSourceDocumentOnBeforeModifySalesLine` or `OnUpdateSourceDocumentOnBeforePurchLineModify`. Several activity lines for one source line are merged into a single buffer line before this event. Define one value per source line, or check that the lines agree.

See sample: [`inventory-picks-and-put-aways-post-through-the-source-document.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/inventory-picks-and-put-aways-post-through-the-source-document.good.al).

## Anti Pattern

Add the field only to the activity line and expect it to reach item ledger entries, or copy it into the item journal line from a guessed activity line. The item journal line is built by sales or purchase posting, which never reads the activity line. Another mistake is to subscribe to `OnBeforeNewWhseActivLineInsertFromPurchase` on `"Create Inventory Pick/Movement"`. That event serves picks for outbound purchase lines, such as return orders, not purchase put-aways.

See sample: [`inventory-picks-and-put-aways-post-through-the-source-document.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/inventory-picks-and-put-aways-post-through-the-source-document.bad.al).

## References

- [Create Inventory Pick/Movement, CreatePickOrMoveFromSales](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/CreateInventoryPickMovement.Codeunit.al).
- [Create Inventory Put-away, CreateWarehouseActivityLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/CreateInventoryPutaway.Codeunit.al).
- [Whse.-Activity-Post, UpdateSourceDocument, PostSourceDocument and CreatePostedActivLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Warehouse/Activity/WhseActivityPost.Codeunit.al).

## Examples

- [Good: inventory-picks-and-put-aways-post-through-the-source-document.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/inventory-picks-and-put-aways-post-through-the-source-document.good.al)
- [Bad: inventory-picks-and-put-aways-post-through-the-source-document.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/inventory-picks-and-put-aways-post-through-the-source-document.bad.al)

## Names

- [table 5767 "Warehouse Activity Line"](../../../../objects/table/5767.md) (possibly related: a code span names it)
- [codeunit 7322 "Create Inventory Pick/Movement"](../../../../objects/codeunit/7322.md) (possibly related: a code span names it)
- [codeunit 7321 "Create Inventory Put-away"](../../../../objects/codeunit/7321.md) (possibly related: a code span names it)
- [page 7312 "Put-away Template"](../../../../objects/page/7312.md) (possibly related: a code span names it)
- [codeunit 7324 "Whse.-Activity-Post"](../../../../objects/codeunit/7324.md) (possibly related: a code span names it)
- [codeunit 80 "Sales-Post"](../../../../objects/codeunit/80.md) (possibly related: a code span names it)
- [codeunit 90 "Purch.-Post"](../../../../objects/codeunit/90.md) (possibly related: a code span names it)
- [table 7343 "Posted Invt. Pick Line"](../../../../objects/table/7343.md) (possibly related: a code span names it)
- [table 7341 "Posted Invt. Put-away Line"](../../../../objects/table/7341.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
