---
id: guideline/microsoft/knowledge/sales-purchase/restore-archived-sales-document-revalidates-custom-fields
type: guideline
title: Restoring an archived sales document revalidates custom fields
summary: ArchiveManagement stores a sales document with TransferFields into Sales Header Archive and Sales Line Archive. A custom field with the same number on the archive tables is archived without any subscriber.
tier: official
language: en
tags:
  - archivemanagement
  - restoresalesdocument
  - sales-header-archive
  - sales-line-archive
  - onaftertransferfromarchtosalesheader
  - onaftertransferfromarchtosalesline
  - transferfields
  - default-values
  - tableextension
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
  input_hash: 174331de7414afb1ac7c9435dfb78c35b6cb69ab
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/restore-archived-sales-document-revalidates-custom-fields.md
    title: "microsoft/BCQuality: Restoring an archived sales document revalidates custom fields"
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
    - to: object/table/5107
      title: table 5107 "Sales Header Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/restore-archived-sales-document-revalidates-custom-fields.md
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
  - ArchiveManagement
  - TransferFields
  - RestoreSalesDocument
  - OnAfterTransferFromArchToSalesHeader
  - OnAfterTransferFromArchToSalesLine
  - OnAfterRestoreSalesDocument
---

# Restoring an archived sales document revalidates custom fields

> ArchiveManagement stores a sales document with TransferFields into Sales Header Archive and Sales Line Archive. A custom field with the same number on the archive tables is archived without any subscriber.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/restore-archived-sales-document-revalidates-custom-fields.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

`ArchiveManagement` stores a sales document with `TransferFields` into `Sales Header Archive` and `Sales Line Archive`. A custom field with the same number on the archive tables is archived without any subscriber.

`RestoreSalesDocument` deletes the current document, inserts a new `Sales Header` and copies the archive back with `TransferFields`. It then validates `Sell-to Customer No.` or `Sell-to Contact No.`, the bill-to party, `Salesperson Code` and `Payment Terms Code`. Each line is copied back with `TransferFields`, inserted, and then `No.`, `Location Code`, `Quantity`, `Unit Price` and other standard fields are validated again.

Those validations run the master data defaults. A custom field that a subscriber defaults from the customer or the item is overwritten with today's master value, not the archived one. Only after the validations does the code raise `OnAfterTransferFromArchToSalesHeader` and `OnAfterTransferFromArchToSalesLine`, just before `Modify(true)`.

`ArchiveManagement` has no restore procedure for purchase documents.

## Best Practice

Mirror the field on `Sales Header Archive` and `Sales Line Archive` with the same number; see [mirror sales fields on every TransferFields target](mirror-sales-fields-on-every-transferfields-target.md). If the field is also defaulted from master data, as in [default sales and purchase fields from master data](default-sales-and-purchase-fields-from-master-data.md), subscribe to `OnAfterTransferFromArchToSalesHeader` and `OnAfterTransferFromArchToSalesLine` and assign the archived value again. The record is modified right after the event, so assign without `Modify`.

Test the restore with a customer or item whose default changed after the document was archived.

See sample: [`restore-archived-sales-document-revalidates-custom-fields.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/restore-archived-sales-document-revalidates-custom-fields.good.al).

## Anti Pattern

Rely on the `TransferFields` copy alone for a field that is also defaulted on validation. The restore then silently replaces the archived value. Or reassign it in `OnAfterRestoreSalesDocument` by reading the lines and calling `Modify` on each: that adds a second write per line after the restore has already modified them.

See sample: [`restore-archived-sales-document-revalidates-custom-fields.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/restore-archived-sales-document-revalidates-custom-fields.bad.al).

## References

- [ArchiveManagement, StoreSalesDocument and RestoreSalesDocument](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Utilities/ArchiveManagement.Codeunit.al).

## Examples

- [Good: restore-archived-sales-document-revalidates-custom-fields.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/restore-archived-sales-document-revalidates-custom-fields.good.al)
- [Bad: restore-archived-sales-document-revalidates-custom-fields.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/restore-archived-sales-document-revalidates-custom-fields.bad.al)

## Names

- [table 5107 "Sales Header Archive"](../../../../objects/table/5107.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
