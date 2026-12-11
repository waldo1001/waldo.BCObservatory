---
id: guideline/microsoft/knowledge/sales-purchase/plan-the-full-path-of-a-custom-sales-field
type: guideline
title: Plan the full path of a custom sales field before building it
summary: A field added to Sales Header or Sales Line does not travel through posting on its own. Sales posting moves data along several distinct mechanisms, and each one needs a different extension step.
tier: official
language: en
tags:
  - sales-header
  - sales-line
  - sales-post
  - posted-document
  - cust-ledger-entry
  - item-ledger-entry
  - gen-journal-line
  - item-journal-line
  - tableextension
  - feature-design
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
  input_hash: c1b62a6776184aad0594b75184402917ccf552aa
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/plan-the-full-path-of-a-custom-sales-field.md
    title: "microsoft/BCQuality: Plan the full path of a custom sales field before building it"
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
    - change/bcquality/296
  related:
    - to: object/table/5107
      title: table 5107 "Sales Header Archive"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/32
      title: table 32 "Item Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/83
      title: table 83 "Item Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/6620
      title: codeunit 6620 "Copy Document Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/plan-the-full-path-of-a-custom-sales-field.md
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
examples: 0
identifiers:
  - TransferFields
  - InitFromSalesLine
  - OnAfterPostSalesDoc
  - ToSalesHeader
  - OnAfterCopySalesHeaderDone
---

# Plan the full path of a custom sales field before building it

> A field added to Sales Header or Sales Line does not travel through posting on its own. Sales posting moves data along several distinct mechanisms, and each one needs a different extension step.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/plan-the-full-path-of-a-custom-sales-field.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

A field added to `Sales Header` or `Sales Line` does not travel through posting on its own. Sales posting moves data along several distinct mechanisms, and each one needs a different extension step. Some stages copy by field number, some copy field by field and expose an event, and the last stage commits before follow-up subscribers run.

A plan that only says "add the field and show it on the posted invoice" misses most of that path. The defects show up later as blank values on shipments, credit memos, archives or ledger entries, or as subscribers that patch posted entries.

## Best Practice

Before writing code, decide which stages the field must reach and plan one step per stage. Use this map for sales documents:

| Stage the field must reach | Mechanism in standard posting | Extension step |
| --- | --- | --- |
| Posted shipment, invoice, credit memo and return receipt headers; `Sales Header Archive` | `TransferFields` from `Sales Header` | Same field number and type on every target table. See [mirror sales fields on every TransferFields target](mirror-sales-fields-on-every-transferfields-target.md) |
| Posted lines and `Sales Line Archive` | `InitFromSalesLine` and archiving call `TransferFields` from `Sales Line` | Same rule, on the line tables |
| `Cust. Ledger Entry`, optionally `G/L Entry` | Field-by-field copy into `Gen. Journal Line`, then into the entry | Two subscribers. See [carry sales fields to the customer ledger](carry-sales-fields-to-customer-ledger-through-the-journal-line.md) |
| `Item Ledger Entry` | Field-by-field copy into `Item Journal Line`, then into the entry | Two subscribers. See [carry sales line fields to the item ledger](carry-sales-line-fields-to-item-ledger-through-the-item-journal-line.md) |
| Follow-up work after posting (notifications, integrations) | `OnAfterPostSalesDoc` runs after the posting commit | Guard preview and do not rely on rollback. See [OnAfterPostSalesDoc runs after the posting commit](onafterpostsalesdoc-runs-after-the-posting-commit.md) |

For each stage the plan should also name the page extensions that show the field, the permission set entries for any new objects, and a test that posts a document and reads the value back from every target. Use the test libraries for this, as [use library codeunits for test fixtures](../testing/use-library-codeunits-for-test-fixtures.md) describes.

Purchase documents follow the same map with their own tables and events: see [mirror purchase fields](mirror-purchase-fields-on-every-transferfields-target.md), [carry purchase fields to the vendor ledger](carry-purchase-fields-to-vendor-ledger-through-the-journal-line.md) and [OnAfterPostPurchaseDoc has no PreviewMode parameter](onafterpostpurchasedoc-has-no-previewmode-parameter.md). Do not copy a sales subscriber to purchases without checking the purchase event's parameters.

Copy Document copies posted and archived headers back into `Sales Header` with `TransferFields`. A field mirrored on the posted tables therefore also flows back when a user copies a posted document. Decide in the plan whether that is wanted. If it is not, clear the field on `ToSalesHeader` in a subscriber to `OnAfterCopySalesHeaderDone` on `Copy Document Mgt.`, which runs after the header is copied from any source document.

## Anti Pattern

Plan only the tables the requester named, such as `Sales Header` and `Sales Invoice Header`. The shipment, credit memo, return receipt and archive tables then stay blank, and the gap only appears in production.

Plan to fill ledger entries after posting by finding and modifying them. Posted ledger entries are outputs of posting; see [do not modify or delete posted ledger entries](../finance/do-not-modify-or-delete-posted-ledger-entries.md).

## References

- [Sales-Post, posted header creation with TransferFields](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Posting/SalesPost.Codeunit.al).
- [Sales Post Invoice, customer journal line built with CopyFromSalesHeader](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Posting/SalesPostInvoice.Codeunit.al).
- [Copy Document Mgt., headers copied back with TransferFields](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Utilities/CopyDocumentMgt.Codeunit.al).

## Names

- [table 5107 "Sales Header Archive"](../../../../objects/table/5107.md) (possibly related: a code span names it)
- [table 32 "Item Ledger Entry"](../../../../objects/table/32.md) (possibly related: a code span names it)
- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)
- [codeunit 6620 "Copy Document Mgt."](../../../../objects/codeunit/6620.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
