---
id: guideline/microsoft/knowledge/pricing/custom-price-list-line-attribute-needs-buffer-filter-and-duplicate-check
type: guideline
title: A custom price list line attribute needs a buffer field, a filter and a duplicate check
summary: Price list lines can be made to depend on an extra attribute of the document line, such as a sales channel. The standard line already depends on currency, unit of measure, variant and dates. The calculation never reads the document line directly.
tier: official
language: en
tags:
  - price-list-line
  - price-calculation-buffer
  - onafterfillbuffer
  - onaftersetfilters
  - onaftersetassetfilters
  - duplicate-price-lines
  - onafterisimprovedline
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
  input_hash: 2f11144c4ca02291198bf9b236eab366298ca594
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/custom-price-list-line-attribute-needs-buffer-filter-and-duplicate-check.md
    title: "microsoft/BCQuality: A custom price list line attribute needs a buffer field, a filter and a duplicate check"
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
    - to: object/codeunit/7020
      title: codeunit 7020 "Sales Line - Price"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7007
      title: table 7007 "Price Calculation Buffer"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/7008
      title: codeunit 7008 "Price Calculation Buffer Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/7001
      title: table 7001 "Price List Line"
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
    - to: object/codeunit/7002
      title: codeunit 7002 "Price Calculation - V16"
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
    - to: object/page/7003
      title: page 7003 "Duplicate Price Lines"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/pricing/custom-price-list-line-attribute-needs-buffer-filter-and-duplicate-check.md
layer: microsoft
kind: rule
domain: pricing
bc_version:
  - 24..
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - CopyToBuffer
  - SetFiltersOnPriceListLine
  - RestoreFilters
  - OnAfterFillBuffer
  - IsImprovedLine
  - IsDegradedLine
  - SetHeadersFilters
  - SetAssetFilters
  - OnAfterSetFilters
  - OnAfterIsImprovedLine
  - OnAfterIsDegradedLine
  - OnAfterSetAssetFilters
---

# A custom price list line attribute needs a buffer field, a filter and a duplicate check

> Price list lines can be made to depend on an extra attribute of the document line, such as a sales channel. The standard line already depends on currency, unit of measure, variant and dates. The calculation never reads the document line directly.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/custom-price-list-line-attribute-needs-buffer-filter-and-duplicate-check.md) · microsoft layer · pricing · BC 24.. · tier official · derived

## Description

Price list lines can be made to depend on an extra attribute of the document line, such as a sales channel. The standard line already depends on currency, unit of measure, variant and dates. The calculation never reads the document line directly. `Sales Line - Price`.`CopyToBuffer` fills the `Price Calculation Buffer` (a table with `TableType = Temporary`). `Price Calculation Buffer Mgt.`.`SetFiltersOnPriceListLine` then sets the filters on `Price List Line` and saves them. `RestoreFilters` puts them back before each source is searched, so filters added in its event apply to every source and level.

Three standard places ignore a new attribute:
- The buffer. `OnAfterFillBuffer` on `Sales Line - Price` passes `var PriceCalculationBuffer` with the header and line. `Purchase Line - Price` and `Job Planning Line - Price` publish their own `OnAfterFillBuffer`.
- The best-line choice. Among lines on the same level, `Price Calculation - V16` keeps the lowest amount. Only for `Currency Code` and `Variant Code` does it prefer a specific line over a blank one, through `IsImprovedLine` and `IsDegradedLine`. A cheaper generic line beats a specific one unless an extension says otherwise.
- Duplicate detection. When a price list is activated, `Price List Management` finds duplicates with `SetHeadersFilters` and `SetAssetFilters`. Lines that differ only in the new attribute are reported as duplicates, and the user is asked to remove one.

## Best Practice

