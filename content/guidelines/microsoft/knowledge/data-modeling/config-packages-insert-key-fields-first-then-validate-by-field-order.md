---
id: guideline/microsoft/knowledge/data-modeling/config-packages-insert-key-fields-first-then-validate-by-field-order
type: guideline
title: Configuration packages insert key fields first, then validate the rest in field order
summary: "Configuration packages (RapidStart) are the standard way customers load setup and master data, including the tables of an extension. Codeunit 8611 Config. Package Management applies a package in two passes over all its tables:"
tier: official
language: en
tags:
  - configuration-package
  - rapidstart
  - config-package-table
  - config-package-field
  - processing-order
  - delayed-insert
  - onbeforevalidateexception
  - oninsert
  - validate-order
  - data-migration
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
  input_hash: f58eca44acda939d305ae17d5068207704b603d6
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/config-packages-insert-key-fields-first-then-validate-by-field-order.md
    title: "microsoft/BCQuality: Configuration packages insert key fields first, then validate the rest in field order"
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
    - change/bcquality/298
  related:
    - to: object/codeunit/8611
      title: codeunit 8611 "Config. Package Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/8622
      title: codeunit 8622 "Config. Insert With Validation"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8616
      title: table 8616 "Config. Package Field"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/data-modeling/config-packages-insert-key-fields-first-then-validate-by-field-order.md
layer: microsoft
kind: rule
domain: data-modeling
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
  - PrimaryKey
  - OnInsert
  - NonKeyFields
  - OnValidate
  - InsertRecord
  - TestField
  - OnBeforeValidateException
---

# Configuration packages insert key fields first, then validate the rest in field order

> Configuration packages (RapidStart) are the standard way customers load setup and master data, including the tables of an extension. Codeunit 8611 Config. Package Management applies a package in two passes over all its tables:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/config-packages-insert-key-fields-first-then-validate-by-field-order.md) · microsoft layer · data-modeling · BC all · tier official · derived

## Description

Configuration packages (RapidStart) are the standard way customers load setup and master data, including the tables of an extension. Codeunit 8611 `Config. Package Management` applies a package in two passes over all its tables:

- Pass one (`PrimaryKey`) sets only the primary key fields and inserts the record through codeunit 8622 `Config. Insert With Validation`, which calls `Insert(true)`. `OnInsert` runs while every non-key field is still blank.
- Pass two (`NonKeyFields`) evaluates the other fields and calls `Modify(true)`. A field is validated only when its `Config. Package Field` has `Validate Field` set.

Fields are processed in the `Processing Order` of `Config. Package Field`. When the table is added to a package, key fields get the first numbers and the other fields follow in field number order. So the `OnValidate` of a field with a higher number runs after, and can overwrite, a field with a lower number.

If the key-only `Insert(true)` fails, `InsertRecord` clears that error and signals delayed insertion for the record. The package then processes the non-key fields and retries `Insert(true)`. A non-key `TestField` can therefore succeed on the retry when the package supplies the value; this does not require the user to enable `Delayed Insert`.

The `Delayed Insert` setting takes the delayed path from the start. `Skip Table Triggers` suppresses the triggers on the ordinary insert and modify paths, not on the delayed insert path, which still calls `Insert(true)`.

## Best Practice

Design a table that customers will load by package so the default behaviour is right:

- Keep `OnInsert` to work that needs only the key, such as number series and defaults. Derive values from other fields in those fields' `OnValidate`, not in `OnInsert`.
- Give a field that defaults others, such as a customer number that fills address fields, a lower field number than the fields it fills. A value from the file for a dependent field is then applied after the default.
- When a field's `OnValidate` cannot run during an import, for example because it opens a page or needs a field validated later, subscribe to `OnBeforeValidateException` and return `true` for it. Base App does the same for `Contact` on `Customer` and `Vendor`. The field is then imported without validation by default.
- Test the table by applying a package, not only through the page.

See sample: [`config-packages-insert-key-fields-first-then-validate-by-field-order.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/config-packages-insert-key-fields-first-then-validate-by-field-order.good.al).

## Anti Pattern

Derive a value in `OnInsert` from a non-key field when the insert can otherwise succeed. A page with `DelayedInsert = true` may supply the field before insertion, but a successful key-only package insert does not trigger a retry. The derived value stays blank or stale unless later field validation recomputes it. A separate mistake is to overwrite an imported lower-numbered field in the `OnValidate` of a higher-numbered field. Do not treat a non-key `TestField` by itself as a permanent package failure when the retry can supply the value.

See sample: [`config-packages-insert-key-fields-first-then-validate-by-field-order.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/config-packages-insert-key-fields-first-then-validate-by-field-order.bad.al).

Related: [initialize document defaults in InitRecord](initialize-document-defaults-in-initrecord.md), [master data must be inserted with trigger](master-data-must-be-inserted-with-trigger.md).

## References

- [Config. Package Management: two apply passes, InsertPackageRecord, ModifyRecordDataFields, ValidateException](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/System/RapidStart/ConfigPackageManagement.Codeunit.al).
- [Config. Package Table: InitPackageFields and Processing Order, Delayed Insert, Skip Table Triggers](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/System/RapidStart/ConfigPackageTable.Table.al).
- [Config. Insert With Validation](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/System/RapidStart/ConfigInsertWithValidation.Codeunit.al).

## Examples

- [Good: config-packages-insert-key-fields-first-then-validate-by-field-order.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/config-packages-insert-key-fields-first-then-validate-by-field-order.good.al)
- [Bad: config-packages-insert-key-fields-first-then-validate-by-field-order.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/config-packages-insert-key-fields-first-then-validate-by-field-order.bad.al)

## Names

- [codeunit 8611 "Config. Package Management"](../../../../objects/codeunit/8611.md) (possibly related: a code span names it)
- [codeunit 8622 "Config. Insert With Validation"](../../../../objects/codeunit/8622.md) (possibly related: a code span names it)
- [table 8616 "Config. Package Field"](../../../../objects/table/8616.md) (possibly related: a code span names it)

## Changed by

- [#298 Add AL guidance for data imports and document integrations](../../../../changes/bcquality/298.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
