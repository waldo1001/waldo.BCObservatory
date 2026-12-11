---
id: guideline/microsoft/knowledge/pricing/copy-applied-price-list-line-fields-in-onaftersetprice
type: guideline
title: Copy fields of the applied price list line in OnAfterSetPrice
summary: The price calculation selects a Price List Line and hands it to SetPrice of the Line With Price codeunit. SetPrice assigns only named fields, such as Unit Price, Allow Line Disc. and Allow Invoice Disc. on a sales line, Direct Unit Cost on a purchase line, or Line Discount % for a discount.
tier: official
language: en
tags:
  - price-list-line
  - onaftersetprice
  - sales-line-price
  - purchase-line-price
  - job-planning-line-price
  - isrealline
  - amount-type
  - tableextension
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
  input_hash: 6df71f3d8cf220d6ee68b69b4dcd6faaa1f738e7
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/copy-applied-price-list-line-fields-in-onaftersetprice.md
    title: "microsoft/BCQuality: Copy fields of the applied price list line in OnAfterSetPrice"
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
    - to: object/table/7001
      title: table 7001 "Price List Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/interface/line-with-price
      title: interface "Line With Price"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7020
      title: codeunit 7020 "Sales Line - Price"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7021
      title: codeunit 7021 "Purchase Line - Price"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7024
      title: codeunit 7024 "Job Planning Line - Price"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7022
      title: table 7022 "Price Worksheet Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/pricing/copy-applied-price-list-line-fields-in-onaftersetprice.md
layer: microsoft
kind: rule
domain: pricing
bc_version:
  - 25..
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - SetPrice
  - OnAfterSetPrice
  - CurrPriceType
  - GetLineWithCalculatedPrice
  - AmountType
  - FillBestLine
  - IsRealLine
  - IsPriceUpdateNeeded
  - OnAfterApplyPrice
  - OnAfterUpdateUnitPrice
---

# Copy fields of the applied price list line in OnAfterSetPrice

> The price calculation selects a Price List Line and hands it to SetPrice of the Line With Price codeunit. SetPrice assigns only named fields, such as Unit Price, Allow Line Disc. and Allow Invoice Disc. on a sales line, Direct Unit Cost on a purchase line, or Line Discount % for a discount.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/copy-applied-price-list-line-fields-in-onaftersetprice.md) · microsoft layer · pricing · BC 25.. · tier official · derived

## Description

The price calculation selects a `Price List Line` and hands it to `SetPrice` of the `Line With Price` codeunit. `SetPrice` assigns only named fields, such as `Unit Price`, `Allow Line Disc.` and `Allow Invoice Disc.` on a sales line, `Direct Unit Cost` on a purchase line, or `Line Discount %` for a discount. A custom field on the price list line never reaches the document line on its own.

`SetPrice` ends with `OnAfterSetPrice`, which receives the applied price list line together with the document line. The signatures below apply from BC25: the sales and purchase signatures are already present in BC21, but the project signature did not include `CurrPriceType` through BC24.
- `Sales Line - Price`: `OnAfterSetPrice(var SalesLine; PriceListLine; AmountType; var SalesHeader)`.
- `Purchase Line - Price`: `OnAfterSetPrice(var PurchaseLine; PriceListLine; AmountType; CurrPriceType; var PurchaseHeader)`.
- `Job Planning Line - Price`: `OnAfterSetPrice(var JobPlanningLine; PriceListLine; AmountType; CurrPriceType)`.

The line in the codeunit is a copy. `GetLineWithCalculatedPrice` assigns it back to the document line after the calculation, so values set in the subscriber arrive on the line without a `Modify`. The event runs for the automatic calculation and for the Get Price lookup (`Pick`).

The event needs guards. It runs once for `AmountType` `Discount` and once for `Price`, possibly with two different price list lines. When no line is found, `FillBestLine` passes a filled fallback record whose `IsRealLine` returns false (`Line No.` 0), so its custom fields are blank. On sales lines of type Resource, the same codeunit also runs with the `Purchase` price type to get the unit cost. `SetPrice` for the price is skipped when `IsPriceUpdateNeeded` returns false, for example when nothing is found and `Quantity` or `Variant Code` changed.

## Best Practice

Add the field to `Price List Line` and to the document line, and copy it in `OnAfterSetPrice`. Copy only for the amount type the field belongs to, check `PriceListLine."Price Type"` on documents that compute costs too, and decide what a fallback line (`IsRealLine` false) means. Usually it means "clear the value", because the price no longer comes from a price list. Add the same field with the same number to `Price Worksheet Line`, so the worksheet keeps it; see [price worksheet and copy lines carry custom fields](price-worksheet-and-copy-lines-carry-custom-fields-by-field-number.md).

See sample: [`copy-applied-price-list-line-fields-in-onaftersetprice.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/copy-applied-price-list-line-fields-in-onaftersetprice.good.al).

## Anti Pattern

Subscribe to `OnAfterApplyPrice` or `OnAfterUpdateUnitPrice` on `Sales Line` and look up the price list line again with filters on asset and source. These events do not receive the applied line, and the lookup does not repeat source levels, minimum quantity, currency or the best-price choice, so it can return a different line. Copying without checking `AmountType` lets the discount line overwrite the value taken from the price line.

See sample: [`copy-applied-price-list-line-fields-in-onaftersetprice.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/copy-applied-price-list-line-fields-in-onaftersetprice.bad.al).

## References

- [Sales Line - Price: SetPrice and OnAfterSetPrice](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Pricing/SalesLinePrice.Codeunit.al).
- [Purchase Line - Price: SetPrice and OnAfterSetPrice](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Pricing/PurchaseLinePrice.Codeunit.al).
- [Job Planning Line - Price: SetPrice and OnAfterSetPrice](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Planning/JobPlanningLinePrice.Codeunit.al).
- [Price Calculation - V16: ApplyPrice, ApplyDiscount, Pick](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Pricing/Calculation/PriceCalculationV16.Codeunit.al).
- [Price List Line: IsRealLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Pricing/PriceList/PriceListLine.Table.al).
- [Sales Line: GetLineWithCalculatedPrice, ApplyResUnitCost](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Document/SalesLine.Table.al).

## Examples

- [Good: copy-applied-price-list-line-fields-in-onaftersetprice.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/copy-applied-price-list-line-fields-in-onaftersetprice.good.al)
- [Bad: copy-applied-price-list-line-fields-in-onaftersetprice.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/copy-applied-price-list-line-fields-in-onaftersetprice.bad.al)

## Names

- [table 7001 "Price List Line"](../../../../objects/table/7001.md) (possibly related: a code span names it)
- [interface "Line With Price"](../../../../objects/interface/line-with-price.md) (possibly related: a code span names it)
- [codeunit 7020 "Sales Line - Price"](../../../../objects/codeunit/7020.md) (possibly related: a code span names it)
- [codeunit 7021 "Purchase Line - Price"](../../../../objects/codeunit/7021.md) (possibly related: a code span names it)
- [codeunit 7024 "Job Planning Line - Price"](../../../../objects/codeunit/7024.md) (possibly related: a code span names it)
- [table 7022 "Price Worksheet Line"](../../../../objects/table/7022.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
