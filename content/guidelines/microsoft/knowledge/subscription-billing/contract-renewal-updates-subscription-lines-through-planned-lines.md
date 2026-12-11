---
id: guideline/microsoft/knowledge/subscription-billing/contract-renewal-updates-subscription-lines-through-planned-lines
type: guideline
title: Contract renewal updates subscription lines through planned lines, field by field
summary: "A contract renewal in the Subscription Billing app does not create a new contract or new subscription lines. It extends the existing Subscription Line records. The path is:"
tier: official
language: en
tags:
  - subscription-billing
  - contract-renewal
  - planned-subscription-line
  - sales-subscription-line
  - subscription-line
  - post-sub-contract-renewal
  - onbeforeupdatesubscriptionlinefromplannedsubscriptionline
  - onaftercopyfromsalessubscriptionline
  - onafterinsertsubscriptionline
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
  input_hash: d20539e94994e426ffd29e09785476bb56d8fcb9
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-renewal-updates-subscription-lines-through-planned-lines.md
    title: "microsoft/BCQuality: Contract renewal updates subscription lines through planned lines, field by field"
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
    - to: object/codeunit/8002
      title: codeunit 8002 "Create Sub. Contract Renewal"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8001
      title: table 8001 "Sub. Contract Renewal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8068
      title: table 8068 "Sales Subscription Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/page/8005
      title: page 8005 "Contract Renewal"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/80
      title: codeunit 80 "Sales-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/8004
      title: codeunit 8004 "Post Sub. Contract Renewal"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/8002
      title: table 8002 "Planned Subscription Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/subscription-billing/contract-renewal-updates-subscription-lines-through-planned-lines.md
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
  - CopyFromSalesServiceCommitment
  - TransferFields
  - ProcessPlannedServiceCommitment
  - OnAfterInsertSubscriptionLine
  - OnAfterCopyFromSalesSubscriptionLine
  - OnBeforeUpdateSubscriptionLineFromPlannedSubscriptionLine
  - OnCheckPerformSubscriptionLineUpdate
  - OnAfterInsertPlannedSubscriptionLineFromSalesSubscriptionLine
---

# Contract renewal updates subscription lines through planned lines, field by field

> A contract renewal in the Subscription Billing app does not create a new contract or new subscription lines. It extends the existing Subscription Line records. The path is:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-renewal-updates-subscription-lines-through-planned-lines.md) · microsoft layer · subscription-billing · BC all · tier official · derived

## Description

A contract renewal in the `Subscription Billing` app does not create a new contract or new subscription lines. It extends the existing `Subscription Line` records. The path is:

1. `Create Sub. Contract Renewal` (codeunit 8002) turns `Sub. Contract Renewal Line` records into a sales quote. For each line it inserts a `Sales Subscription Line` with process `Contract Renewal` and copies values from the current subscription line one by one. Then it raises `OnAfterInsertSubscriptionLine(var SalesLine, var SubContractRenewalLine, var SalesSubscriptionLine)`. The line is already inserted and modified at that point.
2. The quote can only become an order; the app blocks quote-to-invoice. When the order is posted, a `Sales-Post` subscriber runs `Post Sub. Contract Renewal` (codeunit 8004). For renewal lines no shipment and no invoice are posted.
3. For each sales subscription line it fills a temporary `Subscription Line` with `CopyFromSalesServiceCommitment`, field by field. That procedure raises `OnAfterCopyFromSalesSubscriptionLine(var SubscriptionLine, SalesSubscriptionLine)` on the `Subscription Line` table. Then it copies the temporary line into a `Planned Subscription Line` (table 8002) with `TransferFields`, so fields with the same number are copied.
4. `ProcessPlannedServiceCommitment` applies the planned line to the real subscription line field by field: end date, prices, discounts, unit cost, billing rhythm and terms. It raises `OnBeforeUpdateSubscriptionLineFromPlannedSubscriptionLine(var SubscriptionLine, var PlannedSubscriptionLine)`. Then it archives the old values, calls `Modify(false)` and deletes the planned line.

Step 4 runs at once only when the subscription line is billed up to its end date, or when price, discount, calculation base and billing rhythm are unchanged. Otherwise the planned line waits. It is checked again each time a contract invoice for that subscription line is posted. While it waits, the subscription line cannot be selected for another renewal.

