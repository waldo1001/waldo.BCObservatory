---
id: guideline/microsoft/knowledge/finance-extensions/default-customer-fields-on-reminder-and-finance-charge-headers
type: guideline
title: Default customer fields on reminder and finance charge memo headers
summary: Reminder Header (295) and Finance Charge Memo Header (302) copy their defaults from the customer in the OnValidate trigger of Customer No., field by field. After the copy, each table raises OnValidateCustomerNoOnAfterAssignCustomerValues(var <Header>; Customer).
tier: official
language: en
tags:
  - reminder-header
  - finance-charge-memo-header
  - reminder-make
  - finchrgmemo-make
  - create-reminders
  - create-finance-charge-memos
  - onvalidatecustomernoonafterassigncustomervalues
  - default-values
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
  input_hash: ca55c873be67ca28111af54542d6c40f1685628c
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/default-customer-fields-on-reminder-and-finance-charge-headers.md
    title: "microsoft/BCQuality: Default customer fields on reminder and finance charge memo headers"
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
    - change/bcquality/299
  related:
    - to: object/table/295
      title: table 295 "Reminder Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/302
      title: table 302 "Finance Charge Memo Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/188
      title: report 188 "Create Reminders"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/392
      title: codeunit 392 "Reminder-Make"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/191
      title: report 191 "Create Finance Charge Memos"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/394
      title: codeunit 394 "FinChrgMemo-Make"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/default-customer-fields-on-reminder-and-finance-charge-headers.md
layer: microsoft
kind: rule
domain: finance-extensions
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
  - OnValidate
  - OnAfterCopySellToCustomerAddressFieldsFromCustomer
  - OnValidateCustomerNoOnAfterAssignCustomerValues
  - OnBeforeReminderHeaderInsert
---

# Default customer fields on reminder and finance charge memo headers

> Reminder Header (295) and Finance Charge Memo Header (302) copy their defaults from the customer in the OnValidate trigger of Customer No., field by field. After the copy, each table raises OnValidateCustomerNoOnAfterAssignCustomerValues(var <Header>; Customer).

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/default-customer-fields-on-reminder-and-finance-charge-headers.md) · microsoft layer · finance-extensions · BC all · tier official · derived

## Description

`Reminder Header` (295) and `Finance Charge Memo Header` (302) copy their defaults from the customer in the `OnValidate` trigger of `Customer No.`, field by field. After the copy, each table raises `OnValidateCustomerNoOnAfterAssignCustomerValues(var <Header>; Customer)`. The sales header events such as `OnAfterCopySellToCustomerAddressFieldsFromCustomer` do not run for these documents.

The batch jobs use the same trigger. `Create Reminders` (report 188) and the reminder automation job both run `"Reminder-Make"` (392). It inserts an empty header, then calls `Validate("Customer No.")` and finally `Modify`. `Create Finance Charge Memos` (report 191) runs `"FinChrgMemo-Make"` (394) the same way. So one subscriber covers manual entry, the batch jobs and reminder automation.

`"FinChrgMemo-Make"` also has a checking mode. In that mode it validates `Customer No.` on a header that is never inserted or modified.

## Best Practice

Add the field to the header table and subscribe to `OnValidateCustomerNoOnAfterAssignCustomerValues` on each header table in scope. Assign the value from the `Customer` parameter and do nothing else. The page or the make codeunit saves the record afterwards. To show the value on the issued document, give it the same field number on the issued header; see [carry reminder and finance charge memo fields when issuing](carry-reminder-and-finance-charge-fields-when-issuing.md).

Reminders and finance charge memos are separate documents with separate events. A design that defaults the field on reminders must add the finance charge memo subscriber too, if both are in scope. For the sales and purchase document equivalents, see default sales and purchase fields from master data.

See sample: [`default-customer-fields-on-reminder-and-finance-charge-headers.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/default-customer-fields-on-reminder-and-finance-charge-headers.good.al).

## Anti Pattern

Subscribe only to `OnBeforeReminderHeaderInsert` on `"Reminder-Make"`. Reminders a user creates on the page never get the value. Calling `Modify` inside the customer event is also wrong. In the finance charge memo checking mode the header does not exist, so `Modify` fails. In the normal flow the make codeunit modifies the same record again right after.

See sample: [`default-customer-fields-on-reminder-and-finance-charge-headers.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/default-customer-fields-on-reminder-and-finance-charge-headers.bad.al).

## References

- [Reminder Header, Customer No. trigger and event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Reminder/ReminderHeader.Table.al).
- [Reminder-Make](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Reminder/ReminderMake.Codeunit.al).
- [Finance Charge Memo Header, Customer No. trigger and event](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/FinanceCharge/FinanceChargeMemoHeader.Table.al).
- [FinChrgMemo-Make](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/FinanceCharge/FinChrgMemoMake.Codeunit.al).

## Examples

- [Good: default-customer-fields-on-reminder-and-finance-charge-headers.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/default-customer-fields-on-reminder-and-finance-charge-headers.good.al)
- [Bad: default-customer-fields-on-reminder-and-finance-charge-headers.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/default-customer-fields-on-reminder-and-finance-charge-headers.bad.al)

## Names

- [table 295 "Reminder Header"](../../../../objects/table/295.md) (possibly related: a code span names it)
- [table 302 "Finance Charge Memo Header"](../../../../objects/table/302.md) (possibly related: a code span names it)
- [report 188 "Create Reminders"](../../../../objects/report/188.md) (possibly related: a code span names it)
- [codeunit 392 "Reminder-Make"](../../../../objects/codeunit/392.md) (possibly related: a code span names it)
- [report 191 "Create Finance Charge Memos"](../../../../objects/report/191.md) (possibly related: a code span names it)
- [codeunit 394 "FinChrgMemo-Make"](../../../../objects/codeunit/394.md) (possibly related: a code span names it)

## Changed by

- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
