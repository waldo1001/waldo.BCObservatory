---
id: guideline/microsoft/knowledge/sales-purchase/mirror-sales-fields-on-every-transferfields-target
type: guideline
title: Mirror custom sales fields on every TransferFields target
summary: Sales posting creates posted headers with TransferFields(SalesHeader, true, true) into Sales Shipment Header, Sales Invoice Header, Sales Cr.Memo Header and Return Receipt Header. Archiving does the same into Sales Header Archive.
tier: official
language: en
tags:
  - transferfields
  - tableextension
  - sales-header
  - sales-invoice-header
  - sales-shipment-header
  - sales-cr-memo-header
  - return-receipt-header
  - sales-header-archive
  - initfromsalesline
  - field-number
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
  input_hash: 902a0d28f087ad0c43f5e8683f47a604811961af
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/mirror-sales-fields-on-every-transferfields-target.md
    title: "microsoft/BCQuality: Mirror custom sales fields on every TransferFields target"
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
    - to: object/table/110
      title: table 110 "Sales Shipment Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/114
      title: table 114 "Sales Cr.Memo Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6660
      title: table 6660 "Return Receipt Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5107
      title: table 5107 "Sales Header Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/115
      title: table 115 "Sales Cr.Memo Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6661
      title: table 6661 "Return Receipt Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/mirror-sales-fields-on-every-transferfields-target.md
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
  - InitFromSalesLine
  - TransferFields
---

# Mirror custom sales fields on every TransferFields target

> Sales posting creates posted headers with TransferFields(SalesHeader, true, true) into Sales Shipment Header, Sales Invoice Header, Sales Cr.Memo Header and Return Receipt Header. Archiving does the same into Sales Header Archive.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/mirror-sales-fields-on-every-transferfields-target.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

Sales posting creates posted headers with `TransferFields(SalesHeader, true, true)` into `Sales Shipment Header`, `Sales Invoice Header`, `Sales Cr.Memo Header` and `Return Receipt Header`. Archiving does the same into `Sales Header Archive`. Posted lines are created by `InitFromSalesLine`, which calls `TransferFields(SalesLine)` on `Sales Shipment Line`, `Sales Invoice Line`, `Sales Cr.Memo Line` and `Return Receipt Line`. Archiving copies lines into `Sales Line Archive` the same way.

`TransferFields` matches fields by number. A table extension field reaches a target only if the target has a field with the same number and a compatible type. A different number is skipped without any error.

## Best Practice

Give the custom field the same field number, name, type and length on the source table and on every target table the plan needs. For a header field that means all four posted header tables and the archive, unless the plan states that a document type never needs it. For a line field, do the same on the line tables. Type and length must match, as [TransferFields mirrored fields must match type and length](../data-modeling/transferfields-mirrored-fields-must-match-type-and-length.md) explains.

No subscriber is needed for these stages; the standard `TransferFields` call does the copy. Keep the mirrored fields non-editable on the posted tables.

See sample: [`mirror-sales-fields-on-every-transferfields-target.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/mirror-sales-fields-on-every-transferfields-target.good.al).

## Anti Pattern

Add the field only to `Sales Header` and `Sales Invoice Header`, or use a different field number on the posted table. Then write an `OnAfter...Insert` subscriber that copies the value and calls `Modify`. The subscriber adds a write per posted document, misses the other posted and archive tables, and hides the real cause: the field numbers do not match.

See sample: [`mirror-sales-fields-on-every-transferfields-target.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/mirror-sales-fields-on-every-transferfields-target.bad.al).

## References

- [Sales-Post, posted headers created with TransferFields](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Posting/SalesPost.Codeunit.al).
- [Sales Invoice Line, InitFromSalesLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/History/SalesInvoiceLine.Table.al).
- [ArchiveManagement, header and line archive with TransferFields](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Utilities/ArchiveManagement.Codeunit.al).
- [Record.TransferFields method](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/methods-auto/record/record-transferfields-table-boolean-boolean-method).

## Examples

- [Good: mirror-sales-fields-on-every-transferfields-target.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/mirror-sales-fields-on-every-transferfields-target.good.al)
- [Bad: mirror-sales-fields-on-every-transferfields-target.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/mirror-sales-fields-on-every-transferfields-target.bad.al)

## Names

- [table 110 "Sales Shipment Header"](../../../../objects/table/110.md) (possibly related: a code span names it)
- [table 114 "Sales Cr.Memo Header"](../../../../objects/table/114.md) (possibly related: a code span names it)
- [table 6660 "Return Receipt Header"](../../../../objects/table/6660.md) (possibly related: a code span names it)
- [table 5107 "Sales Header Archive"](../../../../objects/table/5107.md) (possibly related: a code span names it)
- [table 115 "Sales Cr.Memo Line"](../../../../objects/table/115.md) (possibly related: a code span names it)
- [table 6661 "Return Receipt Line"](../../../../objects/table/6661.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
