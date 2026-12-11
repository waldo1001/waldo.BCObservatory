---
id: guideline/microsoft/knowledge/finance-extensions/post-finance-journal-lines-from-code-in-a-dedicated-batch
type: guideline
title: Post finance journal lines from feature code in a dedicated batch
summary: 'When a feature posts to the general ledger, it usually creates Gen. Journal Line records and runs "Gen. Jnl.-Post Batch", as create financial ledger entries through the owning posting engine requires. Three behaviors of the batch codeunit shape the design:'
tier: official
language: en
tags:
  - gen-journal-line
  - gen-journal-batch
  - gen-jnl-post-batch
  - setupnewline
  - document-no
  - no-series
  - setsuppresscommit
  - journal-template
  - finance-feature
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
  input_hash: 279a908d432ec860607aa7ab1b190c5762cb4de4
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/post-finance-journal-lines-from-code-in-a-dedicated-batch.md
    title: "microsoft/BCQuality: Post finance journal lines from feature code in a dedicated batch"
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
    - to: object/codeunit/13
      title: codeunit 13 "Gen. Jnl.-Post Batch"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/post-finance-journal-lines-from-code-in-a-dedicated-batch.md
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
  - SetUpNewLine
  - PeekNextNo
  - TestField
---

# Post finance journal lines from feature code in a dedicated batch

> When a feature posts to the general ledger, it usually creates Gen. Journal Line records and runs "Gen. Jnl.-Post Batch", as create financial ledger entries through the owning posting engine requires. Three behaviors of the batch codeunit shape the design:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/post-finance-journal-lines-from-code-in-a-dedicated-batch.md) · microsoft layer · finance-extensions · BC all · tier official · derived

## Description

When a feature posts to the general ledger, it usually creates `Gen. Journal Line` records and runs `"Gen. Jnl.-Post Batch"`, as [create financial ledger entries through the owning posting engine](../finance/post-ledger-entries-through-posting-codeunits.md) requires. Three behaviors of the batch codeunit shape the design:

- It sets filters on the journal template and batch of the record it receives, so it posts every line in that batch that matches the record's remaining filters, including lines a user entered by hand.
- It checks document numbers against the batch's `No. Series`. A number equal to the next number is consumed; any other number must be allowed as a manual number by that series, or posting fails.
- It calls `Commit()` unless `SetSuppressCommit(true)` was called first.

`SetUpNewLine` on `Gen. Journal Line` fills posting date and document number from the batch, using `PeekNextNo` on the batch's series without consuming it.

## Best Practice

Give the feature its own journal template and batch, named in the feature's setup table, so batch posting can only reach the feature's lines. Check that the setup values exist with `TestField` before creating lines, as [TestField a required setup field](../data-modeling/testfield-required-setup-field.md) describes.

Create each line with `SetUpNewLine` from the previous line, so document numbers come from the batch series in the order posting expects. Then `Validate` the account fields rather than assigning them, so posting groups, VAT and default dimensions are filled. Keep each document balanced; see [preserve journal batch document balance](../finance/preserve-journal-batch-document-balance.md).

Decide the transaction boundary in the design. When the posting must commit or roll back together with the feature's own writes, call `SetSuppressCommit(true)` and let the caller own the transaction.

See sample: [`post-finance-journal-lines-from-code-in-a-dedicated-batch.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/post-finance-journal-lines-from-code-in-a-dedicated-batch.good.al).

## Anti Pattern

Insert lines into a batch users also work in, with hard-coded document numbers, and run batch posting. The run posts the users' lines too, and fails when a hard-coded number is neither the next number nor allowed as a manual number. A feature that expects its own earlier writes to roll back with a failed posting also loses them, because batch posting committed.

See sample: [`post-finance-journal-lines-from-code-in-a-dedicated-batch.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/post-finance-journal-lines-from-code-in-a-dedicated-batch.bad.al).

## References

- [Gen. Jnl.-Post Batch: batch filter, document number check and commits](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Posting/GenJnlPostBatch.Codeunit.al).
- [Gen. Journal Line: SetUpNewLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Journal/GenJournalLine.Table.al).

## Examples

- [Good: post-finance-journal-lines-from-code-in-a-dedicated-batch.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/post-finance-journal-lines-from-code-in-a-dedicated-batch.good.al)
- [Bad: post-finance-journal-lines-from-code-in-a-dedicated-batch.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/post-finance-journal-lines-from-code-in-a-dedicated-batch.bad.al)

## Names

- [codeunit 13 "Gen. Jnl.-Post Batch"](../../../../objects/codeunit/13.md) (possibly related: a code span names it)

## Changed by

- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
