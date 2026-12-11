---
id: guideline/microsoft/knowledge/sales-purchase/onafterpostsalesdoc-runs-after-the-posting-commit
type: guideline
title: OnAfterPostSalesDoc runs after the posting commit
summary: In normal sales posting, Sales-Post calls Commit() after finalizing the posted documents and entries, and only then raises OnAfterPostSalesDoc. An error raised by a subscriber at that point does not undo the posting.
tier: official
language: en
tags:
  - onafterpostsalesdoc
  - sales-post
  - commit
  - previewmode
  - commitissuppressed
  - posting-preview
  - job-queue
  - follow-up-processing
  - side-effects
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
  input_hash: 6434b8115cc67a3c2eeba1951105163ef598696b
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/onafterpostsalesdoc-runs-after-the-posting-commit.md
    title: "microsoft/BCQuality: OnAfterPostSalesDoc runs after the posting commit"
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
    - to: object/codeunit/80
      title: codeunit 80 "Sales-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/onafterpostsalesdoc-runs-after-the-posting-commit.md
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
  - OnAfterPostSalesDoc
  - PreviewMode
  - CommitIsSuppressed
  - SalesInvHdrNo
---

# OnAfterPostSalesDoc runs after the posting commit

> In normal sales posting, Sales-Post calls Commit() after finalizing the posted documents and entries, and only then raises OnAfterPostSalesDoc. An error raised by a subscriber at that point does not undo the posting.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/onafterpostsalesdoc-runs-after-the-posting-commit.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

In normal sales posting, `Sales-Post` calls `Commit()` after finalizing the posted documents and entries, and only then raises `OnAfterPostSalesDoc`. An error raised by a subscriber at that point does not undo the posting. The posted invoice and its entries stay, and the subscriber's own work is left half done.

The commit is skipped when `PreviewMode`, `CommitIsSuppressed` or inventory pick and put-away posting is in effect. In those cases the subscriber runs inside the caller's transaction. During posting preview, that transaction is rolled back afterwards, but anything the subscriber did outside the database, such as an HTTP call or an email, has already happened.

## Best Practice

Treat `OnAfterPostSalesDoc` as follow-up processing, not as part of posting:

- Put rules that must stop posting before posting writes anything, for example in a check that runs before the posting routine starts.
- Exit on `PreviewMode` before any external side effect.
- Do not call `Commit()` in the subscriber. When `CommitIsSuppressed` is true, the caller owns the transaction.
- Move calls to external services out of the subscriber. Insert an outbox row and let a recurring job queue entry send it, as [HttpClient inside a write transaction holds locks](../performance/httpclient-inside-write-transaction-holds-locks.md) describes. When `CommitIsSuppressed` is true, the row then commits or rolls back with the caller's transaction. Make the call idempotent, as [job queue external effects must be idempotent](../performance/job-queue-external-effects-must-be-idempotent.md) requires.

Use the posted document numbers passed by the event, such as `SalesInvHdrNo`, to identify what was posted.

See sample: [`onafterpostsalesdoc-runs-after-the-posting-commit.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/onafterpostsalesdoc-runs-after-the-posting-commit.good.al).

## Anti Pattern

Call an external service directly from the subscriber, ignore `PreviewMode`, and raise an error when the call fails, expecting the posting to roll back. Users who only preview the posting trigger the external call. When the call fails after a real posting, the invoice is already posted and the error only confuses the user.

See sample: [`onafterpostsalesdoc-runs-after-the-posting-commit.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/onafterpostsalesdoc-runs-after-the-posting-commit.bad.al).

## References

- [Sales-Post, Commit before OnAfterPostSalesDoc](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Posting/SalesPost.Codeunit.al).
- [Preview posting results](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-how-preview-post-results).
- [Job queue](https://learn.microsoft.com/en-us/dynamics365/business-central/admin-job-queues-schedule-tasks).

## Examples

- [Good: onafterpostsalesdoc-runs-after-the-posting-commit.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/onafterpostsalesdoc-runs-after-the-posting-commit.good.al)
- [Bad: onafterpostsalesdoc-runs-after-the-posting-commit.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/onafterpostsalesdoc-runs-after-the-posting-commit.bad.al)

## Names

- [codeunit 80 "Sales-Post"](../../../../objects/codeunit/80.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
