---
id: topic/business-central/business-functionality/finance/reconcile-bank-accounts
type: topic
title: Reconcile bank accounts
summary: "Bank account reconciliation in Business Central: setting up bank accounts, importing statements, matching entries automatically or manually, applying payments, using Copilot, posting deposits, transferring funds, and reviewing posted reconciliations. It answers how-to questions on each of these tasks."
tier: official
language: en
system: finance
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-29T01:10:26.683Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 29628ddad712e59821355122118ed98afa881f2ab0e8b50e5a9be47791b653d0
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/bank-create-bank-deposits
    title: Create bank deposits
    date: "2024-09-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/bank-manage-bank-accounts
    title: Manage bank accounts
    date: "2024-07-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately
    title: Reconcile bank accounts
    date: "2026-12-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/receivables-apply-payments-auto-reconcile-bank-accounts
    title: Reconcile bank accounts and apply payments
    date: "2026-11-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/bank-reconciliation-with-copilot
    title: Reconcile bank accounts with Copilot (preview)
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/bank-review-posted-reconciliations
    title: Review and analyze posted bank reconciliations
    date: "2026-10-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/bank-how-transfer-bank-funds
    title: Transfer bank funds
    date: "2024-07-25"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/bank-create-bank-deposits
    - https://learn.microsoft.com/dynamics365/business-central/bank-manage-bank-accounts
    - https://learn.microsoft.com/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately
    - https://learn.microsoft.com/dynamics365/business-central/receivables-apply-payments-auto-reconcile-bank-accounts
    - https://learn.microsoft.com/dynamics365/business-central/bank-reconciliation-with-copilot
    - https://learn.microsoft.com/dynamics365/business-central/bank-review-posted-reconciliations
    - https://learn.microsoft.com/dynamics365/business-central/bank-how-transfer-bank-funds
  objects:
    - object/page/39
    - object/page/165
    - object/page/377
    - object/page/378
    - object/page/383
    - object/page/389
    - object/page/1284
    - object/page/1290
    - object/page/1291
    - object/page/1293
    - object/page/1294
    - object/page/1690
  features: []
  topics:
    - topic/business-central/business-functionality/finance
  localizations: []
  videos:
    - video/rTI5doKYr1M
  posts: []
  guidelines: []
  changes:
    - change/bcapps/10630
    - change/bcapps/11055
    - change/bcapps/11056
    - change/bcapps/15500
    - change/bcquality/299
learn_toc_path:
  - Business functionality
  - Finance
  - Reconcile bank accounts
toc_file: business-central/TOC.md
parent: topic/business-central/business-functionality/finance
children: []
coverage:
  learn: 7
  code: 12
  video: 1
  blog: 0
  guideline: 0
bc_forms:
  - 39
  - 165
  - 377
  - 378
  - 383
  - 389
  - 1284
  - 1290
  - 1291
  - 1293
  - 1294
  - 1407
  - 1690
  - 10140
  - 10141
  - 10143
  - 10144
  - 10146
  - 10147
  - 10148
  - 36646
member_hash: 7b2d91029f26d165b74445d585f8e222d14c6248f1a88588662fd7ea5ca03d96
narrative: generated
---

# Reconcile bank accounts

> Bank account reconciliation in Business Central: setting up bank accounts, importing statements, matching entries automatically or manually, applying payments, using Copilot, posting deposits, transferring funds, and reviewing posted reconciliations. It answers how-to questions on each of these tasks.

Path: [Business functionality](../../business-functionality.md) > [Finance](../finance.md) > Reconcile bank accounts · tier official · system finance · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers keeping Business Central bank accounts in line with the bank's records. It starts with managing and setting up bank accounts, then moves to the regular reconciliation work: importing a bank statement, matching lines to bank account entries, and posting the result. This helps find missing payments and bookkeeping errors.

Two reconciliation routes are described. The Bank Acc. Reconciliation page handles automatic and manual matching. The Payment Reconciliation Journal matches payment text to open customer or vendor ledger entries and applies payments, with rules you can set up. A Copilot-assisted option (preview) adds AI matching and suggested G/L accounts on top of the automatch operation.

