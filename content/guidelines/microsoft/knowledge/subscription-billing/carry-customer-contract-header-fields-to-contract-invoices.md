---
id: guideline/microsoft/knowledge/subscription-billing/carry-customer-contract-header-fields-to-contract-invoices
type: guideline
title: Carry customer contract header fields to contract invoices
summary: Create Billing Documents (codeunit 8060) in the Subscription Billing app creates the sales header in one of two ways. The way depends on the Documents per grouping chosen when documents are created.
tier: official
language: en
tags:
  - subscription-billing
  - customer-subscription-contract
  - sales-header
  - transferfields
  - onaftercreatesalesheaderfromcontract
  - onaftercreatesalesheaderforcustomerno
  - collective-invoice
  - create-billing-documents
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
  input_hash: ef357dc494a39dc5883737d4ddc8ff328ce23a4f
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-customer-contract-header-fields-to-contract-invoices.md
    title: "microsoft/BCQuality: Carry customer contract header fields to contract invoices"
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
    - change/bcquality/294
  related:
    - to: object/codeunit/8060
      title: codeunit 8060 "Create Billing Documents"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/profile/subscription-billing
      title: profile "Subscription Billing"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8052
      title: table 8052 "Customer Subscription Contract"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/subscription-billing/carry-customer-contract-header-fields-to-contract-invoices.md
layer: microsoft
kind: rule
domain: subscription-billing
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
  - CreateSalesHeaderFromContract
  - CreateSalesHeaderForCustomerNo
  - ContractNo
  - OnAfterCreateSalesHeaderForCustomerNo
  - OnAfterIsNewSalesHeaderNeeded
  - OnAfterCreateSalesHeaderFromContract
  - TransferFields
---

# Carry customer contract header fields to contract invoices

> Create Billing Documents (codeunit 8060) in the Subscription Billing app creates the sales header in one of two ways. The way depends on the Documents per grouping chosen when documents are created.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-customer-contract-header-fields-to-contract-invoices.md) · microsoft layer · subscription-billing · BC all · tier official · derived

## Description

`Create Billing Documents` (codeunit 8060) in the `Subscription Billing` app creates the sales header in one of two ways. The way depends on the `Documents per` grouping chosen when documents are created.

- Per contract: `CreateSalesHeaderFromContract` inserts the header, validates the customers, and then runs `SalesHeader.TransferFields(CustomerContract, false)`. Every field of `Customer Subscription Contract` is copied to the `Sales Header` field with the same number and a compatible type, extension fields included. Then it raises `OnAfterCreateSalesHeaderFromContract(CustomerContract, var SalesHeader)` and calls `SalesHeader.Modify(false)`.
- Per sell-to or bill-to customer (a collective invoice): `CreateSalesHeaderForCustomerNo` does not copy from any contract. It only copies `External Document No.`. Then it raises `OnAfterCreateSalesHeaderForCustomerNo(var SalesHeader, ContractNo)` and calls `Modify(false)`. `ContractNo` is the contract of the first billing line that opened the header. Lines from other contracts can follow on the same invoice.

So a contract header field with a matching number appears on per-contract invoices and is silently missing from collective invoices.

## Best Practice

Give the field the same number and type on `Customer Subscription Contract` and `Sales Header`, and mirror it on the posted header tables; see mirror sales fields on every TransferFields target. That covers per-contract invoices without a subscriber. For collective invoices, the design must choose a rule. One option is to take the value from the contract passed to `OnAfterCreateSalesHeaderForCustomerNo`. Another is to keep contracts with different values apart with `OnAfterIsNewSalesHeaderNeeded`. A third is to leave the header blank and carry the value per line; see [carry contract line fields to billing lines and contract invoices](carry-contract-line-fields-to-billing-lines-and-contract-invoices.md). Assign values in these events without calling `Modify`, because the app modifies the header right after the event.

Because the copy is by field number, check that no other contract field number collides with an unrelated `Sales Header` extension field of a compatible type.

See sample: [`carry-customer-contract-header-fields-to-contract-invoices.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-customer-contract-header-fields-to-contract-invoices.good.al).

## Anti Pattern

Give the contract and sales header fields different numbers and copy the value in `OnAfterCreateSalesHeaderFromContract` only. Or rely on matching numbers alone. Either design forgets the collective-invoice path, where no `TransferFields` runs and the per-contract event is not raised. The field then depends on the grouping the user picks when they create documents.

See sample: [`carry-customer-contract-header-fields-to-contract-invoices.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-customer-contract-header-fields-to-contract-invoices.bad.al).

## References

- [Create Billing Documents, CreateSalesHeaderFromContract and CreateSalesHeaderForCustomerNo](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Billing/Codeunits/CreateBillingDocuments.Codeunit.al).
- [Customer Subscription Contract table](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Customer%20Contracts/Tables/CustomerSubscriptionContract.Table.al).
- [Recurring billing, create posting documents](https://learn.microsoft.com/en-us/dynamics365/business-central/srb/recurring-billing).
- [Posting documents](https://learn.microsoft.com/en-us/dynamics365/business-central/srb/posting-documents).

## Examples

- [Good: carry-customer-contract-header-fields-to-contract-invoices.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-customer-contract-header-fields-to-contract-invoices.good.al)
- [Bad: carry-customer-contract-header-fields-to-contract-invoices.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-customer-contract-header-fields-to-contract-invoices.bad.al)

## Names

- [codeunit 8060 "Create Billing Documents"](../../../../objects/codeunit/8060.md) (possibly related: a code span names it)
- [profile "Subscription Billing"](../../../../objects/profile/subscription-billing.md) (possibly related: a code span names it)
- [table 8052 "Customer Subscription Contract"](../../../../objects/table/8052.md) (possibly related: a code span names it)

## Changed by

- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
