---
id: guideline/microsoft/knowledge/finance-extensions/send-intercompany-journals-through-the-ic-outbox-not-changecompany
type: guideline
title: Send intercompany journals through the IC outbox, not by writing the partner company
summary: "Intercompany data moves in three steps, and each step runs in a defined company:"
tier: official
language: en
tags:
  - intercompany
  - ic-outbox-jnl-line
  - ic-inbox-jnl-line
  - icinboxoutboxmgt
  - createoutboxjnltransaction
  - complete-ic-inbox-action
  - createjournallines
  - changecompany
  - gen-jnl-post-batch
  - ic-data-exchange-database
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
  input_hash: 0d5833ee2e805ce5185c1dc59aaf8b36d16061b8
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/send-intercompany-journals-through-the-ic-outbox-not-changecompany.md
    title: "microsoft/BCQuality: Send intercompany journals through the IC outbox, not by writing the partner company"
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
    - to: object/codeunit/12
      title: codeunit 12 "Gen. Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/513
      title: report 513 "Move IC Trans. to Partner Comp"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/443
      title: table 443 "IC Setup"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/532
      title: codeunit 532 "IC Data Exchange Database"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/418
      title: table 418 "IC Inbox Transaction"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/419
      title: table 419 "IC Inbox Jnl. Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/472
      title: table 472 "Job Queue Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/791
      title: codeunit 791 "IC Inbox Outbox Subs. Runner"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/511
      title: report 511 "Complete IC Inbox Action"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/421
      title: table 421 "Handled IC Inbox Jnl. Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/415
      title: table 415 "IC Outbox Jnl. Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/send-intercompany-journals-through-the-ic-outbox-not-changecompany.md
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
  - ProcessICLines
  - PostGenJournalLine
  - CreateOutboxJnlLine
  - SendSalesDoc
  - SendPurchDoc
  - ICInboxOutboxMgt
  - ChangeCompany
  - TransferFields
  - CreateJournalLines
  - CreateSalesDocument
  - CreatePurchDocument
  - ForwardToOutBox
  - OnInsertOutboxJnlLineOnBeforeICOutboxJnlLineInsert
  - OnOutboxJnlLineToInboxOnBeforeICInboxJnlLineInsert
  - OnCreateJournalLinesOnBeforeModify
---

# Send intercompany journals through the IC outbox, not by writing the partner company

> Intercompany data moves in three steps, and each step runs in a defined company:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/send-intercompany-journals-through-the-ic-outbox-not-changecompany.md) · microsoft layer · finance-extensions · BC all · tier official · derived

## Description

Intercompany data moves in three steps, and each step runs in a defined company:

1. The sending company creates an IC outbox transaction. For general journals, `Gen. Jnl.-Post Batch` does this only when the batch belongs to a template of type `Intercompany`. `ProcessICLines` calls `ICInboxOutboxMgt.CreateOutboxJnlTransaction`, and after each posted line `PostGenJournalLine` calls `CreateOutboxJnlLine`. Posting a line with an `IC Partner Code` through `Gen. Jnl.-Post Line` directly, or from another template type, creates no outbox transaction. Documents use `SendSalesDoc` and `SendPurchDoc` on `ICInboxOutboxMgt` (427).
2. The transaction is sent: by the `Send to IC Partner` line action and report `Move IC Trans. to Partner Comp` (513), or automatically when `IC Setup` has `Auto. Send Transactions`. For a partner in the same database, `IC Data Exchange Database` (532) writes only the partner's IC inbox tables, such as `IC Inbox Transaction` and `IC Inbox Jnl. Line`. It uses `ChangeCompany`, `TransferFields` and `Insert` with no trigger. For partners with auto-accept, it inserts a `Job Queue Entry` in the partner company that runs `IC Inbox Outbox Subs. Runner` there.
3. The partner company processes its inbox. Report `Complete IC Inbox Action` (511) runs the chosen `Line Action`: `Accept` calls `CreateJournalLines`, `CreateSalesDocument` or `CreatePurchDocument`; `Return to IC Partner` calls `ForwardToOutBox`; `Cancel` moves the rows to the handled tables. `CreateJournalLines` validates `Account No.` after translating the IC account, customer, vendor or bank account, then builds dimensions from the IC dimensions. All of this reads the partner's own setup.

So the standard flow writes across companies only into inbox tables. The partner's journal lines and documents are always created by code running in the partner company. Microsoft Learn states that after `ChangeCompany`, triggers still run in the current company, not in the company passed to `ChangeCompany`.

A custom journal field travels field by field through `OnInsertOutboxJnlLineOnBeforeICOutboxJnlLineInsert`, `OnOutboxJnlLineToInboxOnBeforeICInboxJnlLineInsert` and `OnCreateJournalLinesOnBeforeModify` on `ICInboxOutboxMgt`. `CreateJournalLines` fills `Handled IC Inbox Jnl. Line` with `TransferFields`. Document fields are covered in [carry intercompany document fields to the partner document](carry-intercompany-document-fields-to-the-partner-document.md).

