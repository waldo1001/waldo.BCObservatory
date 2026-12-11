---
id: guideline/microsoft/knowledge/finance-extensions/carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries
type: guideline
title: Carry cash receipt fields to customer and detailed ledger entries
summary: A cash receipt journal line is a Gen. Journal Line. Gen. Jnl.-Post Line builds the Cust. Ledger Entry with CopyFromGenJnlLine, so OnAfterCopyCustLedgerEntryFromGenJnlLine carries a custom field to the payment entry.
tier: official
language: en
tags:
  - cash-receipt-journal
  - cust-ledger-entry
  - detailed-cust-ledg-entry
  - cv-ledger-entry-buffer
  - onbeforeinsertdtldcustledgentry
  - onaftercopygenjnllinefromcustledgentry
  - custentry-apply-posted-entries
  - applies-to-id
  - application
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
  input_hash: a5d2ba1c143759e32a001cf86c7d1a882be17430
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries.md
    title: "microsoft/BCQuality: Carry cash receipt fields to customer and detailed ledger entries"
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
    - to: object/codeunit/12
      title: codeunit 12 "Gen. Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/382
      title: table 382 "CV Ledger Entry Buffer"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/379
      title: table 379 "Detailed Cust. Ledg. Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/383
      title: table 383 "Detailed CV Ledg. Entry Buffer"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/226
      title: codeunit 226 "CustEntry-Apply Posted Entries"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries.md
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
  - CopyFromGenJnlLine
  - OnAfterCopyCustLedgerEntryFromGenJnlLine
  - TransferFields
  - InsertDtldCustLedgEntry
  - GenJournalLine
  - CopyCustLedgEntry
  - OnAfterCopyGenJnlLineFromCustLedgEntry
  - InsertDtldCustLedgEntryUnapply
  - OnBeforeInsertDtldCustLedgEntry
---

# Carry cash receipt fields to customer and detailed ledger entries

> A cash receipt journal line is a Gen. Journal Line. Gen. Jnl.-Post Line builds the Cust. Ledger Entry with CopyFromGenJnlLine, so OnAfterCopyCustLedgerEntryFromGenJnlLine carries a custom field to the payment entry.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries.md) · microsoft layer · finance-extensions · BC all · tier official · derived

## Description

A cash receipt journal line is a `Gen. Journal Line`. `Gen. Jnl.-Post Line` builds the `Cust. Ledger Entry` with `CopyFromGenJnlLine`, so `OnAfterCopyCustLedgerEntryFromGenJnlLine` carries a custom field to the payment entry. Application then passes the entry through `CV Ledger Entry Buffer` and back with `TransferFields`. A field that exists only on `Cust. Ledger Entry` keeps its value, because `TransferFields` leaves fields that the source does not have untouched.

`Detailed Cust. Ledg. Entry` is not built from the journal line. `InsertDtldCustLedgEntry` fills it with `TransferFields` from `Detailed CV Ledg. Entry Buffer`, then raises `OnBeforeInsertDtldCustLedgEntry(var DtldCustLedgEntry; GenJournalLine; DtldCVLedgEntryBuffer; GLRegister)`. That `GenJournalLine` is the line being posted. When a payment with `Applies-to ID` closes invoices, the application rows of the invoice entries get the payment's journal line too.

Applying posted entries later works differently. `"CustEntry-Apply Posted Entries"` creates a new journal line with `Init` and fills it from the applying entry with `CopyCustLedgEntry`, which raises `OnAfterCopyGenJnlLineFromCustLedgEntry`. Unapply uses `CopyCustLedgEntry` too, but `InsertDtldCustLedgEntryUnapply` copies the reversing detailed entry from the original one with a record assignment.

## Best Practice

Store the field on `Cust. Ledger Entry` and set it in `OnAfterCopyCustLedgerEntryFromGenJnlLine`; see carry sales fields to the customer ledger. Detailed entries point to their entry through `Cust. Ledger Entry No.`, so reports can read the value there.

If the field must be on the detailed entry, set it in `OnBeforeInsertDtldCustLedgEntry` from the customer entry the row belongs to. `DtldCVLedgEntryBuffer."CV Ledger Entry No."` names that entry, and it is already inserted when the event runs. To give application postings a value, set it on the new journal line in `OnAfterCopyGenJnlLineFromCustLedgEntry`. The G/L entries of that posting then get it through the usual journal-line events.

Change application only through the application codeunits; see [apply and unapply entries through the application workflow](../finance/apply-ledger-entries-through-application-codeunits.md).

See sample: [`carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries.good.al).

## Anti Pattern

Copy `GenJournalLine."<field>"` to every detailed entry in `OnBeforeInsertDtldCustLedgEntry`. Application rows on invoice entries then show the payment's value. Rows posted from the Apply Customer Entries page get a blank value, because that journal line was created with `Init`. Writing the field on closed invoice entries with `Modify` after posting is also wrong; see [do not modify or delete posted ledger entries](../finance/do-not-modify-or-delete-posted-ledger-entries.md).

See sample: [`carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries.bad.al).

## References

- [Gen. Jnl.-Post Line, PostCust and InsertDtldCustLedgEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Posting/GenJnlPostLine.Codeunit.al).
- [Cust. Ledger Entry, CopyFromGenJnlLine and CopyFromCVLedgEntryBuffer](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Receivables/CustLedgerEntry.Table.al).
- [CustEntry-Apply Posted Entries](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Receivables/CustEntryApplyPostedEntries.Codeunit.al).
- [Gen. Journal Line, CopyCustLedgEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Journal/GenJournalLine.Table.al).

## Examples

- [Good: carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries.good.al)
- [Bad: carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries.bad.al)

## Names

- [codeunit 12 "Gen. Jnl.-Post Line"](../../../../objects/codeunit/12.md) (possibly related: a code span names it)
- [table 382 "CV Ledger Entry Buffer"](../../../../objects/table/382.md) (possibly related: a code span names it)
- [table 379 "Detailed Cust. Ledg. Entry"](../../../../objects/table/379.md) (possibly related: a code span names it)
- [table 383 "Detailed CV Ledg. Entry Buffer"](../../../../objects/table/383.md) (possibly related: a code span names it)
- [codeunit 226 "CustEntry-Apply Posted Entries"](../../../../objects/codeunit/226.md) (possibly related: a code span names it)

## Changed by

- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
