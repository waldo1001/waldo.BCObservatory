---
id: guideline/microsoft/knowledge/pricing/purchase-and-project-prices-use-their-own-price-type-sources-and-fields
type: guideline
title: Purchase and project prices use their own price type, sources and amount fields
summary: "The price list model is shared, but each document reads a different slice of it. A design that only covers sales misses these differences: - Price type. Purchase Line asks for Price Type Purchase, and Sales Line - Price adds the sources for Sale."
tier: official
language: en
tags:
  - purchase-line-price
  - job-planning-line-price
  - price-type
  - direct-unit-cost
  - unit-cost
  - purchase-price-source-type
  - job-price-source-type
  - project-prices
  - price-list-header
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
  input_hash: 6f2a79036b681e28af26358213263f4d6b032e72
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/purchase-and-project-prices-use-their-own-price-type-sources-and-fields.md
    title: "microsoft/BCQuality: Purchase and project prices use their own price type, sources and amount fields"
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
    - to: object/enum/7009
      title: enum 7009 "Price Type"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7020
      title: codeunit 7020 "Sales Line - Price"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1003
      title: table 1003 "Job Planning Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7021
      title: codeunit 7021 "Purchase Line - Price"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/enum/7007
      title: enum 7007 "Purchase Price Source Type"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1001
      title: table 1001 "Job Task"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/enum/7008
      title: enum 7008 "Job Price Source Type"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7024
      title: codeunit 7024 "Job Planning Line - Price"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/enum/1004
      title: enum 1004 "Task Billing Method"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7001
      title: table 7001 "Price List Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/311
      title: table 311 "Sales & Receivables Setup"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/312
      title: table 312 "Purchases & Payables Setup"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/315
      title: table 315 "Jobs Setup"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/interface/line-with-price
      title: interface "Line With Price"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/pricing/purchase-and-project-prices-use-their-own-price-type-sources-and-fields.md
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
  - FindPriceAndDiscount
  - ApplyPrice
  - ApplyDiscount
  - AddJobAsSources
  - SetPrice
  - IsPriceUpdateNeeded
  - OnAfterAddSources
  - OnAfterFillBuffer
  - OnAfterSetPrice
  - CurrPriceType
---

# Purchase and project prices use their own price type, sources and amount fields

> The price list model is shared, but each document reads a different slice of it. A design that only covers sales misses these differences: - Price type. Purchase Line asks for Price Type Purchase, and Sales Line - Price adds the sources for Sale.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/purchase-and-project-prices-use-their-own-price-type-sources-and-fields.md) · microsoft layer · pricing · BC 25.. · tier official · derived

## Description

The price list model is shared, but each document reads a different slice of it. A design that only covers sales misses these differences:
- Price type. `Purchase Line` asks for `Price Type` Purchase, and `Sales Line - Price` adds the sources for `Sale`. `Job Planning Line`.`FindPriceAndDiscount` calls `ApplyPrice` twice, for `Sale` and for `Purchase`, and calls `ApplyDiscount` only for `Sale`. A sales line of type Resource also runs a `Purchase` calculation to get `Unit Cost (LCY)`.
- Sources. `Purchase Line - Price` adds `All Vendors`, `Vendor` (Buy-from Vendor), `Contact` and `Campaign`. The purchase subset enum `Purchase Price Source Type` has the values 20, 21, 50 and 51. Project sources (`All Jobs`, `Job`, `Job Task`, enum `Job Price Source Type` 30 to 32) come from `AddJobAsSources` on higher levels. A purchase line adds them whenever it has a project number, but a sales line adds them only on invoices. `Job Planning Line - Price` takes the customer from the project, or from the project task when `Task Billing Method` is not "One customer".
- Amount fields. `Price List Line` has `Unit Price` for sales, `Direct Unit Cost` for purchases, and `Unit Cost` for costs. `Cost Factor` is for project sales prices, and its validation tests that `Source Group` is Job. `Purchase Line - Price`.`SetPrice` copies `Direct Unit Cost`. `Job Planning Line - Price` copies `Unit Price` and `Cost Factor` for `Sale`. For `Purchase` it copies `Direct Unit Cost (LCY)` for items, both `Unit Cost` and `Direct Unit Cost (LCY)` for resources, and `Unit Cost`, or else `Direct Unit Cost`, for G/L accounts.
- Order and guards. A purchase line applies the price before the discount, a sales line the discount before the price. `Purchase Line - Price`.`IsPriceUpdateNeeded` returns false when `Prepmt. Amt. Inv.` is not zero.
- Price list headers. Validating `Source Type` derives `Price Type` and `Source Group` for customer and vendor sources. A project price list has `Source Group` Job and can be a sale or a purchase list, so `Price Type` must be set before `Source Type` is validated. The number series comes from `Sales & Receivables Setup`, `Purchases & Payables Setup` or `Jobs Setup`, by source group. `Allow Editing Active Price` is read from the sales or the purchase setup, by price type.

