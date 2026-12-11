---
id: guideline/microsoft/knowledge/sales-purchase/choose-the-after-posting-hook-per-posting-routine
type: guideline
title: Choose the after-posting hook per posting routine
summary: Every posting routine has its own "after posting" event, and each one sits at a different point of the transaction.
tier: official
language: en
tags:
  - onafterpostsalesdoc
  - onafterpostpurchasedoc
  - onafterpostservicedoc
  - onafterfinalizepost
  - bank-acc-reconciliation-post
  - posting-preview
  - commit
  - previewmode
  - follow-up-processing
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
  input_hash: 6756296ff336c7f26b980121efbfb95689564db0
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/choose-the-after-posting-hook-per-posting-routine.md
    title: "microsoft/BCQuality: Choose the after-posting hook per posting routine"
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
    - to: object/codeunit/80
      title: codeunit 80 "Sales-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/90
      title: codeunit 90 "Purch.-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5980
      title: codeunit 5980 "Service-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/370
      title: codeunit 370 "Bank Acc. Reconciliation Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/choose-the-after-posting-hook-per-posting-routine.md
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
  - OnAfterPostSalesDoc
  - PreviewMode
  - OnAfterPostPurchaseDoc
  - OnAfterPostServiceDoc
  - OnAfterFinalizePost
  - FinalizePost
---

# Choose the after-posting hook per posting routine

> Every posting routine has its own "after posting" event, and each one sits at a different point of the transaction.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/choose-the-after-posting-hook-per-posting-routine.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

Every posting routine has its own "after posting" event, and each one sits at a different point of the transaction. They differ in three ways that decide how a subscriber must be written: whether the commit has already happened, whether the event is raised during posting preview, and how the subscriber can tell that preview is running.

| Routine | Event | Commit before the event | Raised in preview | Preview check |
| --- | --- | --- | --- | --- |
| `Sales-Post` | `OnAfterPostSalesDoc` | Yes, unless commit is suppressed, preview or inventory pick and put-away | Not in standard direct document preview; warehouse preview can reach it | `PreviewMode` parameter |
| `Purch.-Post` | `OnAfterPostPurchaseDoc` | Yes, unless commit is suppressed, preview or inventory pick and put-away | Not in standard direct document preview; warehouse preview can reach it | No parameter; `"Gen. Jnl.-Post Preview".IsActive()` |
| `Service-Post` | `OnAfterPostServiceDoc` | Yes, unless commit is suppressed | No | Not needed |
| `Bank Acc. Reconciliation Post` | `OnAfterFinalizePost` | No; the commit follows the event | No | Not needed |

Sales and purchase finalization stop direct preview before the after-posting event (`CalledBy = 0`). Warehouse posting can set a nonzero caller and continue past that preview stop. Test the actual posting path, not only direct document preview.

- Service: [mirror service fields and follow up after service posting](../service/mirror-service-fields-and-follow-up-after-service-posting.md).
- E-documents: E-Document Core has its own `OnAfterPostSalesDoc` subscriber. Do not rely on the relative order of that subscriber and yours; check the target version's creation guards and the service setup.

Bank reconciliation is the opposite case. `Bank Acc. Reconciliation Post` raises `OnAfterFinalizePost` at the end of `FinalizePost` and calls `Commit()` only after it returns. The subscriber still runs inside the posting transaction, so an error there rolls back the whole posting. By then the reconciliation and its lines are already deleted, so the subscriber can use the record it receives but cannot read the lines from the database. In preview, `FinalizePost` exits before the event.

## Best Practice

Write one rule per routine, from that routine's own row. Before subscribing, open the publisher at the target version and check three things: where the commit is, whether preview reaches the event, and which parameters it passes.

- After a commit (sales, purchases, service), treat the event as follow-up work. Do not rely on rollback, do not call `Commit()` when commit is suppressed, and send external calls through an outbox.
- Inside the transaction (bank reconciliation), an error is a valid way to stop posting. Keep slow work and external calls out, because they hold the posting's locks.
- Guard preview only where the event is raised in preview, and use the check that routine offers.

When a feature hooks several routines, give each subscriber its own guard and its own test, including a preview test where the event runs in preview.

## Anti Pattern

Design the sales subscriber, then copy it to the other routines by analogy. The purchase copy declares a `PreviewMode` parameter that its publisher does not have. The service copy adds a preview guard that never fires. The bank reconciliation copy assumes the posting is committed, and its error then undoes the reconciliation the user just posted. Another mistake is to assume E-Document Core's e-document already exists inside your own sales after-posting subscriber.

## References

- [Sales-Post, commit before OnAfterPostSalesDoc](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Posting/SalesPost.Codeunit.al).
- [Purch.-Post, OnAfterPostPurchaseDoc](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Posting/PurchPost.Codeunit.al).
- [Service-Post, preview error, commit and OnAfterPostServiceDoc](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Service/Posting/ServicePost.Codeunit.al).
- [Bank Acc. Reconciliation Post, FinalizePost, OnAfterFinalizePost and the final commit](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Bank/Reconciliation/BankAccReconciliationPost.Codeunit.al).
- [Gen. Jnl.-Post Preview, IsActive](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Preview/GenJnlPostPreview.Codeunit.al).

## Names

- [codeunit 80 "Sales-Post"](../../../../objects/codeunit/80.md) (possibly related: a code span names it)
- [codeunit 90 "Purch.-Post"](../../../../objects/codeunit/90.md) (possibly related: a code span names it)
- [codeunit 5980 "Service-Post"](../../../../objects/codeunit/5980.md) (possibly related: a code span names it)
- [codeunit 370 "Bank Acc. Reconciliation Post"](../../../../objects/codeunit/370.md) (possibly related: a code span names it)

## Changed by

- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
