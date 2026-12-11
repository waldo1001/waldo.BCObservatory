---
id: guideline/microsoft/knowledge/finance-extensions/carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines
type: guideline
title: Carry custom fields to FA ledger entries from both FA and general journal lines
summary: FA Ledger Entry and Maintenance Ledger Entry rows are built in codeunits Make FA Ledger Entry and Make Maintenance Ledger Entry, called by FA Jnl.-Post Line.
tier: official
language: en
tags:
  - fa-ledger-entry
  - maintenance-ledger-entry
  - fa-journal-line
  - make-fa-ledger-entry
  - make-maintenance-ledger-entry
  - oncopyfromfajnlline
  - fa-jnl-post-line
  - fa-insert-ledger-entry
  - fixed-asset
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
  input_hash: 0740e433a0c01d0555006ac964dbb73135dcf3c9
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines.md
    title: "microsoft/BCQuality: Carry custom fields to FA ledger entries from both FA and general journal lines"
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
    - to: object/table/5601
      title: table 5601 "FA Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5625
      title: table 5625 "Maintenance Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5604
      title: codeunit 5604 "Make FA Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5647
      title: codeunit 5647 "Make Maintenance Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5632
      title: codeunit 5632 "FA Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/254
      title: table 254 "VAT Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/271
      title: table 271 "Bank Account Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5600
      title: codeunit 5600 "FA Insert Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5621
      title: table 5621 "FA Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines.md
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
  - CopyFromFAJnlLine
  - CopyFromGenJnlLine
  - OnAfterCopyFromGenJnlLine
  - InsertFA
---

# Carry custom fields to FA ledger entries from both FA and general journal lines

> FA Ledger Entry and Maintenance Ledger Entry rows are built in codeunits Make FA Ledger Entry and Make Maintenance Ledger Entry, called by FA Jnl.-Post Line.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines.md) · microsoft layer · finance-extensions · BC all · tier official · derived

## Description

`FA Ledger Entry` and `Maintenance Ledger Entry` rows are built in codeunits `Make FA Ledger Entry` and `Make Maintenance Ledger Entry`, called by `FA Jnl.-Post Line`. Each has two copy procedures, one per source: `CopyFromFAJnlLine` for an FA journal line, used for posting types the depreciation book does not integrate with G/L, and `CopyFromGenJnlLine` for a general journal line with account type Fixed Asset (FA G/L journals and fixed asset lines posted from purchase documents). Both start with `Init()`, assign named fields one by one and end with an integration event.

The events have the same names on both codeunits and differ only by publisher: `OnAfterCopyFromFAJnlLine(var FALedgerEntry; FAJournalLine)` and `OnAfterCopyFromGenJnlLine(var FALedgerEntry; GenJournalLine)` on `Make FA Ledger Entry`, and the same pair with `var MaintenanceLedgerEntry` on `Make Maintenance Ledger Entry`. `OnAfterCopyFromGenJnlLine` is also the name of copy events on `VAT Entry` and `Bank Account Ledger Entry`, so the publisher must be named exactly.

`FA Insert Ledger Entry`.`InsertFA` then copies the whole prepared record, raises `OnBeforeInsertFA(var FALedgerEntry)` and inserts it, so a value set in the copy events survives.

## Best Practice

Add the field to `FA Journal Line`, `Gen. Journal Line`, `FA Ledger Entry` and, when maintenance is in scope, `Maintenance Ledger Entry`. Subscribe to both copy events of each Make codeunit the plan needs. Which source is used depends on the depreciation book's G/L integration settings, so a design that covers one source covers only some companies. How the field gets onto `Gen. Journal Line` and on to `G/L Entry` is described in [carry Gen. Journal Line fields to G/L, VAT and bank entries](carry-gen-journal-line-fields-to-gl-vat-and-bank-entries.md).

See sample: [`carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines.good.al).

## Anti Pattern

Subscribe only to the FA journal event because the FA journal is where users type, so postings from FA G/L journals and purchase invoices leave the field blank. Or find FA ledger entries after posting and `Modify` them; posted ledger entries are outputs of posting, see [do not modify or delete posted ledger entries](../finance/do-not-modify-or-delete-posted-ledger-entries.md).

See sample: [`carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines.bad.al).

## References

- [Make FA Ledger Entry, copy procedures and events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/FixedAssets/FixedAsset/MakeFALedgerEntry.Codeunit.al).
- [Make Maintenance Ledger Entry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/FixedAssets/Maintenance/MakeMaintenanceLedgerEntry.Codeunit.al).
- [FA Jnl.-Post Line](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/FixedAssets/FixedAsset/FAJnlPostLine.Codeunit.al).
- [FA Insert Ledger Entry, InsertFA](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/FixedAssets/FixedAsset/FAInsertLedgerEntry.Codeunit.al).

## Examples

- [Good: carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines.good.al)
- [Bad: carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines.bad.al)

## Names

- [table 5601 "FA Ledger Entry"](../../../../objects/table/5601.md) (possibly related: a code span names it)
- [table 5625 "Maintenance Ledger Entry"](../../../../objects/table/5625.md) (possibly related: a code span names it)
- [codeunit 5604 "Make FA Ledger Entry"](../../../../objects/codeunit/5604.md) (possibly related: a code span names it)
- [codeunit 5647 "Make Maintenance Ledger Entry"](../../../../objects/codeunit/5647.md) (possibly related: a code span names it)
- [codeunit 5632 "FA Jnl.-Post Line"](../../../../objects/codeunit/5632.md) (possibly related: a code span names it)
- [table 254 "VAT Entry"](../../../../objects/table/254.md) (possibly related: a code span names it)
- [table 271 "Bank Account Ledger Entry"](../../../../objects/table/271.md) (possibly related: a code span names it)
- [codeunit 5600 "FA Insert Ledger Entry"](../../../../objects/codeunit/5600.md) (possibly related: a code span names it)
- [table 5621 "FA Journal Line"](../../../../objects/table/5621.md) (possibly related: a code span names it)

## Changed by

- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
