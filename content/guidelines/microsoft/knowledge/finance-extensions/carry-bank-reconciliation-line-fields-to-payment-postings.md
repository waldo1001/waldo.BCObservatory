---
id: guideline/microsoft/knowledge/finance-extensions/carry-bank-reconciliation-line-fields-to-payment-postings
type: guideline
title: Carry bank reconciliation line fields to payment postings and posted statements
summary: '"Bank Acc. Reconciliation Post" (370) handles two different stages for a Bank Acc. Reconciliation Line:'
tier: official
language: en
tags:
  - bank-acc-reconciliation
  - payment-reconciliation-journal
  - bank-acc-reconciliation-post
  - posted-payment-recon-line
  - bank-account-statement
  - onpostpaymentapplicationsonafterinitgenjnlline
  - onafterfinalizepost
  - match-bank-payments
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
  input_hash: c0f64ef805d15ddfacab37d6e770911d50237f54
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-bank-reconciliation-line-fields-to-payment-postings.md
    title: "microsoft/BCQuality: Carry bank reconciliation line fields to payment postings and posted statements"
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
    - to: object/codeunit/370
      title: codeunit 370 "Bank Acc. Reconciliation Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/274
      title: table 274 "Bank Acc. Reconciliation Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/276
      title: table 276 "Bank Account Statement Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1295
      title: table 1295 "Posted Payment Recon. Hdr"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1296
      title: table 1296 "Posted Payment Recon. Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1255
      title: codeunit 1255 "Match Bank Payments"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/carry-bank-reconciliation-line-fields-to-payment-postings.md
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
  - OnAfterFinalizePost
  - FinalizePost
  - OnBeforeFinalizePost
  - OnPostPaymentApplicationsOnAfterInitGenJnlLine
  - IsHandled
  - OnInitCustomerLedgerEntriesMatchingBufferSetFilter
  - OnInitVendorLedgerEntriesMatchingBufferSetFilter
---

# Carry bank reconciliation line fields to payment postings and posted statements

> "Bank Acc. Reconciliation Post" (370) handles two different stages for a Bank Acc. Reconciliation Line:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-bank-reconciliation-line-fields-to-payment-postings.md) · microsoft layer · finance-extensions · BC all · tier official · derived

## Description

`"Bank Acc. Reconciliation Post"` (370) handles two different stages for a `Bank Acc. Reconciliation Line`:

- **Payment application.** For a payment reconciliation journal, each applied line becomes a `Gen. Journal Line` that the codeunit builds field by field, then posts with `"Gen. Jnl.-Post Line".RunWithCheck`. After the standard fields are set and before the amounts and applications, it raises `OnPostPaymentApplicationsOnAfterInitGenJnlLine(var GenJournalLine; BankAccReconciliationLine; var IsApplied; var AppliedAmount; var PaymentLineAmount; var IsHandled)`.
- **History.** The statement and its lines are copied with `TransferFields` into `Bank Account Statement` and `Bank Account Statement Line`, or into `Posted Payment Recon. Hdr` and `Posted Payment Recon. Line` for payment reconciliation journals.

The commit order differs from document posting. `OnAfterFinalizePost` runs at the end of `FinalizePost`, before the codeunit's `Commit()`, so an error there rolls back the whole reconciliation posting. `FinalizePost` exits at once in posting preview, so neither `OnBeforeFinalizePost` nor `OnAfterFinalizePost` runs during preview.

## Best Practice

To carry a custom line field to the customer, vendor or bank ledger entries created by payment application, add it to `Gen. Journal Line` and set it in `OnPostPaymentApplicationsOnAfterInitGenJnlLine`, leaving `IsHandled` false. From there the standard journal-line events take it to the entries; see [carry Gen. Journal Line fields to G/L, VAT and bank entries](carry-gen-journal-line-fields-to-gl-vat-and-bank-entries.md). To keep the value in the posted statement or posted payment reconciliation, mirror the field with the same number and type on those tables, as for any `TransferFields` target.

To change which open entries automatic matching considers, use the filter events of `"Match Bank Payments"` (1255), such as `OnInitCustomerLedgerEntriesMatchingBufferSetFilter` and `OnInitVendorLedgerEntriesMatchingBufferSetFilter`, rather than a copy of the matching codeunit. Applications themselves go through the standard application path; see [apply ledger entries through application codeunits](../finance/apply-ledger-entries-through-application-codeunits.md).

See sample: [`carry-bank-reconciliation-line-fields-to-payment-postings.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-bank-reconciliation-line-fields-to-payment-postings.good.al).

## Anti Pattern

Set `IsHandled` to true in `OnPostPaymentApplicationsOnAfterInitGenJnlLine` to add one field, which skips the standard application and posting of that line. Or modify the posted bank, customer or vendor ledger entries in `OnAfterFinalizePost`; the entries are outputs of posting, see [do not modify or delete posted ledger entries](../finance/do-not-modify-or-delete-posted-ledger-entries.md).

See sample: [`carry-bank-reconciliation-line-fields-to-payment-postings.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-bank-reconciliation-line-fields-to-payment-postings.bad.al).

## References

- [Bank Acc. Reconciliation Post, payment application and finalize](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Bank/Reconciliation/BankAccReconciliationPost.Codeunit.al).
- [Match Bank Payments, matching buffer filters](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Bank/Reconciliation/MatchBankPayments.Codeunit.al).

## Examples

- [Good: carry-bank-reconciliation-line-fields-to-payment-postings.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-bank-reconciliation-line-fields-to-payment-postings.good.al)
- [Bad: carry-bank-reconciliation-line-fields-to-payment-postings.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-bank-reconciliation-line-fields-to-payment-postings.bad.al)

## Names

- [codeunit 370 "Bank Acc. Reconciliation Post"](../../../../objects/codeunit/370.md) (possibly related: a code span names it)
- [table 274 "Bank Acc. Reconciliation Line"](../../../../objects/table/274.md) (possibly related: a code span names it)
- [table 276 "Bank Account Statement Line"](../../../../objects/table/276.md) (possibly related: a code span names it)
- [table 1295 "Posted Payment Recon. Hdr"](../../../../objects/table/1295.md) (possibly related: a code span names it)
- [table 1296 "Posted Payment Recon. Line"](../../../../objects/table/1296.md) (possibly related: a code span names it)
- [codeunit 1255 "Match Bank Payments"](../../../../objects/codeunit/1255.md) (possibly related: a code span names it)

## Changed by

- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
