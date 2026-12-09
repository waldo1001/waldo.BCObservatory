---
id: guideline/microsoft/knowledge/subscription-billing/carry-contract-line-fields-to-billing-lines-and-contract-invoices
type: guideline
title: Carry contract line fields to billing lines and contract invoices
summary: Subscription Billing is the Subscription Billing app, publisher Microsoft, id 3099ffc7-4cf7-4df6-9b96-7e4bc2bb587c. A design that extends it needs that dependency. The app bills Subscription Line records. Each one is linked to a Cust. Sub. Contract Line through Subscription Contract No.
tier: official
language: en
tags:
  - subscription-billing
  - billing-line
  - cust-sub-contract-line
  - subscription-line
  - onafterupdatebillinglinefromsubscriptionline
  - onbeforeinserttempbillingline
  - onbeforeinsertsaleslinefromcontractline
  - create-billing-documents
  - billing-line-archive
  - recurring-billing
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-09T00:18:08.544Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 3c26181c0d0f5111d008dddd20b171e326cef3a9
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-contract-line-fields-to-billing-lines-and-contract-invoices.md
    title: "microsoft/BCQuality: Carry contract line fields to billing lines and contract invoices"
    date: "2026-12-08"
    commit: 42c14dbbc3d09fed5bd174e79d92660ba738cb97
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
  changes: []
  related:
    - to: object/profile/subscription-billing
      title: profile "Subscription Billing"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8059
      title: table 8059 "Subscription Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8062
      title: table 8062 "Cust. Sub. Contract Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/8062
      title: codeunit 8062 "Billing Proposal"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8061
      title: table 8061 "Billing Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/8060
      title: codeunit 8060 "Create Billing Documents"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8064
      title: table 8064 "Billing Line Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/subscription-billing/carry-contract-line-fields-to-billing-lines-and-contract-invoices.md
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
  - UpdateBillingLineFromServiceCommitment
  - TransferFields
  - OnAfterUpdateBillingLineFromSubscriptionLine
  - OnBeforeInsertTempBillingLine
  - OnBeforeInsertSalesLineFromContractLine
  - OnBeforeInsertPurchaseLineFromContractLine
---

# Carry contract line fields to billing lines and contract invoices

> Subscription Billing is the Subscription Billing app, publisher Microsoft, id 3099ffc7-4cf7-4df6-9b96-7e4bc2bb587c. A design that extends it needs that dependency. The app bills Subscription Line records. Each one is linked to a Cust. Sub. Contract Line through Subscription Contract No.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-contract-line-fields-to-billing-lines-and-contract-invoices.md) · microsoft layer · subscription-billing · BC all · tier official · derived

## Description

Subscription Billing is the `Subscription Billing` app, publisher `Microsoft`, id `3099ffc7-4cf7-4df6-9b96-7e4bc2bb587c`. A design that extends it needs that dependency. The app bills `Subscription Line` records. Each one is linked to a `Cust. Sub. Contract Line` through `Subscription Contract No.` and `Subscription Contract Line No.`. At each stage a value has to be copied by code:

1. `Billing Proposal` (codeunit 8062) creates `Billing Line` records field by field in `UpdateBillingLineFromServiceCommitment`, then raises `OnAfterUpdateBillingLineFromSubscriptionLine(var BillingLine, SubscriptionLine)`.
2. `Create Billing Documents` (codeunit 8060) does not read billing lines directly. It first groups them into a temporary `Billing Line` per subscription line and rebilling flag. It copies named fields only, and raises `OnBeforeInsertTempBillingLine(var TempBillingLine, var BillingLine)` before the insert.
3. Each `Sales Line` is built from that temporary line and inserted with `Insert(false)`. Just before the insert, `OnBeforeInsertSalesLineFromContractLine(var SalesLine, var TempBillingLine)` is raised.

After that, the standard rules apply. Posting copies the sales line to `Sales Invoice Line` with `TransferFields`. When the invoice is posted, the app moves the billing lines to `Billing Line Archive` with `TransferFields`.