Related pages cover creating bank deposits, transferring funds between bank accounts in the same or different currencies, and reviewing posted reconciliations for period-end checks and audits. Start with "Manage bank accounts" for the overall flow, then "Reconcile bank accounts" for the core procedure.

## Key points

- The Bank Acc. Reconciliation page compares bank account entries with bank statements, using Import Bank Statement, Suggest Lines, Match Automatically, and manual matching, then posting.
- The Payment Reconciliation Journal matches payment text to open customer or vendor ledger entries, lets you review changes before posting, and supports payment application rules and bank feed setup.
- Reconcile with Copilot (preview, listed under 2025 release wave 1 and 2) proposes matches and suggests G/L accounts for unmatched transactions. It supplements auto-match and has a Post if fully applied option.
- Copilot match proposals can be reviewed and saved before posting.
- The Bank Deposits page registers cash deposits as one document, from sales, customer payments, or vendor refunds. It supports lump sum or individual line posting (2022 release wave 1).
- Bank deposit setup involves number series, general journal templates, and dimension handling. Multiple check application is supported.
- Funds transfers between bank accounts use the General Journals page and support same or different currency codes with exchange rate adjustments.
- Posted reconciliations can be reviewed on Bank Account Statement pages and reports. This lets you verify balances, investigate matched transactions, use analysis mode, filter and group statements, and print or save them.

## Learn pages