## Best Practice

For each document in scope, name the price type, the `Line With Price` codeunit and the amount field that the rule changes. Subscribe to that codeunit's own events, such as `OnAfterAddSources`, `OnAfterFillBuffer` and `OnAfterSetPrice`, because the sales, purchase and project codeunits each publish their own, with different parameters. The sample uses the BC25 project `OnAfterSetPrice` signature with `CurrPriceType` to distinguish sale from cost. Write purchase prices to `Direct Unit Cost` and project cost prices to `Unit Cost`. Set `Price Type` explicitly when creating project price lists; see [create price lists from code](create-price-lists-from-code-through-header-defaults-and-status-validation.md). A new source type must extend the matching subset enum; see [extend Price Source Type with the document subset enum](../data-modeling/extend-price-source-type-must-sync-document-subset-enum.md).

See sample: [`purchase-and-project-prices-use-their-own-price-type-sources-and-fields.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/purchase-and-project-prices-use-their-own-price-type-sources-and-fields.good.al).

## Anti Pattern

Reuse a sales subscriber for purchases by writing `Unit Price` on a purchase price list line, or subscribe only to `Sales Line - Price` for a rule that the request also applies to purchase or project lines. The purchase calculation reads `Direct Unit Cost`, finds zero or the fallback item cost, and the rule does nothing for purchases. A project price list created with only `Validate("Source Type", Job)` keeps the `Price Type` it had before, often `Any`, and is never found.

See sample: [`purchase-and-project-prices-use-their-own-price-type-sources-and-fields.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/purchase-and-project-prices-use-their-own-price-type-sources-and-fields.bad.al).

## References

- [Purchase Line - Price: AddSources, FillBuffer, SetPrice, IsPriceUpdateNeeded](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Pricing/PurchaseLinePrice.Codeunit.al).
- [Purchase Line: UpdateDirectUnitCostByField](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Document/PurchaseLine.Table.al).
- [Job Planning Line - Price: AddSources, SetPrice](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Planning/JobPlanningLinePrice.Codeunit.al).
- [Job Planning Line: FindPriceAndDiscount, ApplyPrice](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Planning/JobPlanningLine.Table.al).
- [Purchase Price Source Type](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Pricing/PurchasePriceSourceType.Enum.al), [Job Price Source Type](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Projects/Project/Pricing/JobPriceSourceType.Enum.al).
- [Price List Header: GetNoSeries, CopyFrom(Price Source)](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Pricing/PriceList/PriceListHeader.Table.al).

## Examples

- [Good: purchase-and-project-prices-use-their-own-price-type-sources-and-fields.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/purchase-and-project-prices-use-their-own-price-type-sources-and-fields.good.al)
- [Bad: purchase-and-project-prices-use-their-own-price-type-sources-and-fields.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/purchase-and-project-prices-use-their-own-price-type-sources-and-fields.bad.al)

## Names

- [enum 7009 "Price Type"](../../../../objects/enum/7009.md) (possibly related: a code span names it)
- [codeunit 7020 "Sales Line - Price"](../../../../objects/codeunit/7020.md) (possibly related: a code span names it)
- [table 1003 "Job Planning Line"](../../../../objects/table/1003.md) (possibly related: a code span names it)
- [codeunit 7021 "Purchase Line - Price"](../../../../objects/codeunit/7021.md) (possibly related: a code span names it)
- [enum 7007 "Purchase Price Source Type"](../../../../objects/enum/7007.md) (possibly related: a code span names it)
- [table 1001 "Job Task"](../../../../objects/table/1001.md) (possibly related: a code span names it)
- [enum 7008 "Job Price Source Type"](../../../../objects/enum/7008.md) (possibly related: a code span names it)
- [codeunit 7024 "Job Planning Line - Price"](../../../../objects/codeunit/7024.md) (possibly related: a code span names it)
- [enum 1004 "Task Billing Method"](../../../../objects/enum/1004.md) (possibly related: a code span names it)
- [table 7001 "Price List Line"](../../../../objects/table/7001.md) (possibly related: a code span names it)
- [table 311 "Sales & Receivables Setup"](../../../../objects/table/311.md) (possibly related: a code span names it)
- [table 312 "Purchases & Payables Setup"](../../../../objects/table/312.md) (possibly related: a code span names it)
- [table 315 "Jobs Setup"](../../../../objects/table/315.md) (possibly related: a code span names it)
- [interface "Line With Price"](../../../../objects/interface/line-with-price.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
