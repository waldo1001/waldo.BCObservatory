---
id: guideline/microsoft/knowledge/sales-purchase/carry-sales-and-purchase-line-fields-to-gl-through-the-invoice-posting-buffer
type: guideline
title: Carry sales and purchase line fields to G/L entries through the Invoice Posting Buffer
summary: Sales and purchase lines do not become G/L entries one by one. Sales Post Invoice and Purch. Post Invoice fill a temporary Invoice Posting Buffer per line and merge lines that share the same Group ID, built by BuildPrimaryKey from accounts, posting groups, dimensions and similar fields.
tier: official
language: en
tags:
  - invoice-posting-buffer
  - g-l-entry
  - buildprimarykey
  - onafterbuildprimarykey
  - onpreparelineonafterfillinvoicepostingbuffer
  - onaftercopytogenjnlline
  - sales-post-invoice-events
  - purch-post-invoice-events
  - group-id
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
  input_hash: c62e182b03042dd7d757bdd66b72d7ade0fab0a4
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-and-purchase-line-fields-to-gl-through-the-invoice-posting-buffer.md
    title: "microsoft/BCQuality: Carry sales and purchase line fields to G/L entries through the Invoice Posting Buffer"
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
    - to: object/codeunit/825
      title: codeunit 825 "Sales Post Invoice Events"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/826
      title: codeunit 826 "Purch. Post Invoice Events"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/carry-sales-and-purchase-line-fields-to-gl-through-the-invoice-posting-buffer.md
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
  - BuildPrimaryKey
  - CopyToGenJnlLine
  - OnAfterCopyToGenJnlLine
  - OnPrepareLineOnAfterFillInvoicePostingBuffer
  - TempInvoicePostingBuffer
  - IsHandled
  - OnAfterBuildPrimaryKey
  - PadField
  - OnAfterCopyGLEntryFromGenJnlLine
---

# Carry sales and purchase line fields to G/L entries through the Invoice Posting Buffer

> Sales and purchase lines do not become G/L entries one by one. Sales Post Invoice and Purch. Post Invoice fill a temporary Invoice Posting Buffer per line and merge lines that share the same Group ID, built by BuildPrimaryKey from accounts, posting groups, dimensions and similar fields.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-and-purchase-line-fields-to-gl-through-the-invoice-posting-buffer.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

Sales and purchase lines do not become G/L entries one by one. `Sales Post Invoice` and `Purch. Post Invoice` fill a temporary `Invoice Posting Buffer` per line and merge lines that share the same `Group ID`, built by `BuildPrimaryKey` from accounts, posting groups, dimensions and similar fields. When a line joins an existing group, the buffer adds up the amounts and keeps the other fields of the first line in the group. Each group then becomes one `Gen. Journal Line` through `CopyToGenJnlLine`, which ends with `OnAfterCopyToGenJnlLine`, and then a G/L entry.

A custom line field therefore reaches G/L only if it is copied into the buffer and, when lines with different values must stay separate, made part of the `Group ID`. The fill event is published by `Sales Post Invoice Events` (codeunit 825) and `Purch. Post Invoice Events` (codeunit 826), both as `OnPrepareLineOnAfterFillInvoicePostingBuffer`. The purchase event adds `TempInvoicePostingBuffer`, the line counters and `var IsHandled`; setting `IsHandled` skips the standard buffer update for that line.

## Best Practice

Add the field to `Invoice Posting Buffer`, `Gen. Journal Line` and `G/L Entry`. Then subscribe to:

1. `OnPrepareLineOnAfterFillInvoicePostingBuffer` on the events codeunit of each side, to copy the line value into the buffer. Leave `IsHandled` untouched on the purchase event.
2. `OnAfterBuildPrimaryKey` on `Invoice Posting Buffer`, to add the field to `Group ID` when lines with different values must post separately. `Group ID` is `Text[1000]`; pad the value with `PadField` as the standard key does.
3. `OnAfterCopyToGenJnlLine` on `Invoice Posting Buffer`, to copy the value to the journal line, and `OnAfterCopyGLEntryFromGenJnlLine` on `G/L Entry`, to copy it to the entry.

Extending `G/L Entry` has a cost; see [prefer a related table over stored fields on hot ledgers](../performance/prefer-related-table-over-extension-on-hot-ledgers.md).

See sample: [`carry-sales-and-purchase-line-fields-to-gl-through-the-invoice-posting-buffer.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-and-purchase-line-fields-to-gl-through-the-invoice-posting-buffer.good.al).

## Anti Pattern

Copy the field into the buffer but leave it out of `Group ID`. Two lines with the same account and posting groups but different values merge into one G/L entry that carries only the first line's value. Subscribing to `OnPrepareLineOnAfterFillInvoicePostingBuffer` on codeunit `"Sales Post Invoice"`, as older examples on Microsoft Learn show, also fails: the event is published by `"Sales Post Invoice Events"`.

See sample: [`carry-sales-and-purchase-line-fields-to-gl-through-the-invoice-posting-buffer.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-and-purchase-line-fields-to-gl-through-the-invoice-posting-buffer.bad.al).

## References

- [Invoice Posting Buffer, BuildPrimaryKey, Update and CopyToGenJnlLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/ReceivablesPayables/InvoicePostingBuffer.Table.al).
- [Sales Post Invoice Events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Posting/SalesPostInvoiceEvents.Codeunit.al).
- [Purch. Post Invoice Events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Posting/PurchPostInvoiceEvents.Codeunit.al).
- [Extending G/L entry aggregations when posting invoices](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-invoice-posting-example). Its publisher codeunit and setup step predate the current source.

## Examples

- [Good: carry-sales-and-purchase-line-fields-to-gl-through-the-invoice-posting-buffer.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-and-purchase-line-fields-to-gl-through-the-invoice-posting-buffer.good.al)
- [Bad: carry-sales-and-purchase-line-fields-to-gl-through-the-invoice-posting-buffer.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/carry-sales-and-purchase-line-fields-to-gl-through-the-invoice-posting-buffer.bad.al)

## Names

- [codeunit 815 "Sales Post Invoice"](../../../../objects/codeunit/815.md) (possibly related: a code span names it)
- [codeunit 816 "Purch. Post Invoice"](../../../../objects/codeunit/816.md) (possibly related: a code span names it)
- [table 55 "Invoice Posting Buffer"](../../../../objects/table/55.md) (possibly related: a code span names it)
- [codeunit 825 "Sales Post Invoice Events"](../../../../objects/codeunit/825.md) (possibly related: a code span names it)
- [codeunit 826 "Purch. Post Invoice Events"](../../../../objects/codeunit/826.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
