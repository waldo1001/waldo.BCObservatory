---
id: guideline/microsoft/knowledge/sales-purchase/carry-sales-fields-to-customer-ledger-through-the-journal-line
type: guideline
title: Carry sales fields to the customer ledger through the journal line
summary: Sales posting does not create Cust. Ledger Entry from Sales Header directly. Sales Post Invoice builds a Gen. Journal Line with CopyFromSalesHeader, and Gen. Jnl.-Post Line creates the customer entry from that journal line with CopyFromGenJnlLine.
tier: official
language: en
tags:
  - cust-ledger-entry
  - gen-journal-line
  - copyfromsalesheader
  - onaftercopygenjnllinefromsalesheader
  - onaftercopycustledgerentryfromgenjnlline
  - onaftercopyglentryfromgenjnlline
  - sales-post-invoice
  - g-l-entry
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
  input_hash: bf1bf3905a8f2cb84016e3182e9c81e42ced38b3
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-fields-to-customer-ledger-through-the-journal-line.md
    title: "microsoft/BCQuality: Carry sales fields to the customer ledger through the journal line"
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
    - change/bcquality/296
  related:
    - to: object/codeunit/815
      title: codeunit 815 "Sales Post Invoice"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/12
      title: codeunit 12 "Gen. Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/carry-sales-fields-to-customer-ledger-through-the-journal-line.md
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
  - CopyFromSalesHeader
  - CopyFromGenJnlLine
  - OnAfterCopyGenJnlLineFromSalesHeader
  - OnAfterCopyCustLedgerEntryFromGenJnlLine
  - OnAfterCopyGLEntryFromGenJnlLine
  - CopyFromPurchHeader
  - OnAfterPostSalesDoc
---

# Carry sales fields to the customer ledger through the journal line

> Sales posting does not create Cust. Ledger Entry from Sales Header directly. Sales Post Invoice builds a Gen. Journal Line with CopyFromSalesHeader, and Gen. Jnl.-Post Line creates the customer entry from that journal line with CopyFromGenJnlLine.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-fields-to-customer-ledger-through-the-journal-line.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

Sales posting does not create `Cust. Ledger Entry` from `Sales Header` directly. `Sales Post Invoice` builds a `Gen. Journal Line` with `CopyFromSalesHeader`, and `Gen. Jnl.-Post Line` creates the customer entry from that journal line with `CopyFromGenJnlLine`. Both copy methods assign named fields one by one, so a custom field is not carried unless an extension copies it.

Each copy method ends with an integration event: `OnAfterCopyGenJnlLineFromSalesHeader` on `Gen. Journal Line` and `OnAfterCopyCustLedgerEntryFromGenJnlLine` on `Cust. Ledger Entry`. These are the supported places to carry the value.

## Best Practice

Add the field to `Gen. Journal Line` and `Cust. Ledger Entry`, then subscribe to both events. The first copies the value from the sales header to the journal line. The second copies it from the journal line to the customer entry while it is being initialized, before it is inserted. The value is then part of the posting itself, with no extra write. Store the field on the ledger entry only when users must see or filter it as a native list column, or it is read on almost every access. For optional or integration-only attributes, prefer a related table keyed by the entry number; see [prefer a related table over stored fields on hot ledgers](../performance/prefer-related-table-over-extension-on-hot-ledgers.md).

The journal-line field also lets the value reach other entries built from the same line. For example, `OnAfterCopyGLEntryFromGenJnlLine` on `G/L Entry` can copy it to the G/L entries, if the plan needs it there. Purchase posting follows the same shape with `CopyFromPurchHeader` and `Vendor Ledger Entry`.

The sample covers ordinary invoices only. If the requirement includes prepayment invoices, [use the prepayment copy events as well](prepayment-posting-uses-its-own-copy-events.md).

See sample: [`carry-sales-fields-to-customer-ledger-through-the-journal-line.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-fields-to-customer-ledger-through-the-journal-line.good.al).

## Anti Pattern

Subscribe to `OnAfterPostSalesDoc`, find the customer entry by document number and `Modify` it. That subscriber runs after the posting commit, so a failure leaves posted entries without the value. It also edits a posted ledger entry outside the posting engine; see [do not modify or delete posted ledger entries](../finance/do-not-modify-or-delete-posted-ledger-entries.md).

See sample: [`carry-sales-fields-to-customer-ledger-through-the-journal-line.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-fields-to-customer-ledger-through-the-journal-line.bad.al).

## References

- [Gen. Journal Line, CopyFromSalesHeader and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Journal/GenJournalLine.Table.al).
- [Cust. Ledger Entry, CopyFromGenJnlLine and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Receivables/CustLedgerEntry.Table.al).
- [Gen. Jnl.-Post Line, InitCustLedgEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Posting/GenJnlPostLine.Codeunit.al).

## Examples

- [Good: carry-sales-fields-to-customer-ledger-through-the-journal-line.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-fields-to-customer-ledger-through-the-journal-line.good.al)
- [Bad: carry-sales-fields-to-customer-ledger-through-the-journal-line.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-fields-to-customer-ledger-through-the-journal-line.bad.al)

## Names

- [codeunit 815 "Sales Post Invoice"](../../../../objects/codeunit/815.md) (possibly related: a code span names it)
- [codeunit 12 "Gen. Jnl.-Post Line"](../../../../objects/codeunit/12.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