## Best Practice

For a value that must be renewed, such as a support level:

- Add the field to `Subscription Line`, `Sales Subscription Line` and `Planned Subscription Line`, with the same number and type on the subscription line and the planned line.
- Fill the quote in `OnAfterInsertSubscriptionLine`. Read the current subscription line by `SalesSubscriptionLine."Subscription Line Entry No."`, assign the value and call `Modify`.
- Copy it to the temporary subscription line in `OnAfterCopyFromSalesSubscriptionLine`. `TransferFields` then carries it to the planned line.
- Apply it in `OnBeforeUpdateSubscriptionLineFromPlannedSubscriptionLine`, without `Modify`.

The design must state that the new value takes effect when the planned line is applied, not when the order is posted. To change the update rule, subscribe to `OnCheckPerformSubscriptionLineUpdate` on codeunit `"Post Sub. Contract Renewal"`; it passes the subscription line, the planned subscription line and `var PerformUpdate`. Billing of renewed periods then follows [carry contract line fields to billing lines and contract invoices](carry-contract-line-fields-to-billing-lines-and-contract-invoices.md).

See sample: [`contract-renewal-updates-subscription-lines-through-planned-lines.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-renewal-updates-subscription-lines-through-planned-lines.good.al).

## Anti Pattern

Add the field only to `Subscription Line` and `Sales Subscription Line`, and expect posting to copy it. The planned line and the final update are field by field, so the value is dropped. Writing the subscription line directly in `OnAfterInsertPlannedSubscriptionLineFromSalesSubscriptionLine` is also wrong. It applies the value while the old term may still be unbilled, even when the app keeps the planned line waiting. Subscribing to sales invoice posting events for renewals finds nothing, because renewal lines post no invoice.

See sample: [`contract-renewal-updates-subscription-lines-through-planned-lines.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-renewal-updates-subscription-lines-through-planned-lines.bad.al).

## References

- [Create Sub. Contract Renewal, sales subscription lines for the quote](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Contract%20Renewal/Codeunits/CreateSubContractRenewal.Codeunit.al).
- [Post Sub. Contract Renewal, planned lines and the update rule](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Contract%20Renewal/Codeunits/PostSubContractRenewal.Codeunit.al).
- [Sub. Contr. Renewal Subcribers, posting hooks](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Contract%20Renewal/Codeunits/SubContrRenewalSubcribers.Codeunit.al).
- [Subscription Line table, CopyFromSalesServiceCommitment](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Service%20Commitments/Tables/SubscriptionLine.Table.al).
- [Planned Subscription Line table](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Subscription%20Billing/App/Contract%20Renewal/Tables/PlannedSubscriptionLine.Table.al).

## Examples

- [Good: contract-renewal-updates-subscription-lines-through-planned-lines.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-renewal-updates-subscription-lines-through-planned-lines.good.al)
- [Bad: contract-renewal-updates-subscription-lines-through-planned-lines.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/subscription-billing/contract-renewal-updates-subscription-lines-through-planned-lines.bad.al)

## Names

- [profile "Subscription Billing"](../../../../objects/profile/subscription-billing.md) (possibly related: a code span names it)
- [table 8059 "Subscription Line"](../../../../objects/table/8059.md) (possibly related: a code span names it)
- [codeunit 8002 "Create Sub. Contract Renewal"](../../../../objects/codeunit/8002.md) (possibly related: a code span names it)
- [table 8001 "Sub. Contract Renewal Line"](../../../../objects/table/8001.md) (possibly related: a code span names it)
- [table 8068 "Sales Subscription Line"](../../../../objects/table/8068.md) (possibly related: a code span names it)
- [page 8005 "Contract Renewal"](../../../../objects/page/8005.md) (possibly related: a code span names it)
- [codeunit 80 "Sales-Post"](../../../../objects/codeunit/80.md) (possibly related: a code span names it)
- [codeunit 8004 "Post Sub. Contract Renewal"](../../../../objects/codeunit/8004.md) (possibly related: a code span names it)
- [table 8002 "Planned Subscription Line"](../../../../objects/table/8002.md) (possibly related: a code span names it)

## Changed by

- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
