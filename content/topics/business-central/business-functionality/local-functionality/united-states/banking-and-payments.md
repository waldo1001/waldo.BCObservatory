---
id: topic/business-central/business-functionality/local-functionality/united-states/banking-and-payments
type: topic
title: Banking & payments
summary: "Banking and payments under the United States local functionality in Business Central: creating deposits that consolidate customer payments, reconciling bank accounts with the Bank Rec. Worksheet, and exporting vendor payment files through AMC Banking 365 Fundamentals (US) or SEPA Credit Transfer (EU). Use it for setup and how-to questions on these bank tasks."
tier: official
language: en
system: localization
review:
  state: reviewed
  by: opus
  at: "2026-11-30T15:08:42.210Z"
  flags: []
generated:
  at: "2026-11-30T15:09:09.787Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 24e90a339270996ab9bd5920b18ff10b36be47c3c90a15c5b8af5dab3103919e
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/UnitedStates/how-to-create-deposits
    title: Create deposits [US]
    date: "2026-10-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/finance-make-payments-with-bank-data-conversion-service-or-sepa-credit-transfer
    title: Make payments with AMC banking (US) or SEPA credit transfer (EU)
    date: "2026-09-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/UnitedStates/how-to-reconcile-bank-accounts
    title: Reconciling Bank Accounts [US]
    date: "2026-10-26"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/UnitedStates/how-to-create-deposits
    - https://learn.microsoft.com/dynamics365/business-central/finance-make-payments-with-bank-data-conversion-service-or-sepa-credit-transfer
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/UnitedStates/how-to-reconcile-bank-accounts
  objects:
    - object/page/256
    - object/page/389
    - object/page/1205
    - object/page/1206
    - object/page/1209
    - object/page/1692
  features: []
  topics:
    - topic/business-central/business-functionality/local-functionality/united-states
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Business functionality
  - Local functionality
  - United States
  - Banking & payments
toc_file: business-central/TOC.md
parent: topic/business-central/business-functionality/local-functionality/united-states
children: []
coverage:
  learn: 3
  code: 6
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 256
  - 389
  - 1205
  - 1206
  - 1209
  - 1692
  - 10120
  - 10121
  - 10122
  - 10123
  - 10124
  - 10125
  - 10126
  - 10127
  - 10128
  - 10129
  - 10130
  - 10131
  - 10133
  - 10134
  - 10140
  - 10141
  - 10143
  - 10144
  - 10146
  - 10147
  - 10148
  - 10810
  - 10811
  - 36646
member_hash: d6b84663b8ceb3c23cc7f2cf07c43ddf585af438f66f119b79004d9d12ba7ebb
narrative: generated
---

# Banking & payments

> Banking and payments under the United States local functionality in Business Central: creating deposits that consolidate customer payments, reconciling bank accounts with the Bank Rec. Worksheet, and exporting vendor payment files through AMC Banking 365 Fundamentals (US) or SEPA Credit Transfer (EU). Use it for setup and how-to questions on these bank tasks.

Path: [Business functionality](../../../business-functionality.md) > [Local functionality](../../local-functionality.md) > [United States](../united-states.md) > Banking & payments · tier official · system localization · narrative reviewed (checked by Opus)

## Overview

This section covers three banking tasks listed under the United States local functionality. Deposits let you consolidate customer payments into a bank deposit. Bank reconciliation uses the Bank Rec. Worksheet page to compare bank account ledger entries with bank statements. Payments cover exporting vendor payment files, either through the AMC Banking 365 Fundamentals extension (US) or in SEPA Credit Transfer format (EU).

The pages are independent and have no subtopics. One way to move through them: group incoming customer payments into deposits, pay vendors through electronic payment files, then reconcile the bank account against the statement.

Start with "Create deposits [US]" for incoming payments, "Make payments with AMC banking (US) or SEPA credit transfer (EU)" for outgoing vendor payments, and "Reconciling Bank Accounts [US]" for matching ledger entries to bank statements.

## Key points

- Deposits consolidate customer payments into a bank deposit in the US localization.
- Bank reconciliation in the US version uses the Bank Rec. Worksheet page.
- The worksheet matches bank account ledger entries with bank statements and marks cleared transactions.
- You can post reconciliation adjustments, view posted reconciliations, and print test reports.
- Vendor payments can be exported as SEPA Credit Transfer files (EU) or sent through the AMC Banking 365 Fundamentals extension (US).
- AMC Banking 365 Fundamentals supports electronic bank transfers and bank data conversion.
- The payment page also covers electronic funds transfer (EFT) and credit transfer message numbers.
- The reconciliation page is tagged with the 2023 release wave 2 version.

## Learn pages

- [Create deposits [US]](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/UnitedStates/how-to-create-deposits): You can make deposits to maintain a transaction record. This record contains information that can be applied to outstanding invoices and credit memos in the US version.
- [Make payments with AMC banking (US) or SEPA credit transfer (EU)](https://learn.microsoft.com/dynamics365/business-central/finance-make-payments-with-bank-data-conversion-service-or-sepa-credit-transfer): Process vendor payments by exporting an EFT or SEPA file from the payment journal after you review the batch total and validate the payment lines.
  - In the observatory: [Page 1227 "Pmt. Export Line Definitions"](../../../../../objects/page/1227.md), [Page 251 "General Journal Batches"](../../../../../objects/page/251.md), [Page 35603 "Vendors (RU)"](../../../../../objects/page/35603-ru.md), [Page 35630 "Bank Accounts (RU)"](../../../../../objects/page/35630-ru.md), [Page 427 "Payment Methods"](../../../../../objects/page/427.md)
- [Reconciling Bank Accounts [US]](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/UnitedStates/how-to-reconcile-bank-accounts): This article describes how to reconcile bank account ledger entries with bank statements in the North American version.
  - In the observatory: [Table 17 "G/L Entry"](../../../../../objects/table/17.md)

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 256 "Payment Journal"](../../../../../objects/page/256.md) · captioned "Payment Journals" · on [Table 81 "Gen. Journal Line"](../../../../../objects/table/81.md)
- [Page 389 "Bank Account Statement List"](../../../../../objects/page/389.md) · on [Table 275 "Bank Account Statement"](../../../../../objects/table/275.md)
- [Page 1205 "Credit Transfer Registers"](../../../../../objects/page/1205.md) · on [Table 1205 "Credit Transfer Register"](../../../../../objects/table/1205.md)
- [Page 1206 "Credit Transfer Reg. Entries"](../../../../../objects/page/1206.md) · on [Table 1206 "Credit Transfer Entry"](../../../../../objects/table/1206.md)
- [Page 1209 "Credit Trans Re-export History"](../../../../../objects/page/1209.md) · on [Table 1209 "Credit Trans Re-export History"](../../../../../objects/table/1209.md)
- [Page 1692 "Bank Deposits"](../../../../../objects/page/1692.md) · on [Table 1690 "Bank Deposit Header"](../../../../../objects/table/1690.md)

Learn also names 24 objects with no object page: page/10120, page/10121, page/10122, page/10123, page/10124, page/10125, page/10126, page/10127, page/10128, page/10129, page/10130, page/10131, page/10133, page/10134, page/10140, page/10141, page/10143, page/10144, page/10146, page/10147, page/10148, page/10810, page/10811, page/36646.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
