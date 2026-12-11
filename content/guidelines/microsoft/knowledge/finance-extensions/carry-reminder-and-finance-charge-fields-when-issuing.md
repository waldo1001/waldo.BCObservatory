---
id: guideline/microsoft/knowledge/finance-extensions/carry-reminder-and-finance-charge-fields-when-issuing
type: guideline
title: Carry reminder and finance charge memo fields when issuing
summary: 'Issuing a reminder ("Reminder-Issue", 393) or a finance charge memo ("FinChrgMemo-Issue", 395) creates three kinds of output, each by its own mechanism:'
tier: official
language: en
tags:
  - reminder-issue
  - finchrgmemo-issue
  - issued-reminder-header
  - issued-fin-charge-memo-header
  - transferfields
  - onafterinitgenjnlline
  - onafterissuereminder
  - onafterissuefinchargememo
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
  input_hash: 4ebfc5bbd590c3797b029219ffa2c18ef1f5b738
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-reminder-and-finance-charge-fields-when-issuing.md
    title: "microsoft/BCQuality: Carry reminder and finance charge memo fields when issuing"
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
    - to: object/codeunit/393
      title: codeunit 393 "Reminder-Issue"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/395
      title: codeunit 395 "FinChrgMemo-Issue"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/297
      title: table 297 "Issued Reminder Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/298
      title: table 298 "Issued Reminder Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/295
      title: table 295 "Reminder Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/296
      title: table 296 "Reminder Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/carry-reminder-and-finance-charge-fields-when-issuing.md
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
  - TransferFields
  - OnBeforeIssuedReminderHeaderInsert
  - OnBeforeIssuedReminderLineInsert
  - OnBeforeIssuedFinChrgMemoHeaderInsert
  - InitGenJnlLine
  - CopyFromSalesHeader
  - OnAfterCopyGenJnlLineFromSalesHeader
  - OnAfterInitGenJnlLine
  - OnAfterIssueReminder
  - OnAfterIssueFinChargeMemo
  - OnAfterPostSalesDoc
---

# Carry reminder and finance charge memo fields when issuing

> Issuing a reminder ("Reminder-Issue", 393) or a finance charge memo ("FinChrgMemo-Issue", 395) creates three kinds of output, each by its own mechanism:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-reminder-and-finance-charge-fields-when-issuing.md) · microsoft layer · finance-extensions · BC all · tier official · derived

## Description

Issuing a reminder (`"Reminder-Issue"`, 393) or a finance charge memo (`"FinChrgMemo-Issue"`, 395) creates three kinds of output, each by its own mechanism:

- **Issued documents.** `Issued Reminder Header` and `Issued Reminder Line` are filled with `TransferFields` from `Reminder Header` and `Reminder Line`; the issued finance charge memo tables are filled the same way. Before the header and reminder line inserts, `OnBeforeIssuedReminderHeaderInsert`, `OnBeforeIssuedReminderLineInsert` and `OnBeforeIssuedFinChrgMemoHeaderInsert` run.
- **Ledger entries.** Interest, fees and the customer total are posted through temporary `Gen. Journal Line` rows built field by field in each codeunit's `InitGenJnlLine`. They are not built with the sales `CopyFromSalesHeader`, so `OnAfterCopyGenJnlLineFromSalesHeader` never fires for them. The hook is each codeunit's `OnAfterInitGenJnlLine`: on `"Reminder-Issue"` with `(var GenJournalLine; ReminderHeader; var SrcCode; AccNo)`, on `"FinChrgMemo-Issue"` with `(var GenJnlLine; FinChargeMemoHeader; var SrcCode)`.
- **Follow-up.** `OnAfterIssueReminder` and `OnAfterIssueFinChargeMemo` run at the end of issuing. Neither codeunit commits after posting, so these subscribers run inside the issuing transaction. Each codeunit commits earlier only to keep a newly assigned issuing number.

## Best Practice

To show a custom field on issued documents, give it the same field number and type on the source and issued tables; no subscriber is needed. To carry it to customer and G/L entries, add it to `Gen. Journal Line` and set it in the matching `OnAfterInitGenJnlLine`. The standard journal-line events then take it further; see carry sales fields to the customer ledger for the customer-entry hop. A design that already carries a field from sales documents must add these subscribers separately for reminders and finance charge memos.

An error raised in `OnAfterIssueReminder` or `OnAfterIssueFinChargeMemo` undoes the issued document and its entries, unlike `OnAfterPostSalesDoc`, which runs after the commit. Keep external calls out of these subscribers and queue them instead; see OnAfterPostSalesDoc runs after the posting commit for the outbox approach.

See sample: [`carry-reminder-and-finance-charge-fields-when-issuing.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-reminder-and-finance-charge-fields-when-issuing.good.al).

## Anti Pattern

Rely on the sales journal-line subscriber to cover reminder fees and interest, or fill the issued header in `OnAfterIssueReminder` with `Modify`. The first leaves reminder entries blank; the second adds a write that `TransferFields` would have done for free.

See sample: [`carry-reminder-and-finance-charge-fields-when-issuing.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-reminder-and-finance-charge-fields-when-issuing.bad.al).

## References

- [Reminder-Issue](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Reminder/ReminderIssue.Codeunit.al).
- [FinChrgMemo-Issue](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/FinanceCharge/FinChrgMemoIssue.Codeunit.al).

## Examples

- [Good: carry-reminder-and-finance-charge-fields-when-issuing.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-reminder-and-finance-charge-fields-when-issuing.good.al)
- [Bad: carry-reminder-and-finance-charge-fields-when-issuing.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-reminder-and-finance-charge-fields-when-issuing.bad.al)

## Names

- [codeunit 393 "Reminder-Issue"](../../../../objects/codeunit/393.md) (possibly related: a code span names it)
- [codeunit 395 "FinChrgMemo-Issue"](../../../../objects/codeunit/395.md) (possibly related: a code span names it)
- [table 297 "Issued Reminder Header"](../../../../objects/table/297.md) (possibly related: a code span names it)
- [table 298 "Issued Reminder Line"](../../../../objects/table/298.md) (possibly related: a code span names it)
- [table 295 "Reminder Header"](../../../../objects/table/295.md) (possibly related: a code span names it)
- [table 296 "Reminder Line"](../../../../objects/table/296.md) (possibly related: a code span names it)

## Changed by

- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
