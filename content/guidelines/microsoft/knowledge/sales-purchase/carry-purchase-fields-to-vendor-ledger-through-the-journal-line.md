---
id: guideline/microsoft/knowledge/sales-purchase/carry-purchase-fields-to-vendor-ledger-through-the-journal-line
type: guideline
title: Carry purchase fields to the vendor ledger through the journal line
summary: Purchase posting does not create Vendor Ledger Entry from Purchase Header directly. Purch. Post Invoice builds a Gen. Journal Line with CopyFromPurchHeader, and Gen. Jnl.-Post Line initializes the vendor entry from that journal line with CopyFromGenJnlLine.
tier: official
language: en
tags:
  - vendor-ledger-entry
  - gen-journal-line
  - copyfrompurchheader
  - onaftercopygenjnllinefrompurchheader
  - onaftercopyvendledgerentryfromgenjnlline
  - onaftercopyitemjnllinefrompurchline
  - purch-post-invoice
  - item-journal-line
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-09T00:13:21.052Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 814abf2feb8202ef5bc41f03ad188c5fde831ada
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-purchase-fields-to-vendor-ledger-through-the-journal-line.md
    title: "microsoft/BCQuality: Carry purchase fields to the vendor ledger through the journal line"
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
    - to: object/codeunit/816
      title: codeunit 816 "Purch. Post Invoice"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/12
      title: codeunit 12 "Gen. Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/90
      title: codeunit 90 "Purch.-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/83
      title: table 83 "Item Journal Line"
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
repo_path: microsoft/knowledge/sales-purchase/carry-purchase-fields-to-vendor-ledger-through-the-journal-line.md
layer: microsoft
kind: rule
domain: sales-purchase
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
  - CopyFromPurchHeader
  - CopyFromGenJnlLine
  - OnAfterCopyGenJnlLineFromPurchHeader
  - OnAfterCopyVendLedgerEntryFromGenJnlLine
  - CopyFromPurchLine
  - OnAfterCopyItemJnlLineFromPurchLine
  - OnAfterInitItemLedgEntry
  - OnAfterPostPurchaseDoc
---

# Carry purchase fields to the vendor ledger through the journal line

> Purchase posting does not create Vendor Ledger Entry from Purchase Header directly. Purch. Post Invoice builds a Gen. Journal Line with CopyFromPurchHeader, and Gen. Jnl.-Post Line initializes the vendor entry from that journal line with CopyFromGenJnlLine.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-purchase-fields-to-vendor-ledger-through-the-journal-line.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

Purchase posting does not create `Vendor Ledger Entry` from `Purchase Header` directly. `Purch. Post Invoice` builds a `Gen. Journal Line` with `CopyFromPurchHeader`, and `Gen. Jnl.-Post Line` initializes the vendor entry from that journal line with `CopyFromGenJnlLine`. Both methods assign named fields one by one and end with an integration event: `OnAfterCopyGenJnlLineFromPurchHeader` on `Gen. Journal Line` and `OnAfterCopyVendLedgerEntryFromGenJnlLine` on `Vendor Ledger Entry`.

Item lines follow the same shape. `Purch.-Post` builds an `Item Journal Line` with `CopyFromPurchLine`, which ends with `OnAfterCopyItemJnlLineFromPurchLine`, and `Item Jnl.-Post Line` raises `OnAfterInitItemLedgEntry` before inserting the item ledger entry.

## Best Practice

Add the field to `Gen. Journal Line` and `Vendor Ledger Entry`, then subscribe to both events: copy from the purchase header to the journal line, then from the journal line to the vendor entry while it is initialized. For a purchase line field that must reach the item ledger, add it to `Item Journal Line` and `Item Ledger Entry` and use `OnAfterCopyItemJnlLineFromPurchLine` and `OnAfterInitItemLedgEntry`. That second subscriber is shared with sales; see [carry sales line fields to the item ledger](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-line-fields-to-item-ledger-through-the-item-journal-line.md).

The value is then part of the posting itself, with no extra write. Store the field on the ledger entry only when users must see or filter it as a native list column, or it is read on almost every access. For optional or integration-only attributes, prefer a related table keyed by the entry number; see [prefer a related table over stored fields on hot ledgers](../performance/prefer-related-table-over-extension-on-hot-ledgers.md). Sales documents follow the same shape; see [carry sales fields to the customer ledger](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-fields-to-customer-ledger-through-the-journal-line.md).

The sample covers ordinary invoices only. If the requirement includes prepayment invoices, [use the prepayment copy events as well](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/prepayment-posting-uses-its-own-copy-events.md).

See sample: [`carry-purchase-fields-to-vendor-ledger-through-the-journal-line.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-purchase-fields-to-vendor-ledger-through-the-journal-line.good.al).

## Anti Pattern

Subscribe to `OnAfterPostPurchaseDoc`, find the vendor entry by document number and `Modify` it. The subscriber runs after the posting commit, so a failure leaves the posted entry without the value, and it edits a posted ledger entry outside the posting engine; see [do not modify or delete posted ledger entries](../finance/do-not-modify-or-delete-posted-ledger-entries.md).

See sample: [`carry-purchase-fields-to-vendor-ledger-through-the-journal-line.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-purchase-fields-to-vendor-ledger-through-the-journal-line.bad.al).

## References

- [Purch. Post Invoice, vendor journal line built with CopyFromPurchHeader](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Posting/PurchPostInvoice.Codeunit.al).
- [Vendor Ledger Entry, CopyFromGenJnlLine and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Payables/VendorLedgerEntry.Table.al).
- [Item Journal Line, CopyFromPurchLine and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Journal/ItemJournalLine.Table.al).

## Examples

- [Good: carry-purchase-fields-to-vendor-ledger-through-the-journal-line.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-purchase-fields-to-vendor-ledger-through-the-journal-line.good.al)
- [Bad: carry-purchase-fields-to-vendor-ledger-through-the-journal-line.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-purchase-fields-to-vendor-ledger-through-the-journal-line.bad.al)

## Names

- [codeunit 816 "Purch. Post Invoice"](../../../../objects/codeunit/816.md) (possibly related: a code span names it)
- [codeunit 12 "Gen. Jnl.-Post Line"](../../../../objects/codeunit/12.md) (possibly related: a code span names it)
- [codeunit 90 "Purch.-Post"](../../../../objects/codeunit/90.md) (possibly related: a code span names it)
- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)
- [codeunit 22 "Item Jnl.-Post Line"](../../../../objects/codeunit/22.md) (possibly related: a code span names it)
- [table 32 "Item Ledger Entry"](../../../../objects/table/32.md) (possibly related: a code span names it)

---

From microsoft/BCQuality at 42c14db, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
