---
id: guideline/microsoft/knowledge/pricing/price-worksheet-and-copy-lines-carry-custom-fields-by-field-number
type: guideline
title: Price worksheet and copy lines carry custom fields by field number
summary: Users maintain prices in bulk with the Price Worksheet page and the Suggest Lines and Copy Lines actions on price lists.
tier: official
language: en
tags:
  - price-worksheet-line
  - price-list-line
  - transferfields
  - implementnewprices
  - copylines
  - addlines
  - suggest-price-lines
  - tableextension
  - field-number
  - pricing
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
  input_hash: 7fd9b3714c594edd84bf2763151426f3b1804f38
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/price-worksheet-and-copy-lines-carry-custom-fields-by-field-number.md
    title: "microsoft/BCQuality: Price worksheet and copy lines carry custom fields by field number"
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
    - to: object/page/7022
      title: page 7022 "Price Worksheet"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7017
      title: codeunit 7017 "Price List Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7022
      title: table 7022 "Price Worksheet Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7001
      title: table 7001 "Price List Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/pricing/price-worksheet-and-copy-lines-carry-custom-fields-by-field-number.md
layer: microsoft
kind: rule
domain: pricing
bc_version:
  - 19..
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - CopyToWorksheetLine
  - InsertWorksheetLine
  - TransferFields
  - ImplementNewPrices
  - ActivateDraftLines
  - CopyLines
  - CopyLine
  - AddLines
  - AddLine
  - OnAddLineOnAfterPopulatePriceListLineFields
  - OnCopyLineOnAfterAdjustAmounts
  - OnCopyToWorksheetLineOnBeforeInsert
  - ImplementNewPrice
---

# Price worksheet and copy lines carry custom fields by field number

> Users maintain prices in bulk with the Price Worksheet page and the Suggest Lines and Copy Lines actions on price lists.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/price-worksheet-and-copy-lines-carry-custom-fields-by-field-number.md) · microsoft layer · pricing · BC 19.. · tier official · derived

## Description

Users maintain prices in bulk with the `Price Worksheet` page and the Suggest Lines and Copy Lines actions on price lists. These actions run `Price List Management` and move data in three different ways:
- Price worksheet: `CopyToWorksheetLine` and `InsertWorksheetLine` fill `Price Worksheet Line` with `TransferFields` from `Price List Line`. `ImplementNewPrices` moves the rows back with `PriceListLine.TransferFields(PriceWorksheetLine)`, inserts or modifies the price list lines (a modified line is set to Draft), and then activates them with `ActivateDraftLines`. The worksheet line repeats the price list line fields with the same numbers (1 to 37) and adds its own from 100.
- Copy Lines (`CopyLines`): `CopyLine` assigns the whole source record (`ToPriceListLine := FromPriceListLine`), then applies the target header with `CopyFrom(ToPriceListHeader, ForceDefaults)`.
- Suggest Lines (`AddLines`): `AddLine` builds a new line from the header and a `Price Asset`, so it starts without any custom value.

A custom field on `Price List Line` therefore survives Copy Lines, but it is lost on a round trip through the worksheet unless `Price Worksheet Line` has a field with the same number and a compatible type. Suggest Lines never fills it.

## Best Practice

Give every custom `Price List Line` field a twin on `Price Worksheet Line` with the same field number, name and type, and show it on the worksheet page. Fill values that Suggest Lines cannot know in `OnAddLineOnAfterPopulatePriceListLineFields`. Adjust copied values in `OnCopyLineOnAfterAdjustAmounts`, which runs for both the price list and the worksheet target, before the insert. Use `OnCopyToWorksheetLineOnBeforeInsert` for values that exist only on the worksheet line. Code that implements worksheet lines should call `ImplementNewPrices` and should not write `Price List Line` itself; the rules for direct writes are in [create price lists from code](create-price-lists-from-code-through-header-defaults-and-status-validation.md).

See sample: [`price-worksheet-and-copy-lines-carry-custom-fields-by-field-number.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/price-worksheet-and-copy-lines-carry-custom-fields-by-field-number.good.al).

## Anti Pattern

Extend only `Price List Line`, or give the worksheet field a different number. The field compiles, works on the price list page and survives Copy Lines. After Implement Price Change, every line that went through the worksheet is written without its value. `ImplementNewPrice` reuses one `Price List Line` variable for all rows, so the field holds a blank or the value left from the previous row, and no error is shown.

See sample: [`price-worksheet-and-copy-lines-carry-custom-fields-by-field-number.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/price-worksheet-and-copy-lines-carry-custom-fields-by-field-number.bad.al).

## References

- [Price List Management: AddLine, CopyLine, CopyToWorksheetLine, InsertWorksheetLine, ImplementNewPrice](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Pricing/PriceList/PriceListManagement.Codeunit.al).
- [Price Worksheet Line](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Pricing/Worksheet/PriceWorksheetLine.Table.al).
- [Price Worksheet page: SuggestLines, CopyLines, ImplementPriceChange actions](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Pricing/Worksheet/PriceWorksheet.Page.al).

## Examples

- [Good: price-worksheet-and-copy-lines-carry-custom-fields-by-field-number.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/price-worksheet-and-copy-lines-carry-custom-fields-by-field-number.good.al)
- [Bad: price-worksheet-and-copy-lines-carry-custom-fields-by-field-number.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/price-worksheet-and-copy-lines-carry-custom-fields-by-field-number.bad.al)

## Names

- [page 7022 "Price Worksheet"](../../../../objects/page/7022.md) (possibly related: a code span names it)
- [codeunit 7017 "Price List Management"](../../../../objects/codeunit/7017.md) (possibly related: a code span names it)
- [table 7022 "Price Worksheet Line"](../../../../objects/table/7022.md) (possibly related: a code span names it)
- [table 7001 "Price List Line"](../../../../objects/table/7001.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
