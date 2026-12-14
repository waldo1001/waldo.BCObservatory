---
id: guideline/microsoft/knowledge/subscription-billing/carry-usage-data-values-to-contract-invoices-through-usage-data-billing
type: guideline
title: Carry usage data values to contract invoices through Usage Data Billing
summary: This example targets BC29 and later. Verify that the target Subscription Billing symbols expose OnBeforInsertUsageDataBilling before using the subscriber; it is absent in BC27.0 and BC28.0.
tier: official
language: en
tags:
  - subscription-billing
  - usage-based-billing
  - usage-data-import
  - usage-data-generic-import
  - usage-data-billing
  - onbeforinsertusagedatabilling
  - data-exchange-definition
  - onbeforeinsertsaleslinefromcontractline
  - usage-data-processing
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-14T00:16:23.065Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 8ebe4148589da42223d0470b5a4920bb1dddba5f
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-usage-data-values-to-contract-invoices-through-usage-data-billing.md
    title: "microsoft/BCQuality: Carry usage data values to contract invoices through Usage Data Billing"
    date: "2026-12-10"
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
    - change/bcquality/314
    - change/bcquality/294
  related:
    - to: object/profile/subscription-billing
      title: profile "Subscription Billing"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8013
      title: table 8013 "Usage Data Import"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/enum/8015
      title: enum 8015 "Usage Data Supplier Type"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/interface/usage-data-processing
      title: interface "Usage Data Processing"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/8033
      title: codeunit 8033 "Generic Connector Processing"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8011
      title: table 8011 "Usage Data Blob"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8018
      title: table 8018 "Usage Data Generic Import"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8059
      title: table 8059 "Subscription Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/8023
      title: codeunit 8023 "Create Usage Data Billing"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8006
      title: table 8006 "Usage Data Billing"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/8060
      title: codeunit 8060 "Create Billing Documents"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1225
      title: table 1225 "Data Exch. Field Mapping"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/subscription-billing/carry-usage-data-values-to-contract-invoices-through-usage-data-billing.md
layer: microsoft
kind: rule
domain: subscription-billing
bc_version:
  - 29..
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - OnBeforInsertUsageDataBilling
  - OnBeforeProcessUsageDataImport
  - OnAfterProcessUsageDataImport
  - InitFrom
  - TransferFields
  - OnBefor
  - OnBeforeInsertSalesLineFromContractLine
  - SaveDocumentValues
  - UsageDataGenericImportGlobal
  - TempBillingLine
  - OnBeforeInsertPurchaseLineFromContractLine
  - OnAfterCreateUsageDataBillingFromTempSubscriptionLine
---

# Carry usage data values to contract invoices through Usage Data Billing

> This example targets BC29 and later. Verify that the target Subscription Billing symbols expose OnBeforInsertUsageDataBilling before using the subscriber; it is absent in BC27.0 and BC28.0.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-usage-data-values-to-contract-invoices-through-usage-data-billing.md) · microsoft layer · subscription-billing · BC 29.. · tier official · derived

## Description

This example targets BC29 and later. Verify that the target Subscription Billing symbols expose `OnBeforInsertUsageDataBilling` before using the subscriber; it is absent in BC27.0 and BC28.0.

Usage-based billing in the `Subscription Billing` app runs in four steps on a `Usage Data Import` (table 8013). Each step is started by `Usage Data Import.ProcessUsageDataImport`, which commits before the step and raises `OnBeforeProcessUsageDataImport` and `OnAfterProcessUsageDataImport`. The supplier's `Type` (enum `Usage Data Supplier Type`, extensible, implements the interface `Usage Data Processing`) picks the code. The standard value is `Generic`, implemented by `Generic Connector Processing` (codeunit 8033).

1. Create Imported Lines: the file in `Usage Data Blob` is read with the supplier's `Data Exchange Definition`. Its column mapping writes `Usage Data Generic Import` (table 8018) rows. That table has spare fields `Text1` to `Text3` and `Decimal1` to `Decimal3` for extra columns.
2. Process Imported Lines: links each row to a subscription and its usage-based `Subscription Line`.
3. Create Usage Data Billing: `Create Usage Data Billing` (codeunit 8023) creates one `Usage Data Billing` (table 8006) per imported row and per usage-based subscription line of that subscription. That includes customer and vendor lines. Fields are set one by one with `InitFrom` and assignments, not with `TransferFields`. Just before `Insert(true)` it raises `OnBeforInsertUsageDataBilling(var UsageDataBilling, UsageDataGenericImportGlobal)`. The name is spelled `OnBefor`.
4. Process Usage Data Billing: updates prices and quantities on the subscription lines.

When contract invoices are created, `Create Billing Documents` sets the sales line price and quantity from the open usage data billing rows of the contract line. Then it raises `OnBeforeInsertSalesLineFromContractLine` and inserts the line. Only after the insert does it link those rows to the document with `SaveDocumentValues`, which sets `Document Type`, `Document No.`, `Document Line No.` and `Billing Line Entry No.`.