- [Create bank deposits](https://learn.microsoft.com/dynamics365/business-central/bank-create-bank-deposits): You can make deposits to maintain a transaction record that contains information that can be applied to outstanding invoices and credit memos.
  - In the observatory: [Page 101 "General Journal Templates"](../../../../objects/page/101.md), [Page 116 "G/L Registers"](../../../../objects/page/116.md), [Page 1692 "Bank Deposits"](../../../../objects/page/1692.md), [Page 232 "Apply Customer Entries"](../../../../objects/page/232.md), [Page 459 "Sales & Receivables Setup"](../../../../objects/page/459.md), [Page 543 "Default Dimension Priorities"](../../../../objects/page/543.md)
- [Manage bank accounts](https://learn.microsoft.com/dynamics365/business-central/bank-manage-bank-accounts): You must regularly reconcile bank ledger entries with the related bank transactions in your bank accounts.
  - In the observatory: [Page 1290 "Payment Reconciliation Journal"](../../../../objects/page/1290.md), [Page 379 "Bank Acc. Reconciliation"](../../../../objects/page/379.md)
- [Reconcile bank accounts](https://learn.microsoft.com/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately): Learn how to reconcile transactions in Business Central with transactions in statements from your bank.
  - In the observatory: [Page 118 "General Ledger Setup"](../../../../objects/page/118.md), [Page 1290 "Payment Reconciliation Journal"](../../../../objects/page/1290.md), [Page 379 "Bank Acc. Reconciliation"](../../../../objects/page/379.md), [Page 389 "Bank Account Statement List"](../../../../objects/page/389.md), [Report 1407 "Bank Account Statement"](../../../../objects/report/1407.md)
- [Reconcile bank accounts and apply payments](https://learn.microsoft.com/dynamics365/business-central/receivables-apply-payments-auto-reconcile-bank-accounts): Outlines tasks to reconcile your bank, receivables, and payables accounts, post cash receipts or expenses, and apply payments automatically.
  - In the observatory: [Page 1252 "Payment Application Rules"](../../../../objects/page/1252.md), [Page 379 "Bank Acc. Reconciliation"](../../../../objects/page/379.md)
- [Reconcile bank accounts with Copilot (preview)](https://learn.microsoft.com/dynamics365/business-central/bank-reconciliation-with-copilot): Learn how to use Copilot to reconcile bank accounts in Business Central.
  - In the observatory: [Page 1251 "Text-to-Account Mapping"](../../../../objects/page/1251.md), [Page 379 "Bank Acc. Reconciliation"](../../../../objects/page/379.md)
- [Review and analyze posted bank reconciliations](https://learn.microsoft.com/dynamics365/business-central/bank-review-posted-reconciliations): Learn how to review posted bank reconciliations, compare statement history, and save a detailed report for period-end reviews and audit evidence.
  - In the observatory: [Page 379 "Bank Acc. Reconciliation"](../../../../objects/page/379.md), [Report 1407 "Bank Account Statement"](../../../../objects/report/1407.md)
- [Transfer bank funds](https://learn.microsoft.com/dynamics365/business-central/bank-how-transfer-bank-funds): You can transfer amounts from one bank account to another, including different currencies, by posting the transaction in the general journal.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10630 Extend OnBeforeCheckBankAcc to skip specific bank reversal checks](../../../../changes/bcapps/10630.md) (code change): "skip specific bank reversal checks when reversing bank account ledger entries"
- [#11055 Allow bank rec. duplicated transactions surfaced in UI](../../../../changes/bcapps/11055.md) (code change): "Bank reconciliation now exposes UI controls to allow users to process duplicate transactions"
- [#11056 29.x: Allow bank rec. duplicated transactions surfaced in UI](../../../../changes/bcapps/11056.md) (code change): "Bank Acc. Reconciliation and Payment Reconciliation Journal pages now expose an existing option to allow duplicated transactions"
- [#15500 [Yodlee] Harden session setup](../../../../changes/bcapps/15500.md) (code change): "Envestnet Yodlee Bank Feeds session handling has been moved to isolated storage"
- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md) (code change): "Covers cash receipt and bank reconciliation line field mapping to ledger entries"
- [Dear Microsoft, all I want for Business Central is this :)](../../../../videos/rTI5doKYr1M.md) (video): "Bank integration; Config packages"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 39 "General Journal"](../../../../objects/page/39.md) · captioned "General Journals" · on [Table 81 "Gen. Journal Line"](../../../../objects/table/81.md)
- [Page 165 "Bank Acc. Ledg. Entr. Preview"](../../../../objects/page/165.md) · on [Table 271 "Bank Account Ledger Entry"](../../../../objects/table/271.md)
- [Page 377 "Bank Account Balance"](../../../../objects/page/377.md) · on [Table 270 "Bank Account"](../../../../objects/table/270.md)
- [Page 378 "Bank Account Balance Lines"](../../../../objects/page/378.md) · captioned "Lines" · on [Table 929 "Bank Account Balance Buffer"](../../../../objects/table/929.md)
- [Page 383 "Bank Account Statement"](../../../../objects/page/383.md) · on [Table 275 "Bank Account Statement"](../../../../objects/table/275.md)
- [Page 389 "Bank Account Statement List"](../../../../objects/page/389.md) · on [Table 275 "Bank Account Statement"](../../../../objects/table/275.md)
- [Page 1284 "Outstanding Bank Transactions"](../../../../objects/page/1284.md) · on [Table 1284 "Outstanding Bank Transaction"](../../../../objects/table/1284.md)
- [Page 1290 "Payment Reconciliation Journal"](../../../../objects/page/1290.md) · on [Table 274 "Bank Acc. Reconciliation Line"](../../../../objects/table/274.md)
- [Page 1291 "Pmt. Recon. Journal Overview"](../../../../objects/page/1291.md) · captioned "Payment Reconciliation Journal Overview" · on [Table 274 "Bank Acc. Reconciliation Line"](../../../../objects/table/274.md)
- [Page 1293 "Pmt. Rec. Journals Overview"](../../../../objects/page/1293.md) · captioned "Unprocessed Payments" · on [Table 273 "Bank Acc. Reconciliation"](../../../../objects/table/273.md)
- [Page 1294 "Pmt. Reconciliation Journals"](../../../../objects/page/1294.md) · captioned "Payment Reconciliation Journals" · on [Table 273 "Bank Acc. Reconciliation"](../../../../objects/table/273.md)
- [Page 1690 "Bank Deposit"](../../../../objects/page/1690.md) · on [Table 1690 "Bank Deposit Header"](../../../../objects/table/1690.md)

Learn also names 9 objects with no object page: page/1407, page/10140, page/10141, page/10143, page/10144, page/10146, page/10147, page/10148, page/36646.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
