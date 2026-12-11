---
id: guideline/microsoft/knowledge/sales-purchase/propagate-sales-and-purchase-header-fields-to-lines
type: guideline
title: Propagate sales and purchase header fields to lines the standard way
summary: 'Sales Header and Purchase Header have a routine for pushing a changed header field to the existing lines: UpdateSalesLinesByFieldNo and UpdatePurchLinesByFieldNo. Standard fields call it from their OnValidate, for example UpdateSalesLinesByFieldNo(FieldNo("Shipment Date"), CurrFieldNo <> 0).'
tier: official
language: en
tags:
  - updatesaleslinesbyfieldno
  - updatepurchlinesbyfieldno
  - onupdatesaleslinebychangedfieldname
  - onupdatepurchlinesbychangedfieldname
  - header-to-line
  - modifyall
  - sales-header
  - purchase-header
  - confirm-dialog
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
  input_hash: 08b733f0591d32ab26a745689bbde19d5e18d21e
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/propagate-sales-and-purchase-header-fields-to-lines.md
    title: "microsoft/BCQuality: Propagate sales and purchase header fields to lines the standard way"
    date: "2026-12-08"
    commit: f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/record/record-modifyall-method
  objects: []
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
  changes:
    - change/bcquality/296
repo_path: microsoft/knowledge/sales-purchase/propagate-sales-and-purchase-header-fields-to-lines.md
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
  - UpdateSalesLinesByFieldNo
  - UpdatePurchLinesByFieldNo
  - OnValidate
  - OnUpdateSalesLineByChangedFieldName
  - OnUpdatePurchLinesByChangedFieldName
  - ChangedFieldNo
  - InitHeaderDefaults
  - OnAfterInitHeaderDefaults
  - SalesHeader
  - xSalesLine
  - PurchHeader
  - ModifyAll
---

# Propagate sales and purchase header fields to lines the standard way

> Sales Header and Purchase Header have a routine for pushing a changed header field to the existing lines: UpdateSalesLinesByFieldNo and UpdatePurchLinesByFieldNo. Standard fields call it from their OnValidate, for example UpdateSalesLinesByFieldNo(FieldNo("Shipment Date"), CurrFieldNo <> 0).

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/propagate-sales-and-purchase-header-fields-to-lines.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

`Sales Header` and `Purchase Header` have a routine for pushing a changed header field to the existing lines: `UpdateSalesLinesByFieldNo` and `UpdatePurchLinesByFieldNo`. Standard fields call it from their `OnValidate`, for example `UpdateSalesLinesByFieldNo(FieldNo("Shipment Date"), CurrFieldNo <> 0)`. The routine asks the user to confirm when its second parameter is true, modifies the header, loops over the lines, validates the standard fields it knows, and calls `Modify(true)` on each line.

For a field it does not know, such as a table extension field, the routine raises an event per line with the field's name and number. The event names are not symmetric: sales raises `OnUpdateSalesLineByChangedFieldName` (singular "Line"), purchases raise `OnUpdatePurchLinesByChangedFieldName` (plural "Lines"). Both pass the header, the line as `var`, the field name, the field number and the header's previous version.

## Best Practice

In the `OnValidate` of the custom header field, call `UpdateSalesLinesByFieldNo(FieldNo("<field>"), CurrFieldNo <> 0)` or the purchase equivalent. Subscribe to the event of that side and, when `ChangedFieldNo` is your field, `Validate` the line field from the header. The standard routine then gives you the user confirmation, skips documents with no lines and modifies each line with its triggers.

That routine only touches lines that already exist. A line added later takes its header values in `InitHeaderDefaults`, which runs when the line's `No.` is validated and ends with `OnAfterInitHeaderDefaults` on `Sales Line` (`var SalesLine`, `SalesHeader`, `xSalesLine`) and on `Purchase Line` (`var PurchLine`, `PurchHeader`, `var TempPurchLine`). Subscribe to it as well, so new and existing lines get the same value.

Spell the event name exactly as each publisher declares it; a sales subscriber copied to purchases with the name adjusted by analogy does not bind.

See sample: [`propagate-sales-and-purchase-header-fields-to-lines.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/propagate-sales-and-purchase-header-fields-to-lines.good.al).

## Anti Pattern

Update the lines with `SalesLine.ModifyAll("<field>", Rec."<field>")` in the header field's `OnValidate`. `ModifyAll` skips the line field's `OnValidate`, so anything that depends on it is not recalculated. It also gives the user no confirmation and runs even when the change came from code that should not touch the lines.

See sample: [`propagate-sales-and-purchase-header-fields-to-lines.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/propagate-sales-and-purchase-header-fields-to-lines.bad.al).

## References

- [Sales Header, UpdateSalesLinesByFieldNo](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Document/SalesHeader.Table.al).
- [Purchase Header, UpdatePurchLinesByFieldNo](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Document/PurchaseHeader.Table.al).

## Examples

- [Good: propagate-sales-and-purchase-header-fields-to-lines.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/propagate-sales-and-purchase-header-fields-to-lines.good.al)
- [Bad: propagate-sales-and-purchase-header-fields-to-lines.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/propagate-sales-and-purchase-header-fields-to-lines.bad.al)

## Names

- [Record.ModifyAll(Any, Any \[, Boolean\]) Method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/record/record-modifyall-method) (names ModifyAll)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
