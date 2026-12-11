---
id: guideline/microsoft/knowledge/finance-extensions/carry-purchase-and-depreciation-fields-to-fixed-asset-entries
type: guideline
title: Carry purchase and depreciation fields to fixed asset entries
summary: A purchase line of type Fixed Asset never posts through an FA journal. Purch. Post Invoice collects it in Invoice Posting Buffer with buffer type Fixed Asset, builds a Gen. Journal Line with CopyFromPurchHeader, CopyToGenJnlLine and then CopyToGenJnlLineFA, and posts it. Gen.
tier: official
language: en
tags:
  - fixed-asset
  - acquisition-cost
  - purchase-line
  - invoice-posting-buffer
  - copytogenjnllinefa
  - calculate-depreciation
  - onbeforefajnllineinsert
  - onbeforegenjnllineinsert
  - fa-ledger-entry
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
  input_hash: 4809961df39ab742173a0eca3ab7ec9d1b95600f
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-purchase-and-depreciation-fields-to-fixed-asset-entries.md
    title: "microsoft/BCQuality: Carry purchase and depreciation fields to fixed asset entries"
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
    - to: object/codeunit/816
      title: codeunit 816 "Purch. Post Invoice"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/55
      title: table 55 "Invoice Posting Buffer"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/12
      title: codeunit 12 "Gen. Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5632
      title: codeunit 5632 "FA Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5604
      title: codeunit 5604 "Make FA Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5601
      title: table 5601 "FA Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/carry-purchase-and-depreciation-fields-to-fixed-asset-entries.md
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
  - CopyFromPurchHeader
  - CopyToGenJnlLine
  - CopyToGenJnlLineFA
  - CopyFromGenJnlLine
  - OnAfterCopyToGenJnlLine
  - OnAfterCopyToGenJnlLineFA
  - OnAfterCopyGenJnlLineFromPurchHeader
  - OnAfterCopyFromGenJnlLine
  - OnBeforeFAJnlLineInsert
  - OnBeforeGenJnlLineInsert
  - TransferFields
---

# Carry purchase and depreciation fields to fixed asset entries

> A purchase line of type Fixed Asset never posts through an FA journal. Purch. Post Invoice collects it in Invoice Posting Buffer with buffer type Fixed Asset, builds a Gen. Journal Line with CopyFromPurchHeader, CopyToGenJnlLine and then CopyToGenJnlLineFA, and posts it. Gen.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-purchase-and-depreciation-fields-to-fixed-asset-entries.md) · microsoft layer · finance-extensions · BC all · tier official · derived

## Description

A purchase line of type Fixed Asset never posts through an FA journal. `Purch. Post Invoice` collects it in `Invoice Posting Buffer` with buffer type Fixed Asset, builds a `Gen. Journal Line` with `CopyFromPurchHeader`, `CopyToGenJnlLine` and then `CopyToGenJnlLineFA`, and posts it. `Gen. Jnl.-Post Line` hands the line to `FA Jnl.-Post Line`, which builds the FA ledger entry in `Make FA Ledger Entry`.`CopyFromGenJnlLine`. A custom purchase field therefore crosses three hops: purchase line to buffer, buffer or header to journal line, journal line to FA ledger entry.

Depreciation follows yet another path. Report `Calculate Depreciation` writes FA journal lines when the depreciation book does not integrate depreciation with G/L, and general journal lines when it does. It raises `OnBeforeFAJnlLineInsert(var TempFAJournalLine; var FAJournalLine)` and `OnBeforeGenJnlLineInsert(var TempGenJournalLine; var GenJournalLine)` just before each insert.

## Best Practice

For a purchase line field, put it in the buffer as carry sales and purchase line fields to G/L through the Invoice Posting Buffer describes, including its grouping key when values may differ per line. Copy it from buffer to journal line in `OnAfterCopyToGenJnlLine` or `OnAfterCopyToGenJnlLineFA` on `Invoice Posting Buffer`. For a header field, use `OnAfterCopyGenJnlLineFromPurchHeader`. The last hop is the `OnAfterCopyFromGenJnlLine` subscriber on `Make FA Ledger Entry`; see [carry custom fields to FA ledger entries](carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines.md).

For a value that depreciation lines must carry, set it in both `OnBeforeFAJnlLineInsert` and `OnBeforeGenJnlLineInsert` of `Calculate Depreciation`, so it does not depend on the book's G/L integration.

See sample: [`carry-purchase-and-depreciation-fields-to-fixed-asset-entries.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-purchase-and-depreciation-fields-to-fixed-asset-entries.good.al).

## Anti Pattern

Expect a purchase line field to reach the FA ledger because it has the same field number on `FA Ledger Entry`: no hop on this path uses `TransferFields` from the purchase line. Or handle only one of the two depreciation insert events, so the value depends on a setup flag.

See sample: [`carry-purchase-and-depreciation-fields-to-fixed-asset-entries.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-purchase-and-depreciation-fields-to-fixed-asset-entries.bad.al).

## References

- [Purch. Post Invoice, PrepareGenJnlLine for fixed asset buffer lines](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Posting/PurchPostInvoice.Codeunit.al).
- [Invoice Posting Buffer, CopyToGenJnlLineFA and its event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/ReceivablesPayables/InvoicePostingBuffer.Table.al).
- [Gen. Jnl.-Post Line, PostFixedAsset](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Posting/GenJnlPostLine.Codeunit.al).
- [Calculate Depreciation report](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/FixedAssets/Depreciation/CalculateDepreciation.Report.al).

## Examples

- [Good: carry-purchase-and-depreciation-fields-to-fixed-asset-entries.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-purchase-and-depreciation-fields-to-fixed-asset-entries.good.al)
- [Bad: carry-purchase-and-depreciation-fields-to-fixed-asset-entries.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-purchase-and-depreciation-fields-to-fixed-asset-entries.bad.al)

## Names

- [codeunit 816 "Purch. Post Invoice"](../../../../objects/codeunit/816.md) (possibly related: a code span names it)
- [table 55 "Invoice Posting Buffer"](../../../../objects/table/55.md) (possibly related: a code span names it)
- [codeunit 12 "Gen. Jnl.-Post Line"](../../../../objects/codeunit/12.md) (possibly related: a code span names it)
- [codeunit 5632 "FA Jnl.-Post Line"](../../../../objects/codeunit/5632.md) (possibly related: a code span names it)
- [codeunit 5604 "Make FA Ledger Entry"](../../../../objects/codeunit/5604.md) (possibly related: a code span names it)
- [table 5601 "FA Ledger Entry"](../../../../objects/table/5601.md) (possibly related: a code span names it)

## Changed by

- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