Plan the attribute end to end:
1. Add the field to `Price List Line`, `Price Worksheet Line` (same number), `Price Calculation Buffer` and the document line.
2. Fill the buffer field in `OnAfterFillBuffer` of each line type in scope.
3. In `OnAfterSetFilters` of `Price Calculation Buffer Mgt.`, filter with `SetFilter(Field, '%1|%2', Value, '')`, so lines without the attribute stay generic. This is the same shape the buffer uses for currency and unit of measure.
4. If a specific line must win over a cheaper generic one, set `Result` in `OnAfterIsImprovedLine` and `OnAfterIsDegradedLine` of `Price Calculation - V16`.
5. Add the attribute to the duplicate filters in `OnAfterSetAssetFilters` of `Price List Management`. This event is available from BC24.
6. Recalculate when the attribute changes on the document line; see [a new price source needs a recalculation trigger](../data-modeling/new-price-source-must-add-candidate-and-trigger-recalculation.md).

See sample: [`custom-price-list-line-attribute-needs-buffer-filter-and-duplicate-check.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/custom-price-list-line-attribute-needs-buffer-filter-and-duplicate-check.good.al).

## Anti Pattern

Filter with `SetRange(Field, Value)`. Every price list line without the attribute disappears from the calculation, and documents without a channel find no prices at all. Another trap is to filter correctly but skip the duplicate filters. Activating a price list with the same item at two channels then opens the `Duplicate Price Lines` page and asks the user to remove one of two valid lines. A third is to model the attribute as a new price source. A source changes priority levels and needs the enum work in [extend Price Source Type](../data-modeling/extend-price-source-type-must-sync-document-subset-enum.md), while an attribute only narrows the lines.

See sample: [`custom-price-list-line-attribute-needs-buffer-filter-and-duplicate-check.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/custom-price-list-line-attribute-needs-buffer-filter-and-duplicate-check.bad.al).

## References

- [Price Calculation Buffer (TableType = Temporary)](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Pricing/Calculation/PriceCalculationBuffer.Table.al).
- [Price Calculation Buffer Mgt.: SetFiltersOnPriceListLine, RestoreFilters, OnAfterSetFilters](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Pricing/Calculation/PriceCalculationBufferMgt.Codeunit.al).
- [Sales Line - Price: CopyToBuffer, FillBuffer, OnAfterFillBuffer](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Pricing/SalesLinePrice.Codeunit.al).
- [Price Calculation - V16: IsImprovedLine, IsDegradedLine and their events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Pricing/Calculation/PriceCalculationV16.Codeunit.al).
- [Price List Management: SetAssetFilters, ResolveDuplicatePrices](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Pricing/PriceList/PriceListManagement.Codeunit.al).

## Examples

- [Good: custom-price-list-line-attribute-needs-buffer-filter-and-duplicate-check.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/custom-price-list-line-attribute-needs-buffer-filter-and-duplicate-check.good.al)
- [Bad: custom-price-list-line-attribute-needs-buffer-filter-and-duplicate-check.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/pricing/custom-price-list-line-attribute-needs-buffer-filter-and-duplicate-check.bad.al)

## Names

- [codeunit 7020 "Sales Line - Price"](../../../../objects/codeunit/7020.md) (possibly related: a code span names it)
- [table 7007 "Price Calculation Buffer"](../../../../objects/table/7007.md) (possibly related: a code span names it)
- [codeunit 7008 "Price Calculation Buffer Mgt."](../../../../objects/codeunit/7008.md) (possibly related: a code span names it)
- [table 7001 "Price List Line"](../../../../objects/table/7001.md) (possibly related: a code span names it)
- [codeunit 7021 "Purchase Line - Price"](../../../../objects/codeunit/7021.md) (possibly related: a code span names it)
- [codeunit 7024 "Job Planning Line - Price"](../../../../objects/codeunit/7024.md) (possibly related: a code span names it)
- [codeunit 7002 "Price Calculation - V16"](../../../../objects/codeunit/7002.md) (possibly related: a code span names it)
- [codeunit 7017 "Price List Management"](../../../../objects/codeunit/7017.md) (possibly related: a code span names it)
- [table 7022 "Price Worksheet Line"](../../../../objects/table/7022.md) (possibly related: a code span names it)
- [page 7003 "Duplicate Price Lines"](../../../../objects/page/7003.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