## Best Practice

Add the field to `Cust. Sub. Contract Line`, `Billing Line`, `Sales Line` and `Sales Invoice Line`. Also add it to `Billing Line Archive` if users need it on archived billing lines. Use the same number and type on `Billing Line` and `Billing Line Archive`, and on the sales and posted line tables. Then subscribe to three events:

- `OnAfterUpdateBillingLineFromSubscriptionLine`: get the contract line through the subscription line's contract number and line number, and copy the value to the billing line.
- `OnBeforeInsertTempBillingLine`: copy the value from the billing line to the temporary line.
- `OnBeforeInsertSalesLineFromContractLine`: copy it from the temporary line to the sales line.

No `Modify` is needed, because each event runs before its insert. Credit memos follow the same path. Vendor contracts follow it with `OnBeforeInsertPurchaseLineFromContractLine`. Mirror the field on the posted tables as mirror sales fields on every TransferFields target describes. Header values follow their own path: see [carry customer contract header fields to contract invoices](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-customer-contract-header-fields-to-contract-invoices.md).

The temporary line groups billing lines by subscription line and rebilling flag. `OnBeforeInsertTempBillingLine` runs only when a group is created, so the first grouped row supplies the custom value. If later rows can differ, define how to handle those differences instead of relying on the first row implicitly.

See sample: [`carry-contract-line-fields-to-billing-lines-and-contract-invoices.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-contract-line-fields-to-billing-lines-and-contract-invoices.good.al).

## Anti Pattern

Copy the value from the billing line to the sales line in `OnBeforeInsertSalesLineFromContractLine` without also filling the temporary line. Or look up `Billing Line` by the sales line's document number inside that event. The temporary line does not carry custom fields, and the billing line gets its `Document No.` only after the sales line is inserted. Either way the invoice line stays blank. Patching the sales line later with `Modify(true)` adds a write per line. It also runs into the app's change checks on contract invoices; see [contract invoice lines are locked once created](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-invoice-documents-are-locked-set-values-before-insert.md).

See sample: [`carry-contract-line-fields-to-billing-lines-and-contract-invoices.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-contract-line-fields-to-billing-lines-and-contract-invoices.bad.al).

## References

- [Subscription Billing app.json](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/app.json).
- [Billing Proposal, billing lines built from subscription lines](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Billing/Codeunits/BillingProposal.Codeunit.al).
- [Create Billing Documents, temporary billing lines and sales lines](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Billing/Codeunits/CreateBillingDocuments.Codeunit.al).
- [Sales Documents, billing line archive by TransferFields](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Billing/Codeunits/SalesDocuments.Codeunit.al).
- [Recurring billing](https://learn.microsoft.com/en-us/dynamics365/business-central/srb/recurring-billing).

## Examples

- [Good: carry-contract-line-fields-to-billing-lines-and-contract-invoices.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-contract-line-fields-to-billing-lines-and-contract-invoices.good.al)
- [Bad: carry-contract-line-fields-to-billing-lines-and-contract-invoices.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/carry-contract-line-fields-to-billing-lines-and-contract-invoices.bad.al)

## Names

- [profile "Subscription Billing"](../../../../objects/profile/subscription-billing.md) (possibly related: a code span names it)
- [table 8059 "Subscription Line"](../../../../objects/table/8059.md) (possibly related: a code span names it)
- [table 8062 "Cust. Sub. Contract Line"](../../../../objects/table/8062.md) (possibly related: a code span names it)
- [codeunit 8062 "Billing Proposal"](../../../../objects/codeunit/8062.md) (possibly related: a code span names it)
- [table 8061 "Billing Line"](../../../../objects/table/8061.md) (possibly related: a code span names it)
- [codeunit 8060 "Create Billing Documents"](../../../../objects/codeunit/8060.md) (possibly related: a code span names it)
- [table 8064 "Billing Line Archive"](../../../../objects/table/8064.md) (possibly related: a code span names it)

---

From microsoft/BCQuality at 42c14db, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
