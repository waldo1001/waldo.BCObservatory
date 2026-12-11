---
id: guideline/microsoft/knowledge/sales-purchase/mirror-purchase-fields-on-every-transferfields-target
type: guideline
title: Mirror custom purchase fields on every TransferFields target
summary: Purchase posting creates posted headers with TransferFields(PurchHeader, true, true) into Purch. Rcpt. Header, Purch. Inv. Header, Purch. Cr. Memo Hdr. and Return Shipment Header. Archiving copies the header into Purchase Header Archive the same way.
tier: official
language: en
tags:
  - transferfields
  - tableextension
  - purchase-header
  - purch-inv-header
  - purch-rcpt-header
  - purch-cr-memo-hdr
  - return-shipment-header
  - purchase-header-archive
  - initfrompurchline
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
  input_hash: 48aefcfefba6a30a3eb1f79a8f772e46090cd086
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/mirror-purchase-fields-on-every-transferfields-target.md
    title: "microsoft/BCQuality: Mirror custom purchase fields on every TransferFields target"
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
    - to: object/table/120
      title: table 120 "Purch. Rcpt. Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6650
      title: table 6650 "Return Shipment Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5109
      title: table 5109 "Purchase Header Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/121
      title: table 121 "Purch. Rcpt. Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/125
      title: table 125 "Purch. Cr. Memo Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6651
      title: table 6651 "Return Shipment Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5110
      title: table 5110 "Purchase Line Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/mirror-purchase-fields-on-every-transferfields-target.md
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
  - InitFromPurchLine
  - TransferFields
---

# Mirror custom purchase fields on every TransferFields target

> Purchase posting creates posted headers with TransferFields(PurchHeader, true, true) into Purch. Rcpt. Header, Purch. Inv. Header, Purch. Cr. Memo Hdr. and Return Shipment Header. Archiving copies the header into Purchase Header Archive the same way.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/mirror-purchase-fields-on-every-transferfields-target.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

Purchase posting creates posted headers with `TransferFields(PurchHeader, true, true)` into `Purch. Rcpt. Header`, `Purch. Inv. Header`, `Purch. Cr. Memo Hdr.` and `Return Shipment Header`. Archiving copies the header into `Purchase Header Archive` the same way. Posted lines are created by `InitFromPurchLine`, which calls `TransferFields(PurchLine)` on `Purch. Rcpt. Line`, `Purch. Inv. Line`, `Purch. Cr. Memo Line` and `Return Shipment Line`. Archiving copies lines into `Purchase Line Archive`.

`TransferFields` matches fields by number. A table extension field reaches a target only if the target has a field with the same number and a compatible type. A different number is skipped without any error.

## Best Practice

Give the custom field the same field number, name, type and length on `Purchase Header` or `Purchase Line` and on every target table the plan needs. Unless the plan states that a document type never needs the field, that means all four posted tables and the archive. Type and length must match, as [TransferFields mirrored fields must match type and length](../data-modeling/transferfields-mirrored-fields-must-match-type-and-length.md) explains.

No subscriber is needed for these stages; the standard `TransferFields` call does the copy. Keep the mirrored fields non-editable on the posted tables. Sales documents follow the same rule; see [mirror sales fields on every TransferFields target](mirror-sales-fields-on-every-transferfields-target.md).

See sample: [`mirror-purchase-fields-on-every-transferfields-target.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/mirror-purchase-fields-on-every-transferfields-target.good.al).

## Anti Pattern

Extend only `Purchase Header` and `Purch. Inv. Header`, or use a different field number on the posted table, then patch the posted header in a subscriber with `Modify`. Receipts, credit memos, return shipments and archives stay blank, and every posted invoice costs an extra write.

See sample: [`mirror-purchase-fields-on-every-transferfields-target.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/mirror-purchase-fields-on-every-transferfields-target.bad.al).

## References

- [Purch.-Post, posted headers created with TransferFields](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Posting/PurchPost.Codeunit.al).
- [Purch. Inv. Line, InitFromPurchLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/History/PurchInvLine.Table.al).
- [ArchiveManagement, purchase header and line archive with TransferFields](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Utilities/ArchiveManagement.Codeunit.al).

## Examples

- [Good: mirror-purchase-fields-on-every-transferfields-target.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/mirror-purchase-fields-on-every-transferfields-target.good.al)
- [Bad: mirror-purchase-fields-on-every-transferfields-target.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/mirror-purchase-fields-on-every-transferfields-target.bad.al)

## Names

- [table 120 "Purch. Rcpt. Header"](../../../../objects/table/120.md) (possibly related: a code span names it)
- [table 6650 "Return Shipment Header"](../../../../objects/table/6650.md) (possibly related: a code span names it)
- [table 5109 "Purchase Header Archive"](../../../../objects/table/5109.md) (possibly related: a code span names it)
- [table 121 "Purch. Rcpt. Line"](../../../../objects/table/121.md) (possibly related: a code span names it)
- [table 125 "Purch. Cr. Memo Line"](../../../../objects/table/125.md) (possibly related: a code span names it)
- [table 6651 "Return Shipment Line"](../../../../objects/table/6651.md) (possibly related: a code span names it)
- [table 5110 "Purchase Line Archive"](../../../../objects/table/5110.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
