---
id: guideline/microsoft/knowledge/sales-purchase/corrective-credit-memo-copies-custom-fields-from-the-posted-invoice
type: guideline
title: A corrective credit memo copies custom fields from the posted invoice
summary: Correct Posted Sales Invoice builds the credit memo for the Cancel and Correct actions with Copy Document Mgt.. It inserts an empty credit memo, sets SetPropertiesForCorrectiveCreditMemo, and calls CopySalesDocForInvoiceCancelling, which copies from the posted invoice.
tier: official
language: en
tags:
  - correct-posted-sales-invoice
  - cancel-posted-invoice
  - corrective-credit-memo
  - copy-document-mgt
  - onaftercopysalesheaderdone
  - onaftercopypurchheaderdone
  - sales-cr-memo-header
  - sales-invoice-header
  - transferfields
  - tableextension
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-12T00:15:19.223Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: c5841468af7736dc300fce20f668231b42c25c95
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/corrective-credit-memo-copies-custom-fields-from-the-posted-invoice.md
    title: "microsoft/BCQuality: A corrective credit memo copies custom fields from the posted invoice"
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
    - change/bcquality/312
    - change/bcquality/296
  related:
    - to: object/codeunit/1303
      title: codeunit 1303 "Correct Posted Sales Invoice"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/6620
      title: codeunit 6620 "Copy Document Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/114
      title: table 114 "Sales Cr.Memo Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1313
      title: codeunit 1313 "Correct Posted Purch. Invoice"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/corrective-credit-memo-copies-custom-fields-from-the-posted-invoice.md
layer: microsoft
kind: rule
domain: sales-purchase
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
  - SetPropertiesForCorrectiveCreditMemo
  - CopySalesDocForInvoiceCancelling
  - TransferFields
  - OnAfterCopySalesHeaderDone
  - OnAfterCopyPurchHeaderDone
  - OnAfterCreateCopyDocument
---

# A corrective credit memo copies custom fields from the posted invoice

> Correct Posted Sales Invoice builds the credit memo for the Cancel and Correct actions with Copy Document Mgt.. It inserts an empty credit memo, sets SetPropertiesForCorrectiveCreditMemo, and calls CopySalesDocForInvoiceCancelling, which copies from the posted invoice.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/corrective-credit-memo-copies-custom-fields-from-the-posted-invoice.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

`Correct Posted Sales Invoice` builds the credit memo for the Cancel and Correct actions with `Copy Document Mgt.`. It inserts an empty credit memo, sets `SetPropertiesForCorrectiveCreditMemo`, and calls `CopySalesDocForInvoiceCancelling`, which copies from the posted invoice. Those properties include the header and do not recalculate lines.

The header is copied with `TransferFields` from `Sales Invoice Header`, and each line with `TransferFields` from `Sales Invoice Line` followed by a record assignment. So every custom field mirrored on the posted invoice comes back on the credit memo, and posting then copies it to `Sales Cr.Memo Header` and its lines. That is right for business data. It is wrong for state that belongs to one document only, such as an export status, an external transmission ID or an approval stamp.

Cancel also posts the credit memo in the same run, normally after a `Commit`. If a custom posting check rejects the copied values, the cancellation fails and the user is offered the unposted credit memo. Correct then creates a new invoice from the same posted invoice, again with the header included and lines not recalculated.

`Correct Posted Purch. Invoice` follows the same pattern for purchases.

## Best Practice

Classify every custom field that is mirrored on the posted invoice. Business data stays mirrored and needs no code; see [mirror sales fields on every TransferFields target](mirror-sales-fields-on-every-transferfields-target.md). Per-document state is cleared in a subscriber to `OnAfterCopySalesHeaderDone` on `Copy Document Mgt.`, which runs after the header copy and before the header is modified. Use `OnAfterCopyPurchHeaderDone` for purchases. Clearing it there covers Cancel, Correct, creating a corrective credit memo without posting, and a manual Copy Document from a posted invoice.

Make custom posting checks valid for a credit memo created this way; see [posting checks must accept credit memos the system creates](posting-checks-must-accept-credit-memos-the-system-creates.md). Test Cancel on an invoice that has the custom fields filled, and read the posted credit memo back.

See sample: [`corrective-credit-memo-copies-custom-fields-from-the-posted-invoice.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/corrective-credit-memo-copies-custom-fields-from-the-posted-invoice.good.al).

## Anti Pattern

Mirror an export status field on the posted tables and do nothing else. The corrective credit memo is created already marked as exported and is never sent. Or clear the field in `OnAfterCreateCopyDocument` on `Correct Posted Sales Invoice` and call `Modify`. That adds a write, and a manual Copy Document from the posted invoice and purchase corrections still copy the status.

See sample: [`corrective-credit-memo-copies-custom-fields-from-the-posted-invoice.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/corrective-credit-memo-copies-custom-fields-from-the-posted-invoice.bad.al).

## References

- [Correct Posted Sales Invoice, CreateCopyDocument and the cancel posting](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/History/CorrectPostedSalesInvoice.Codeunit.al).
- [Correct Posted Purch. Invoice](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/History/CorrectPostedPurchInvoice.Codeunit.al).
- [Copy Document Mgt., SetPropertiesForCorrectiveCreditMemo and OnAfterCopySalesHeaderDone](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Utilities/CopyDocumentMgt.Codeunit.al).

## Examples

- [Good: corrective-credit-memo-copies-custom-fields-from-the-posted-invoice.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/corrective-credit-memo-copies-custom-fields-from-the-posted-invoice.good.al)
- [Bad: corrective-credit-memo-copies-custom-fields-from-the-posted-invoice.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/corrective-credit-memo-copies-custom-fields-from-the-posted-invoice.bad.al)

## Names

- [codeunit 1303 "Correct Posted Sales Invoice"](../../../../objects/codeunit/1303.md) (possibly related: a code span names it)
- [codeunit 6620 "Copy Document Mgt."](../../../../objects/codeunit/6620.md) (possibly related: a code span names it)
- [table 114 "Sales Cr.Memo Header"](../../../../objects/table/114.md) (possibly related: a code span names it)
- [codeunit 1313 "Correct Posted Purch. Invoice"](../../../../objects/codeunit/1313.md) (possibly related: a code span names it)

## Changed by

- [#312 knowledge(sales-purchase): posting checks must accept credit documents the system creates](../../../../changes/bcquality/312.md), 2026-12-10
- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
