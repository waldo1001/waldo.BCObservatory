---
id: guideline/microsoft/knowledge/subscription-billing/contract-invoice-documents-are-locked-set-values-before-insert
type: guideline
title: "Contract invoices are locked once created: set values before insert"
summary: "Sales documents created by Create Billing Documents have Recurring Billing set on the header. Each line is linked to its contract through Billing Line: Document Type, Document No. and Document Line No. are written with ModifyAll only after the sales line is inserted."
tier: official
language: en
tags:
  - subscription-billing
  - document-change-management
  - recurring-billing
  - sales-header
  - sales-line
  - dimensions
  - onbeforeinsertsaleslinefromcontractline
  - auto-contract-billing
  - job-queue
  - billing-line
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
  input_hash: 7fd2847f391316624258a020cf6d4a688c07e3c5
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-invoice-documents-are-locked-set-values-before-insert.md
    title: "microsoft/BCQuality: Contract invoices are locked once created: set values before insert"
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
    - change/bcquality/294
  related:
    - to: object/codeunit/8060
      title: codeunit 8060 "Create Billing Documents"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/page/8067
      title: page 8067 "Recurring Billing"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8061
      title: table 8061 "Billing Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/8074
      title: codeunit 8074 "Document Change Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/8014
      title: codeunit 8014 "Auto Contract Billing"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8064
      title: table 8064 "Billing Line Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/subscription-billing/contract-invoice-documents-are-locked-set-values-before-insert.md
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
  - ModifyAll
  - OnBeforeModifyEvent
  - OnBeforeValidateEvent
  - OnAfterCreateSalesHeaderFromContract
  - OnAfterCreateSalesHeaderForCustomerNo
  - OnBeforeInsertSalesLineFromContractLine
  - TempBillingLine
  - OnAfterInsertSalesLineFromBillingLine
---

# Contract invoices are locked once created: set values before insert

> Sales documents created by Create Billing Documents have Recurring Billing set on the header. Each line is linked to its contract through Billing Line: Document Type, Document No. and Document Line No. are written with ModifyAll only after the sales line is inserted.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-invoice-documents-are-locked-set-values-before-insert.md) · microsoft layer · subscription-billing · BC all · tier official · derived

## Description

Sales documents created by `Create Billing Documents` have `Recurring Billing` set on the header. Each line is linked to its contract through `Billing Line`: `Document Type`, `Document No.` and `Document Line No.` are written with `ModifyAll` only after the sales line is inserted. The app's `Document Change Management` codeunit then protects these documents.

- Its `Sales Header` `OnBeforeModifyEvent` subscriber raises an error on `Modify(true)` when any of these change: dimensions, sell-to or bill-to customer, contact or address fields, currency, `Prices Including VAT`, `VAT Bus. Posting Group`, invoice discount or `Recurring Billing`.
- Its `Sales Line` `OnBeforeModifyEvent` subscriber does the same for a line that has a billing line. It checks dimensions, type, number, quantity, unit of measure, prices, amounts, discounts and the billing period.
- `OnBeforeValidateEvent` subscribers on the same fields stop a user from changing them on the page.

The app turns these checks off only while it builds the header, around `OnAfterCreateSalesHeaderFromContract` and `OnAfterCreateSalesHeaderForCustomerNo`.

Billing can also run without a user. `Auto Contract Billing` (codeunit 8014) runs from a job queue entry for a billing template. When the documents are not posted directly, `Create Billing Documents` commits after each finished document.

## Best Practice

Decide every locked value before the document exists. Header values go in `OnAfterCreateSalesHeaderFromContract` or `OnAfterCreateSalesHeaderForCustomerNo`, without `Modify`. Line values go in `OnBeforeInsertSalesLineFromContractLine`, read from `TempBillingLine`. Dimensions come from the subscription line's `Dimension Set ID`, which the app combines into the sales line. To change them, set them on the subscription or contract line before billing, as the app's own error message tells the user, or set them on the sales line in that same pre-insert event. Fields that the app does not check, such as your own extension fields, can still be changed later.

Subscribers in this path must not need UI, because billing can run in a job queue; see [job queue handlers must not require UI](../performance/job-queue-handlers-must-not-require-ui.md). An error in a subscriber stops the run, but the documents committed before it stay.

See sample: [`contract-invoice-documents-are-locked-set-values-before-insert.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-invoice-documents-are-locked-set-values-before-insert.good.al).

## Anti Pattern

Adjust the line dimension or unit price on the created invoice afterwards. For example, a subscriber to `OnAfterInsertSalesLineFromBillingLine` that validates a field and calls `Modify(true)`. The billing line is already linked, so `Document Change Management` raises an error and billing fails for the contract. Calling `Modify(false)` to get around the check is no better. It makes the invoice disagree with the contract and the billing lines that are later moved to `Billing Line Archive`.

See sample: [`contract-invoice-documents-are-locked-set-values-before-insert.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-invoice-documents-are-locked-set-values-before-insert.bad.al).

## References

- [Document Change Management, checks on contract-linked documents](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Billing/Codeunits/DocumentChangeManagement.Codeunit.al).
- [Create Billing Documents, line insert, billing line link and commit checkpoint](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Billing/Codeunits/CreateBillingDocuments.Codeunit.al).
- [Auto Contract Billing, job queue entry point](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Billing/Codeunits/AutoContractBilling.Codeunit.al).
- [Posting documents](https://learn.microsoft.com/en-us/dynamics365/business-central/srb/posting-documents).

## Examples

- [Good: contract-invoice-documents-are-locked-set-values-before-insert.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-invoice-documents-are-locked-set-values-before-insert.good.al)
- [Bad: contract-invoice-documents-are-locked-set-values-before-insert.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-invoice-documents-are-locked-set-values-before-insert.bad.al)

## Names

- [Record.ModifyAll(Any, Any \[, Boolean\]) Method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/record/record-modifyall-method) (names ModifyAll)
- [codeunit 8060 "Create Billing Documents"](../../../../objects/codeunit/8060.md) (possibly related: a code span names it)
- [page 8067 "Recurring Billing"](../../../../objects/page/8067.md) (possibly related: a code span names it)
- [table 8061 "Billing Line"](../../../../objects/table/8061.md) (possibly related: a code span names it)
- [codeunit 8074 "Document Change Management"](../../../../objects/codeunit/8074.md) (possibly related: a code span names it)
- [codeunit 8014 "Auto Contract Billing"](../../../../objects/codeunit/8014.md) (possibly related: a code span names it)
- [table 8064 "Billing Line Archive"](../../../../objects/table/8064.md) (possibly related: a code span names it)

## Changed by

- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
