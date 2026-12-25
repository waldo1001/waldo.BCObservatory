---
id: topic/business-central/business-functionality/finance/manage-payables/apply-payments-automatically-and-reconci
type: topic
title: Apply payments automatically and reconcile bank accounts
summary: Automatic payment application and bank account reconciliation in Business Central using the Payment Reconciliation Journal. It answers questions about matching bank statement lines to open customer, vendor and bank ledger entries, correcting matches manually, mapping recurring text to accounts, and transferring unapplied differences to an account.
tier: official
language: en
system: finance
review:
  state: reviewed
  by: opus
  at: "2026-11-30T15:08:42.111Z"
  flags: []
generated:
  at: "2026-12-25T00:47:23.464Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: ed8b45c97fc2e9d619837d6a239a9dc1d4993cfb2b6d06d874fb5170575c98c6
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/receivables-apply-payments-auto-reconcile-bank-accounts
    title: Reconcile bank accounts and apply payments
    date: "2026-11-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/receivables-how-reconcile-payments-auto-application
    title: Reconcile payments using automatic application
    date: "2026-11-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/receivables-how-review-apply-payments-auto-application
    title: Review and apply payments manually after automatic application
    date: "2026-11-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/receivables-how-map-text-recurring-payments-accounts-auto-reconcilliation
    title: Setting up Text-to-Account mapping for recurring payments
    date: "2026-11-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/receivables-how-reconcile-payments-cannot-apply-auto
    title: Using the transfer difference to account feature to reconcile payments
    date: "2026-11-16"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/receivables-apply-payments-auto-reconcile-bank-accounts
    - https://learn.microsoft.com/dynamics365/business-central/receivables-how-reconcile-payments-auto-application
    - https://learn.microsoft.com/dynamics365/business-central/receivables-how-review-apply-payments-auto-application
    - https://learn.microsoft.com/dynamics365/business-central/receivables-how-map-text-recurring-payments-accounts-auto-reconcilliation
    - https://learn.microsoft.com/dynamics365/business-central/receivables-how-reconcile-payments-cannot-apply-auto
  objects:
    - object/page/389
    - object/page/1287
    - object/page/1290
    - object/page/1291
    - object/page/1293
    - object/page/1294
  features: []
  topics:
    - topic/business-central/business-functionality/finance/manage-payables
  localizations: []
  videos:
    - video/OvI9jaA1mJY
  posts:
    - post/yzhums-com/65768
  guidelines: []
  changes:
    - change/bcapps/10425
    - change/bcapps/10498
    - change/bcapps/11596
    - change/bcapps/13134
    - change/bcapps/13255
    - change/bcapps/13294
    - change/bcapps/13717
    - change/bcapps/14420
    - change/bcapps/14574
    - change/bcapps/14891
    - change/bcapps/15352
    - change/bcapps/9051
    - change/bcapps/9356
    - change/bcapps/9674
    - change/bcapps/9789
    - change/bcapps/9880
learn_toc_path:
  - Business functionality
  - Finance
  - Manage payables
  - Apply payments automatically and reconcile bank accounts
toc_file: business-central/TOC.md
parent: topic/business-central/business-functionality/finance/manage-payables
children: []
coverage:
  learn: 5
  code: 6
  video: 1
  blog: 1
  guideline: 0
bc_forms:
  - 389
  - 1287
  - 1290
  - 1291
  - 1293
  - 1294
member_hash: 1f0e2b13ddf6488966df4785b764083d12a815179d6db3c4e365b4e8e5e35a1a
narrative: generated
---

# Apply payments automatically and reconcile bank accounts

> Automatic payment application and bank account reconciliation in Business Central using the Payment Reconciliation Journal. It answers questions about matching bank statement lines to open customer, vendor and bank ledger entries, correcting matches manually, mapping recurring text to accounts, and transferring unapplied differences to an account.

Path: [Business functionality](../../../business-functionality.md) > [Finance](../../finance.md) > [Manage payables](../manage-payables.md) > Apply payments automatically and reconcile bank accounts · tier official · system finance · narrative reviewed (checked by Opus)

## Overview

This section explains how to reconcile a bank account and apply payments with the Payment Reconciliation Journal. You import bank statement transactions, for example through a bank feed. The journal matches them by payment text to open customer, vendor and bank account ledger entries. You can review the suggested applications before posting, and you can set up payment application rules for matching.

A good starting point is "Reconcile bank accounts and apply payments", which covers the overall process and setup. Next, "Reconcile payments using automatic application" covers automatic matching and Match Confidence levels. When a match is wrong or a payment must be split across several open entries, use the page on reviewing and applying payments manually. Two more pages cover statement lines that are not applied to open entries. Text-to-Account mapping handles recurring items such as bank fees and interest. Transfer Difference to Account posts an unapplied amount directly to a specified account.

