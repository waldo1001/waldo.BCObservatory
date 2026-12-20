---
id: guideline/microsoft/knowledge/privacy/data-classification-required-on-pii-fields
type: guideline
title: Classify sensitive table fields according to the data they hold
summary: DataClassification describes what a field stores. An explicit ToBeClassified is an unresolved placeholder.
tier: official
language: en
tags:
  - data-classification
  - pii
  - gdpr
  - customer-content
  - table-field
  - under-classified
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
  input_hash: da801592c60051716d5d0054386054f8fcb39672
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/privacy/data-classification-required-on-pii-fields.md
    title: "microsoft/BCQuality: Classify sensitive table fields according to the data they hold"
    date: "2026-12-18"
    commit: 1fee36f98688c11fd9067b00fcb597804ae8023e
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/errorinfo/errorinfo-dataclassification-method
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
    - change/bcquality/102
repo_path: microsoft/knowledge/privacy/data-classification-required-on-pii-fields.md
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
examples: 2
identifiers:
  - DataClassification
  - ToBeClassified
  - CustomerContent
  - EndUserIdentifiableInformation
  - EndUserPseudonymousIdentifiers
  - OrganizationIdentifiableInformation
  - AccountData
  - SystemMetadata
---

# Classify sensitive table fields according to the data they hold

> DataClassification describes what a field stores. An explicit ToBeClassified is an unresolved placeholder.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/privacy/data-classification-required-on-pii-fields.md) · microsoft layer · privacy · BC all · tier official · derived

## Description

`DataClassification` describes what a field stores. An explicit `ToBeClassified` is an unresolved placeholder. In BC 29 (runtime 18), the compiler emitted `CustomerContent` in the generated XML when a table and its Normal field both omitted the property, and when a `tableextension` omitted it on an added Normal field. That XML value does not establish AS0016 compliance.

## Best Practice

Do not report a missing field property when a Normal field declared directly on a table inherits a suitable, explicitly declared table classification. In BC 29, AS0016 reported an omitted Normal-field property on a persistent table when the table's classification was absent or `ToBeClassified`. It also reported the omission on a Normal field added by a `tableextension` to a persistent table, regardless of the target table's default. AS0016 did not report those omissions on `TableType = Temporary` tables in the same check; see [table-level classification](table-level-data-classification-cascades.md).

Set `DataClassification` to the value that matches the data the field actually stores. A `Customer."E-Mail"`-style field is `CustomerContent` (data belonging to the tenant's customers); a personal identifier such as an employee number or user ID is `EndUserIdentifiableInformation` or `EndUserPseudonymousIdentifiers` depending on whether it is directly identifying. A field that identifies an organization rather than a person — a company registration or VAT registration number — is `OrganizationIdentifiableInformation`, and a financial account identifier such as a bank account number or IBAN is `AccountData`. Choose the classification at field definition time — fixing it later is a schema change.

See sample: [`data-classification-required-on-pii-fields.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/privacy/data-classification-required-on-pii-fields.good.al).

## Anti Pattern

Classifying a customer's secondary email address as `SystemMetadata` misdescribes customer content. If the field inherits that value from its declaring table, identify the table default and the email stored in the field: the defect is an inappropriate inherited value, not a missing declaration.

See sample: [`data-classification-required-on-pii-fields.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/privacy/data-classification-required-on-pii-fields.bad.al).

## Examples

- [Good: data-classification-required-on-pii-fields.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/privacy/data-classification-required-on-pii-fields.good.al)
- [Bad: data-classification-required-on-pii-fields.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/privacy/data-classification-required-on-pii-fields.bad.al)

## Names

- [ErrorInfo.DataClassification(\[DataClassification\]) Method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/errorinfo/errorinfo-dataclassification-method) (names DataClassification)

## Changed by

- [#321 Clarify DataClassification inheritance and AS0016 in privacy reviews](../../../../changes/bcquality/321.md), 2026-12-18
- [#174 Make BCQuality documentation easier for partners to get started](../../../../changes/bcquality/174.md), 2026-09-09
- [#131 Correct table-level data classification guidance](../../../../changes/bcquality/131.md), 2026-08-18
- [#102 Privacy DataClassification fixes + keep Label-scope findings at minor](../../../../changes/bcquality/102.md), 2026-07-14

---

From microsoft/BCQuality at 1fee36f, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
