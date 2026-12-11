---
id: guideline/microsoft/knowledge/sales-purchase/onafterpostpurchasedoc-has-no-previewmode-parameter
type: guideline
title: OnAfterPostPurchaseDoc has no PreviewMode parameter
summary: Purch.-Post raises OnAfterPostPurchaseDoc after its commit step, like Sales-Post raises OnAfterPostSalesDoc. In normal posting the commit has already happened, so an error in a subscriber does not undo the posting.
tier: official
language: en
tags:
  - onafterpostpurchasedoc
  - purch-post
  - previewmode
  - posting-preview
  - gen-jnl-post-preview
  - isactive
  - commitissupressed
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
  input_hash: 140e4099ca8578373a7882c4170e8c3b74c78d8b
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/onafterpostpurchasedoc-has-no-previewmode-parameter.md
    title: "microsoft/BCQuality: OnAfterPostPurchaseDoc has no PreviewMode parameter"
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
    - to: object/codeunit/90
      title: codeunit 90 "Purch.-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/80
      title: codeunit 80 "Sales-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/onafterpostpurchasedoc-has-no-previewmode-parameter.md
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
  - OnAfterPostPurchaseDoc
  - OnAfterPostSalesDoc
  - PreviewMode
  - CommitIsSupressed
---

# OnAfterPostPurchaseDoc has no PreviewMode parameter

> Purch.-Post raises OnAfterPostPurchaseDoc after its commit step, like Sales-Post raises OnAfterPostSalesDoc. In normal posting the commit has already happened, so an error in a subscriber does not undo the posting.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/onafterpostpurchasedoc-has-no-previewmode-parameter.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

`Purch.-Post` raises `OnAfterPostPurchaseDoc` after its commit step, like `Sales-Post` raises `OnAfterPostSalesDoc`. In normal posting the commit has already happened, so an error in a subscriber does not undo the posting. During posting preview, or when commit is suppressed, there is no commit and the subscriber runs inside the transaction that preview later rolls back.

Unlike the sales event, `OnAfterPostPurchaseDoc` does not pass a `PreviewMode` parameter. Its last parameter is `CommitIsSupressed`, spelled with one "s". A subscriber copied from a sales design cannot test `PreviewMode`, and `CommitIsSupressed` is not a substitute: it is also true when another process posts with commit suppressed, outside preview.

## Best Practice

Detect preview with `"Gen. Jnl.-Post Preview".IsActive()`, which reports whether a posting preview is running for any document type. Exit before any external side effect when it returns true. The other rules for after-posting subscribers apply unchanged; see [OnAfterPostSalesDoc runs after the posting commit](onafterpostsalesdoc-runs-after-the-posting-commit.md). In short: do not call `Commit()`, do not rely on rollback, and hand external calls to an outbox processed by a recurring job queue entry.

When a design subscribes to after-posting events for both sales and purchases, plan the preview guard separately for each. Confirm each event's parameters in the target version's symbols instead of copying one subscriber's signature to the other.

See sample: [`onafterpostpurchasedoc-has-no-previewmode-parameter.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/onafterpostpurchasedoc-has-no-previewmode-parameter.good.al).

## Anti Pattern

Declare a `PreviewMode` parameter on an `OnAfterPostPurchaseDoc` subscriber, which does not match the publisher. Or skip the guard because the purchase event offers none, so a posting preview triggers the external call.

See sample: [`onafterpostpurchasedoc-has-no-previewmode-parameter.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/onafterpostpurchasedoc-has-no-previewmode-parameter.bad.al).

## References

- [Purch.-Post, OnAfterPostPurchaseDoc after the commit step](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Purchases/Posting/PurchPost.Codeunit.al).
- [Gen. Jnl.-Post Preview, IsActive](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Preview/GenJnlPostPreview.Codeunit.al).

## Examples

- [Good: onafterpostpurchasedoc-has-no-previewmode-parameter.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/onafterpostpurchasedoc-has-no-previewmode-parameter.good.al)
- [Bad: onafterpostpurchasedoc-has-no-previewmode-parameter.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/onafterpostpurchasedoc-has-no-previewmode-parameter.bad.al)

## Names

- [codeunit 90 "Purch.-Post"](../../../../objects/codeunit/90.md) (possibly related: a code span names it)
- [codeunit 80 "Sales-Post"](../../../../objects/codeunit/80.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