## Key points

- The Payment Reconciliation Journal matches bank statement lines to open customer, vendor and bank account ledger entries using payment text.
- You can import bank statements, including through a bank feed, set up payment application rules, and review changes before posting.
- Each automatic match gets a Match Confidence level.
- On the Payment Application page, Apply Manually corrects a match or splits a payment across several open entries, and Accept Application accepts a match. The page also has the Applied Amount, Match Confidence and Currency Code fields and a Candidate Lookback (Days) setting.
- Text-to-Account mapping posts recurring items such as bank fees and interest to a specified account, with a balancing account, based on text matching. It does not apply them to open entries.
- Transfer Difference to Account handles payments that cannot be applied to customer, vendor or bank ledger entries by posting the unapplied amount directly to an account. It uses the Account Type, Account No., Description and Difference fields.

## Learn pages

- [Reconcile bank accounts and apply payments](https://learn.microsoft.com/dynamics365/business-central/receivables-apply-payments-auto-reconcile-bank-accounts): Outlines tasks to reconcile your bank, receivables, and payables accounts, post cash receipts or expenses, and apply payments automatically.
  - In the observatory: [Page 1252 "Payment Application Rules"](../../../../../objects/page/1252.md), [Page 379 "Bank Acc. Reconciliation"](../../../../../objects/page/379.md)
- [Reconcile payments using automatic application](https://learn.microsoft.com/dynamics365/business-central/receivables-how-reconcile-payments-auto-application): Describes how to reconcile payments using automatic application to apply payments or cash receipts to related open entries.
  - In the observatory: [Page 1252 "Payment Application Rules"](../../../../../objects/page/1252.md), [Page 1282 "Payment Bank Account List"](../../../../../objects/page/1282.md), [Page 1292 "Payment Application"](../../../../../objects/page/1292.md), [Page 1298 "Bank Statement Filter"](../../../../../objects/page/1298.md), [Report 1407 "Bank Account Statement"](../../../../../objects/report/1407.md)
- [Review and apply payments manually after automatic application](https://learn.microsoft.com/dynamics365/business-central/receivables-how-review-apply-payments-auto-application): After payments are applied automatically, you can review all the entries for a payment and manually reapply those that were applied incorrectly.
  - In the observatory: [Page 1253 "Payment Application Settings"](../../../../../objects/page/1253.md), [Page 1292 "Payment Application"](../../../../../objects/page/1292.md), [Page 25 "Customer Ledger Entries"](../../../../../objects/page/25.md), [Page 29 "Vendor Ledger Entries"](../../../../../objects/page/29.md)
- [Setting up Text-to-Account mapping for recurring payments](https://learn.microsoft.com/dynamics365/business-central/receivables-how-map-text-recurring-payments-accounts-auto-reconcilliation): Link text on payments with specific accounts, so that payments are posted to the accounts when you post the payment reconciliation journal.
  - In the observatory: [Page 1251 "Text-to-Account Mapping"](../../../../../objects/page/1251.md)
- [Using the transfer difference to account feature to reconcile payments](https://learn.microsoft.com/dynamics365/business-central/receivables-how-reconcile-payments-cannot-apply-auto): Describes how to process payments that can't be applied to a document, for example, when an exchange rate causes amounts to differ.
  - In the observatory: [Page 1297 "Transfer Difference to Account"](../../../../../objects/page/1297.md)

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10425 [master] Remittance Advice Report (ID 10083) prints Amount Due = 0 when using Suggest Vendor Payments with Summarize Per Vendor](../../../../../changes/bcapps/10425.md) (code change): "Remittance Advice Report correctly displays the Amount Due field"
- [#10498 [Pmt. Recon. Journal] Optimize opening of the Payment Application screen](../../../../../changes/bcapps/10498.md) (code change): "Payment application screen opening is optimized by adding a date filter"
- [#11596 [Main]Customer Direct Debit Payment Slip – SEPA File Generation Fails and Credit Memo Is Processed Incorrectly When Invoice and Credit Memo Exist for the Same Customer in the French version.](../../../../../changes/bcapps/11596.md) (code change): "Fixes SEPA Direct Debit export and customer payment slip posting"
- [#13134 [main] Bug 656172 Payment Slips Summarized by Due Date are not aggregating correlative in the French version.](../../../../../changes/bcapps/13134.md) (code change): "Suggest Cust. Payments and Suggest Vend. Payments reports now aggregate"
- [#13255 [Main]-Exporting vendor remittance gets stuck when a payment jour nal is sorted by Document No.](../../../../../changes/bcapps/13255.md) (code change): "Fixed vendor remittance export hanging when a payment journal is sorted"
- [#13294 [29.x]-Exporting vendor remittance gets stuck when a payment jour nal is sorted by Document No.](../../../../../changes/bcapps/13294.md) (code change): "Exporting vendor remittance gets stuck when a payment journal is sorted"
- [#13717 [Main]- Export Electronic Payments: one vendor's missing email can clear another vendor's Document No.](../../../../../changes/bcapps/13717.md) (code change): "Export Electronic Payments: one vendor's missing email can clear another vendor's Document No"
- [#14420 [Main]-Export Electronic Payments: one vendor's missing email can clear another vendor's Document No.](../../../../../changes/bcapps/14420.md) (code change): "exporting electronic payments could incorrectly clear one vendor's Document No."
- [#14574 [Main]ERM Purchase Payables.UnreliazedGainLossEntrieAreClearWhenUsingMultiplePostingGroups fails (G/L account not balanced)- #13241](../../../../../changes/bcapps/14574.md) (code change): "payment and invoice used different vendor posting groups"
- [#14891 Bank: Keep automatic matches when Apply Automatically runs again](../../../../../changes/bcapps/14891.md) (code change): "Automatic bank payment matching now deletes previous journal applications"
- [#15352 [master] Financial void of a check posted with an alternative customer/employee posting group posts to the posting group of the customer/employee card](../../../../../changes/bcapps/15352.md) (code change): "Fixed check void posting to use the posting group from the original check"
- [#9051 [639592][ALAppExtensions #30277][Event Request] Codeunit 426 "Payment Tolerance Management" OnPmtTolGenJnlOnAfterCheckConditions](../../../../../changes/bcapps/9051.md) (code change): "Codeunit 426 Payment Tolerance Management exposes event allowing subscribers to modify general journal lines"
- [#9356 [Main]-Payment XML file generated from EB Payment Journal upon selecting "FCY Symbol" includes currency text](../../../../../changes/bcapps/9356.md) (code change): "Payment XML files exported from EB Payment Journal now correctly exclude currency text"
- [#9674 Fix missing table permissions on Stale Check action in Check Management Subscriber](../../../../../changes/bcapps/9674.md) (code change): "Stale Check action was failing due to missing Modify permissions"
- [#9789 [Main]-Payment discount tolerance is doubled when posting a vendor payment](../../../../../changes/bcapps/9789.md) (code change): "payment discount tolerance was calculated twice for vendor payments"
- [#9880 [Bug Fix] #620132: Prevent IRS 1099 data on vendor ledger entries of non-1099 vendors](../../../../../changes/bcapps/9880.md) (code change): "Prevent IRS 1099 data on vendor ledger entries of non-1099 vendors"
- [Dynamics 365 Business Central: A simple Date Formula testing tool](../../../../../posts/yzhums-com/65768.md) (community post): "Date Formula testing tool for Dynamics 365 Business Central helps developers test payment due date"
- [What's New: Payables Agent (2026 release wave 1)](../../../../../videos/OvI9jaA1mJY.md) (video): "Invoice matching; E-documents; Inbound e-documents list enhancements"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 389 "Bank Account Statement List"](../../../../../objects/page/389.md) · on [Table 275 "Bank Account Statement"](../../../../../objects/table/275.md)
- [Page 1287 "Payment Application Review"](../../../../../objects/page/1287.md) · on [Table 274 "Bank Acc. Reconciliation Line"](../../../../../objects/table/274.md)
- [Page 1290 "Payment Reconciliation Journal"](../../../../../objects/page/1290.md) · on [Table 274 "Bank Acc. Reconciliation Line"](../../../../../objects/table/274.md)
- [Page 1291 "Pmt. Recon. Journal Overview"](../../../../../objects/page/1291.md) · captioned "Payment Reconciliation Journal Overview" · on [Table 274 "Bank Acc. Reconciliation Line"](../../../../../objects/table/274.md)
- [Page 1293 "Pmt. Rec. Journals Overview"](../../../../../objects/page/1293.md) · captioned "Unprocessed Payments" · on [Table 273 "Bank Acc. Reconciliation"](../../../../../objects/table/273.md)
- [Page 1294 "Pmt. Reconciliation Journals"](../../../../../objects/page/1294.md) · captioned "Payment Reconciliation Journals" · on [Table 273 "Bank Acc. Reconciliation"](../../../../../objects/table/273.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
