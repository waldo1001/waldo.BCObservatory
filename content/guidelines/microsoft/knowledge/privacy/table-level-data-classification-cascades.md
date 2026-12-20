---
id: guideline/microsoft/knowledge/privacy/table-level-data-classification-cascades
type: guideline
title: Table-level DataClassification is inherited by fields
summary: A Normal field declared directly on a table inherits its explicitly declared DataClassification unless the field overrides it. A Normal field added by a tableextension does not inherit the target table's value. FlowFields and FlowFilters are a separate case.
tier: official
language: en
tags:
  - data-classification
  - table-level
  - field-inheritance
  - tableextension
  - appsourcecop
  - as0016
  - false-positive
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-20T00:11:39.830Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: c37b9a8b85562e44397d59ddc5899c882b73c1e7
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/privacy/table-level-data-classification-cascades.md
    title: "microsoft/BCQuality: Table-level DataClassification is inherited by fields"
    date: "2026-12-18"
    commit: 1fee36f98688c11fd9067b00fcb597804ae8023e
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/errorinfo/errorinfo-dataclassification-method
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/analyzers/appsourcecop-as0016
  objects: []
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
  changes:
    - change/bcquality/321
    - change/bcquality/174
    - change/bcquality/131
    - change/bcquality/92
repo_path: microsoft/knowledge/privacy/table-level-data-classification-cascades.md
layer: microsoft
kind: rule
domain: privacy
bc_version:
  - all
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 1
identifiers:
  - DataClassification
  - CustomerContent
  - ToBeClassified
  - AS0016
---

# Table-level DataClassification is inherited by fields

> A Normal field declared directly on a table inherits its explicitly declared DataClassification unless the field overrides it. A Normal field added by a tableextension does not inherit the target table's value. FlowFields and FlowFilters are a separate case.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/privacy/table-level-data-classification-cascades.md) · microsoft layer · privacy · BC all · tier official · derived

## Description

A Normal field declared directly on a table inherits its explicitly declared `DataClassification` unless the field overrides it. A Normal field added by a `tableextension` does not inherit the target table's value. [FlowFields and FlowFilters](flowfield-flowfilter-classification-systemmetadata.md) are a separate case.

## Best Practice

Use a table default that describes the data and override it for fields that store a different kind of data. On a persistent table, classify extension-added Normal fields explicitly; repeating a valid default on fields declared directly on the table is unnecessary.

In BC 29 (runtime 18), the compiler's generated XML and [AppSourceCop AS0016](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/analyzers/appsourcecop-as0016) distinguish these cases:

| Normal field declaration | Classification in generated XML | AS0016 on a persistent table |
|---|---|---|
| Direct field and table both omit the property | `CustomerContent` | Reported |
| Direct field omits the property; table declares a value | Table's declared value | Reported only for `ToBeClassified` |
| Extension-added field omits the property | `CustomerContent`, regardless of target table's value | Reported |
| Direct or extension-added field declares a value | Field's declared value | Reported only for `ToBeClassified` |

For these same declarations on `TableType = Temporary` tables, the XML values were the same but AS0016 was not reported. This concerns the table definition, not a temporary record variable over a persistent table. Neither compiler output nor analyzer silence establishes runtime behavior or whether the classification fits the data.

See sample: [`table-level-data-classification-cascades.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/privacy/table-level-data-classification-cascades.good.al).

## Anti Pattern

Reporting `ToBeClassified` just because the field property is absent, or dismissing an AS0016 finding because the generated XML says `CustomerContent`. A wrong inherited value is a different finding: identify the table default and the field data that does not fit it.

## Examples

- [Good: table-level-data-classification-cascades.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/privacy/table-level-data-classification-cascades.good.al)

## Names

- [ErrorInfo.DataClassification(\[DataClassification\]) Method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/errorinfo/errorinfo-dataclassification-method) (names DataClassification)
- [AppSourceCop Error AS0016](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/analyzers/appsourcecop-as0016) (names AS0016)

## Changed by

- [#321 Clarify DataClassification inheritance and AS0016 in privacy reviews](../../../../changes/bcquality/321.md), 2026-12-18
- [#174 Make BCQuality documentation easier for partners to get started](../../../../changes/bcquality/174.md), 2026-09-09
- [#131 Correct table-level data classification guidance](../../../../changes/bcquality/131.md), 2026-08-18
- [#92 Correct security and privacy knowledge guidance](../../../../changes/bcquality/92.md), 2026-07-14

---

From microsoft/BCQuality at 1fee36f, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
