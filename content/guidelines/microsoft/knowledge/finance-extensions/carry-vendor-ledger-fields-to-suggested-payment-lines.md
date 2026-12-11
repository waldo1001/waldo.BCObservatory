---
id: guideline/microsoft/knowledge/finance-extensions/carry-vendor-ledger-fields-to-suggested-payment-lines
type: guideline
title: Carry vendor ledger fields to suggested payment lines through the payment buffer
summary: Suggest Vendor Payments does not copy vendor ledger entries straight into the payment journal. For each entry it fills a temporary Vendor Payment Buffer with CopyFieldsFromVendorLedgerEntry, then creates one Gen.
tier: official
language: en
tags:
  - suggest-vendor-payments
  - payment-journal
  - vendor-payment-buffer
  - vendor-ledger-entry
  - copyfieldsfromvendorledgerentry
  - copyfieldstogenjournalline
  - summarize-per-vendor
  - payment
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
  input_hash: a55823c768fae61f5e54324e970c21698f94b794
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-vendor-ledger-fields-to-suggested-payment-lines.md
    title: "microsoft/BCQuality: Carry vendor ledger fields to suggested payment lines through the payment buffer"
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
    - change/bcquality/299
  related:
    - to: object/report/393
      title: report 393 "Suggest Vendor Payments"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/475
      title: table 475 "Vendor Payment Buffer"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/carry-vendor-ledger-fields-to-suggested-payment-lines.md
layer: microsoft
kind: rule
domain: finance-extensions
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
  - CopyFieldsFromVendorLedgerEntry
  - CopyFieldsToGenJournalLine
---

# Carry vendor ledger fields to suggested payment lines through the payment buffer

> Suggest Vendor Payments does not copy vendor ledger entries straight into the payment journal. For each entry it fills a temporary Vendor Payment Buffer with CopyFieldsFromVendorLedgerEntry, then creates one Gen.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-vendor-ledger-fields-to-suggested-payment-lines.md) · microsoft layer · finance-extensions · BC all · tier official · derived

## Description

`Suggest Vendor Payments` does not copy vendor ledger entries straight into the payment journal. For each entry it fills a temporary `Vendor Payment Buffer` with `CopyFieldsFromVendorLedgerEntry`, then creates one `Gen. Journal Line` per buffer row and copies the buffer to it with `CopyFieldsToGenJournalLine`. Both methods assign named fields one by one and end with an integration event on `Vendor Payment Buffer`: `OnAfterCopyFieldsFromVendorLedgerEntry(VendorLedgerEntrySource; var VendorPaymentBufferTarget)` and `OnAfterCopyFieldsToGenJournalLine(VendorPaymentBufferSource; var GenJournalLineTarget)`.

With **Summarize per Vendor**, entries are merged into one buffer row per primary key: `Vendor No.`, `Currency Code`, `Vendor Ledg. Entry No.` (set to 0), `Dimension Entry No.` and `Remit-to Code`. When the row already exists, `Find()` reloads it and only the amount is added. A custom field therefore keeps the value of the first entry in the group, and an extension cannot add it to the buffer's primary key.

## Best Practice

Add the field to `Vendor Payment Buffer` and `Gen. Journal Line`, then subscribe to both copy events. If the value differs per invoice, decide what it means on a summarized payment line: carry it only when **Summarize per Vendor** is off, or use a value that is constant per vendor. From the payment journal line, the field reaches the vendor and bank ledger entries through the standard journal-line events; see [carry Gen. Journal Line fields to G/L, VAT and bank entries](carry-gen-journal-line-fields-to-gl-vat-and-bank-entries.md) and carry purchase fields to the vendor ledger.

See sample: [`carry-vendor-ledger-fields-to-suggested-payment-lines.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-vendor-ledger-fields-to-suggested-payment-lines.good.al).

## Anti Pattern

Fill the field after the report runs, by finding the new journal lines and looking up "their" vendor ledger entry, or expect a per-invoice value on a summarized line. Summarized lines have no single source entry, and the lookup picks an arbitrary one.

See sample: [`carry-vendor-ledger-fields-to-suggested-payment-lines.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-vendor-ledger-fields-to-suggested-payment-lines.bad.al).

## References

- [Suggest Vendor Payments, buffer filling and summarizing](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Payables/SuggestVendorPayments.Report.al).
- [Vendor Payment Buffer, key and copy events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Payables/VendorPaymentBuffer.Table.al).

## Examples

- [Good: carry-vendor-ledger-fields-to-suggested-payment-lines.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-vendor-ledger-fields-to-suggested-payment-lines.good.al)
- [Bad: carry-vendor-ledger-fields-to-suggested-payment-lines.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-vendor-ledger-fields-to-suggested-payment-lines.bad.al)

## Names

- [report 393 "Suggest Vendor Payments"](../../../../objects/report/393.md) (possibly related: a code span names it)
- [table 475 "Vendor Payment Buffer"](../../../../objects/table/475.md) (possibly related: a code span names it)

## Changed by

- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
