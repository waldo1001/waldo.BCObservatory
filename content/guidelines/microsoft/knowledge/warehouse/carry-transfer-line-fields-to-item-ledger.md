---
id: guideline/microsoft/knowledge/warehouse/carry-transfer-line-fields-to-item-ledger
type: guideline
title: Carry transfer line fields to the item ledger through the posting codeunits
summary: "Sales and purchase lines reach the item journal through CopyFromSalesLine and CopyFromPurchLine, which end with integration events on Item Journal Line. Transfer lines do not: Item Journal Line has no copy method or event for a Transfer Line."
tier: official
language: en
tags:
  - transfer-line
  - item-journal-line
  - item-ledger-entry
  - onaftercreateitemjnlline
  - onbeforepostitemjournalline
  - onafterinititemledgentry
  - in-transit
  - transferorder-post-shipment
  - transferorder-post-receipt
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
  input_hash: 5e32e6f52e7556d06f7865d4b8152bd353ab9014
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-transfer-line-fields-to-item-ledger.md
    title: "microsoft/BCQuality: Carry transfer line fields to the item ledger through the posting codeunits"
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
    - to: object/table/83
      title: table 83 "Item Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5741
      title: table 5741 "Transfer Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5704
      title: codeunit 5704 "TransferOrder-Post Shipment"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5705
      title: codeunit 5705 "TransferOrder-Post Receipt"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5856
      title: codeunit 5856 "TransferOrder-Post Transfer"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/22
      title: codeunit 22 "Item Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/32
      title: table 32 "Item Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/warehouse/carry-transfer-line-fields-to-item-ledger.md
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
  - CopyFromSalesLine
  - CopyFromPurchLine
  - InsertTransferEntry
  - InitItemLedgEntry
  - OnAfterInitItemLedgEntry
  - OnAfterCopyItemJnlLineFromTransferLine
---

# Carry transfer line fields to the item ledger through the posting codeunits

> Sales and purchase lines reach the item journal through CopyFromSalesLine and CopyFromPurchLine, which end with integration events on Item Journal Line. Transfer lines do not: Item Journal Line has no copy method or event for a Transfer Line.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-transfer-line-fields-to-item-ledger.md) · microsoft layer · warehouse · BC all · tier official · derived

## Description

Sales and purchase lines reach the item journal through `CopyFromSalesLine` and `CopyFromPurchLine`, which end with integration events on `Item Journal Line`. Transfer lines do not: `Item Journal Line` has no copy method or event for a `Transfer Line`. Each transfer posting codeunit builds the item journal line itself and exposes its own event instead.

`TransferOrder-Post Shipment` raises `OnAfterCreateItemJnlLine(var ItemJournalLine, TransferLine, TransferShipmentHeader, TransferShipmentLine)` after building the shipment's journal line. `TransferOrder-Post Receipt` raises `OnBeforePostItemJournalLine(var ItemJournalLine, TransferLine, TransferReceiptHeader, TransferReceiptLine, CommitIsSuppressed, PreviewMode, TransLine, PostedWhseRcptHeader)` just before posting the receipt's journal line. `TransferOrder-Post Transfer` raises `OnAfterCreateItemJnlLine(var ItemJnlLine, TransLine, DirectTransHeader, DirectTransLine)` for direct transfers.

Each transfer journal line posts two item ledger entries: the negative entry at the source location and the positive entry at the new location, created by `InsertTransferEntry`. `Item Jnl.-Post Line` initializes both through `InitItemLedgEntry`, so `OnAfterInitItemLedgEntry` runs for each of them.

## Best Practice

Add the field to `Item Journal Line` and `Item Ledger Entry`. Copy it from the transfer line to the journal line in the codeunit event of every leg the plan needs: shipment, receipt and, if used, direct transfer. Then copy it from the journal line to the entry in `OnAfterInitItemLedgEntry`, the same subscriber that sales and purchase designs use; see carry sales line fields to the item ledger. The value then reaches the from-location, in-transit and to-location entries without extra writes.

If only some legs should carry the value, decide it in the journal-line subscribers, not in `OnAfterInitItemLedgEntry`, which cannot tell the legs apart by source document. Item tracking on transfers has its own rules; see [transfer item tracking through source reservation codeunits](../scm/transfer-item-tracking-through-source-reservation-codeunits.md).

See sample: [`carry-transfer-line-fields-to-item-ledger.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-transfer-line-fields-to-item-ledger.good.al).

## Anti Pattern

Look for an `OnAfterCopyItemJnlLineFromTransferLine` event on `Item Journal Line` because sales and purchases have one, then fall back to patching item ledger entries after posting. No such event exists, and the patch edits posted entries outside the posting engine.

See sample: [`carry-transfer-line-fields-to-item-ledger.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-transfer-line-fields-to-item-ledger.bad.al).

## References

- [TransferOrder-Post Shipment, CreateItemJnlLine and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Transfer/TransferOrderPostShipment.Codeunit.al).
- [TransferOrder-Post Receipt, OnBeforePostItemJournalLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Transfer/TransferOrderPostReceipt.Codeunit.al).
- [Item Jnl.-Post Line, InitItemLedgEntry and InsertTransferEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Posting/ItemJnlPostLine.Codeunit.al).

## Examples

- [Good: carry-transfer-line-fields-to-item-ledger.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-transfer-line-fields-to-item-ledger.good.al)
- [Bad: carry-transfer-line-fields-to-item-ledger.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/warehouse/carry-transfer-line-fields-to-item-ledger.bad.al)

## Names

- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)
- [table 5741 "Transfer Line"](../../../../objects/table/5741.md) (possibly related: a code span names it)
- [codeunit 5704 "TransferOrder-Post Shipment"](../../../../objects/codeunit/5704.md) (possibly related: a code span names it)
- [codeunit 5705 "TransferOrder-Post Receipt"](../../../../objects/codeunit/5705.md) (possibly related: a code span names it)
- [codeunit 5856 "TransferOrder-Post Transfer"](../../../../objects/codeunit/5856.md) (possibly related: a code span names it)
- [codeunit 22 "Item Jnl.-Post Line"](../../../../objects/codeunit/22.md) (possibly related: a code span names it)
- [table 32 "Item Ledger Entry"](../../../../objects/table/32.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