## Best Practice

To post an intercompany journal from code, create the lines in a batch of an `Intercompany` template, set `IC Partner Code`, `IC Account Type` and `IC Account No.` through `Validate`, and post the batch with `Gen. Jnl.-Post Batch`. See [post finance journal lines from code in a dedicated batch](post-finance-journal-lines-from-code-in-a-dedicated-batch.md). Let the partner accept the inbox transaction, by hand, through `Complete IC Inbox Action`, or by auto-accept.

To carry a custom field, add it to `Gen. Journal Line`, `IC Outbox Jnl. Line`, `IC Inbox Jnl. Line` and `Handled IC Inbox Jnl. Line` with the same field number. Then subscribe to the three journal events above. The inbox event may run in the sending company, so it must only copy. Read the partner's setup only in `OnCreateJournalLinesOnBeforeModify`, which runs in the partner company.

When data must reach another company and no IC transaction fits, follow [ChangeCompany runs triggers in the calling company](../events/changecompany-runs-triggers-in-the-calling-company.md): run the code in that company, or write a hand-off row that the target processes itself.

See sample: [`send-intercompany-journals-through-the-ic-outbox-not-changecompany.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/send-intercompany-journals-through-the-ic-outbox-not-changecompany.good.al).

## Anti Pattern

Create the partner's `Gen. Journal Line` or `Purchase Header` directly with `ChangeCompany` and then `Validate`, `Insert(true)` or a posting codeunit. The triggers run in the sending company, so account checks, number series, dimensions and posting groups come from the wrong company. No IC transaction exists, so nothing appears in the IC inbox, cannot be returned or cancelled, and cannot be matched to the sender's posting.

Posting an IC line with `Gen. Jnl.-Post Line` from a general template also skips the outbox, and the partner never receives the transaction.

See sample: [`send-intercompany-journals-through-the-ic-outbox-not-changecompany.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/send-intercompany-journals-through-the-ic-outbox-not-changecompany.bad.al).

## References

- [ICInboxOutboxMgt: CreateOutboxJnlTransaction, OutboxJnlLineToInbox and CreateJournalLines](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/Intercompany/ICInboxOutboxMgt.Codeunit.al).
- [Gen. Jnl.-Post Batch: ProcessICLines](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Posting/GenJnlPostBatch.Codeunit.al).
- [IC Data Exchange Database](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/Intercompany/DataExchange/ICDataExchangeDatabase.Codeunit.al).
- [Complete IC Inbox Action](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/Intercompany/Inbox/CompleteICInboxAction.Report.al).
- [Record.ChangeCompany method, Remarks](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/methods-auto/record/record-changecompany-method).

## Examples

- [Good: send-intercompany-journals-through-the-ic-outbox-not-changecompany.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/send-intercompany-journals-through-the-ic-outbox-not-changecompany.good.al)
- [Bad: send-intercompany-journals-through-the-ic-outbox-not-changecompany.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/send-intercompany-journals-through-the-ic-outbox-not-changecompany.bad.al)

## Names

- [codeunit 13 "Gen. Jnl.-Post Batch"](../../../../objects/codeunit/13.md) (possibly related: a code span names it)
- [codeunit 12 "Gen. Jnl.-Post Line"](../../../../objects/codeunit/12.md) (possibly related: a code span names it)
- [report 513 "Move IC Trans. to Partner Comp"](../../../../objects/report/513.md) (possibly related: a code span names it)
- [table 443 "IC Setup"](../../../../objects/table/443.md) (possibly related: a code span names it)
- [codeunit 532 "IC Data Exchange Database"](../../../../objects/codeunit/532.md) (possibly related: a code span names it)
- [table 418 "IC Inbox Transaction"](../../../../objects/table/418.md) (possibly related: a code span names it)
- [table 419 "IC Inbox Jnl. Line"](../../../../objects/table/419.md) (possibly related: a code span names it)
- [table 472 "Job Queue Entry"](../../../../objects/table/472.md) (possibly related: a code span names it)
- [codeunit 791 "IC Inbox Outbox Subs. Runner"](../../../../objects/codeunit/791.md) (possibly related: a code span names it)
- [report 511 "Complete IC Inbox Action"](../../../../objects/report/511.md) (possibly related: a code span names it)
- [table 421 "Handled IC Inbox Jnl. Line"](../../../../objects/table/421.md) (possibly related: a code span names it)
- [table 415 "IC Outbox Jnl. Line"](../../../../objects/table/415.md) (possibly related: a code span names it)

## Changed by

- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