## Best Practice

Carry an extra usage value in three hops:

- Import: map the column to a spare field such as `Text1` in the `Data Exch. Field Mapping` of the supplier's definition. A field you add to `Usage Data Generic Import` can be mapped the same way.
- Usage Data Billing: add the field and copy it in `OnBeforInsertUsageDataBilling` from `UsageDataGenericImportGlobal`. No `Modify` is needed. If the value is only for the customer side, check `UsageDataBilling.Partner`.
- Invoice line: in `OnBeforeInsertSalesLineFromContractLine`, read `Usage Data Billing` with the filters the app uses. These are `Partner` Customer, the contract number and line number from `TempBillingLine`, `Document Type` None and an empty `Document No.`. Copy the value to the sales line. Vendor invoices use `OnBeforeInsertPurchaseLineFromContractLine`.

One invoice line can cover many usage data billing rows, from several imported lines or periods. The design must say which value wins, or how values are combined. This rule ends at the sales line insert. Mirroring the sales line field on the posted tables is a separate rule; see [carry contract line fields to billing lines and contract invoices](carry-contract-line-fields-to-billing-lines-and-contract-invoices.md). Do not report missing posted-table fields under this article; a change that stops at the sales line complies with it. To support a new supplier format rather than a new column, add a value to `Usage Data Supplier Type` with its own `Usage Data Processing` implementation.

See sample: [`carry-usage-data-values-to-contract-invoices-through-usage-data-billing.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-usage-data-values-to-contract-invoices-through-usage-data-billing.good.al).

## Anti Pattern

Give the field the same number on `Usage Data Generic Import` and `Usage Data Billing` and expect it to be copied. Nothing copies by field number in this path. Or assign the value in `OnAfterCreateUsageDataBillingFromTempSubscriptionLine`, where the row is already inserted, without `Modify`. Reading the usage rows by the sales line's `Document No.` in the pre-insert event finds nothing, because the link is written after the insert. Changing the invoice line afterwards runs into the locks described in [contract invoices are locked once created](contract-invoice-documents-are-locked-set-values-before-insert.md).

See sample: [`carry-usage-data-values-to-contract-invoices-through-usage-data-billing.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-usage-data-values-to-contract-invoices-through-usage-data-billing.bad.al).

## References

- [Create Usage Data Billing, OnBeforInsertUsageDataBilling](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Usage%20Based%20Billing/Codeunits/CreateUsageDataBilling.Codeunit.al).
- [Generic Connector Processing, data exchange import](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Usage%20Based%20Billing/Codeunits/GenericConnectorProcessing.Codeunit.al).
- [Usage Data Generic Import table, spare fields](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Usage%20Based%20Billing/Tables/UsageDataGenericImport.Table.al).
- [Usage Data Import table, processing steps](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Usage%20Based%20Billing/Tables/UsageDataImport.Table.al).
- [Create Billing Documents, usage price and SaveDocumentValues](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Billing/Codeunits/CreateBillingDocuments.Codeunit.al).

## Examples

- [Good: carry-usage-data-values-to-contract-invoices-through-usage-data-billing.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-usage-data-values-to-contract-invoices-through-usage-data-billing.good.al)
- [Bad: carry-usage-data-values-to-contract-invoices-through-usage-data-billing.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-usage-data-values-to-contract-invoices-through-usage-data-billing.bad.al)

## Names

- [profile "Subscription Billing"](../../../../objects/profile/subscription-billing.md) (possibly related: a code span names it)
- [table 8013 "Usage Data Import"](../../../../objects/table/8013.md) (possibly related: a code span names it)
- [enum 8015 "Usage Data Supplier Type"](../../../../objects/enum/8015.md) (possibly related: a code span names it)
- [interface "Usage Data Processing"](../../../../objects/interface/usage-data-processing.md) (possibly related: a code span names it)
- [codeunit 8033 "Generic Connector Processing"](../../../../objects/codeunit/8033.md) (possibly related: a code span names it)
- [table 8011 "Usage Data Blob"](../../../../objects/table/8011.md) (possibly related: a code span names it)
- [table 8018 "Usage Data Generic Import"](../../../../objects/table/8018.md) (possibly related: a code span names it)
- [table 8059 "Subscription Line"](../../../../objects/table/8059.md) (possibly related: a code span names it)
- [codeunit 8023 "Create Usage Data Billing"](../../../../objects/codeunit/8023.md) (possibly related: a code span names it)
- [table 8006 "Usage Data Billing"](../../../../objects/table/8006.md) (possibly related: a code span names it)
- [codeunit 8060 "Create Billing Documents"](../../../../objects/codeunit/8060.md) (possibly related: a code span names it)
- [table 1225 "Data Exch. Field Mapping"](../../../../objects/table/1225.md) (possibly related: a code span names it)

## Changed by

- [#314 Measure and improve how agents discover knowledge (ADO 663696)](../../../../changes/bcquality/314.md), 2026-12-10
- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
