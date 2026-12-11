---
id: guideline/microsoft/knowledge/finance-extensions/carry-fields-through-recurring-journal-allocations
type: guideline
title: Carry fields through recurring journal allocations
summary: A recurring general journal line can have allocations in Gen. Jnl. Allocation (221). Gen. Jnl.-Post Batch posts the recurring line and then calls PostAllocations. That procedure does not copy the recurring line. It starts a new Gen.
tier: official
language: en
tags:
  - recurring-journal
  - gen-jnl-allocation
  - gen-jnl-post-batch
  - postallocations
  - copyfromgenjnlallocation
  - onpostallocationsonbeforecopyfromgenjnlalloc
  - onaftercopygenjnllinefromgenjnlallocation
  - reversing-entry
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
  input_hash: 86e97470ae97f42fb67f1f09548ffd181ab75a3f
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-through-recurring-journal-allocations.md
    title: "microsoft/BCQuality: Carry fields through recurring journal allocations"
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
    - to: object/table/221
      title: table 221 "Gen. Jnl. Allocation"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/13
      title: codeunit 13 "Gen. Jnl.-Post Batch"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/carry-fields-through-recurring-journal-allocations.md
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
  - PostAllocations
  - CopyFromGenJnlAllocation
  - TransferFields
  - OnPostAllocationsOnBeforeCopyFromGenJnlAlloc
  - AllocateGenJournalLine
  - OnAfterCopyGenJnlLineFromGenJnlAllocation
---

# Carry fields through recurring journal allocations

> A recurring general journal line can have allocations in Gen. Jnl. Allocation (221). Gen. Jnl.-Post Batch posts the recurring line and then calls PostAllocations. That procedure does not copy the recurring line. It starts a new Gen.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-through-recurring-journal-allocations.md) · microsoft layer · finance-extensions · BC all · tier official · derived

## Description

A recurring general journal line can have allocations in `Gen. Jnl. Allocation` (221). `Gen. Jnl.-Post Batch` posts the recurring line and then calls `PostAllocations`. That procedure does not copy the recurring line. It starts a new `Gen. Journal Line` with `Init()` and assigns a fixed list of fields, such as posting date, document number, description, source code and reason code. A custom field on the recurring line is not among them.

Before the allocation loop, `OnPostAllocationsOnBeforeCopyFromGenJnlAlloc(var GenJournalLine; var AllocateGenJournalLine; var Reversing)` passes the new line and the recurring line. Inside the loop, `CopyFromGenJnlAllocation` assigns the account, dimensions, posting groups and amounts of each allocation field by field, then raises `OnAfterCopyGenJnlLineFromGenJnlAllocation(GenJnlAllocation; var GenJournalLine)`. The same journal line variable is reused for every allocation. The batch also calls `PostAllocations` for reversing lines, with `Reversing` set to true.

This is separate from the Allocation Account feature, which generates journal lines with `TransferFields`; see [carry fields through allocation account lines](carry-fields-through-allocation-account-lines.md).

## Best Practice

For a value that comes from the recurring line, set it in `OnPostAllocationsOnBeforeCopyFromGenJnlAlloc` from `AllocateGenJournalLine`. It then stays on the reused line for every allocation. For a value that differs per allocation, add the field to `Gen. Jnl. Allocation` and set it in `OnAfterCopyGenJnlLineFromGenJnlAllocation`. Assign it on every call, including blank values, so one allocation's value does not carry over to the next. From the journal line, the standard events take the value to the entries; see [carry general journal line fields to G/L, VAT and bank entries](carry-gen-journal-line-fields-to-gl-vat-and-bank-entries.md).

See sample: [`carry-fields-through-recurring-journal-allocations.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-through-recurring-journal-allocations.good.al).

## Anti Pattern

Assume the allocation postings inherit the recurring line because both come from the same journal. The recurring line's own entries get the value and the allocation entries stay blank. Setting a per-allocation value only when it is not blank is also wrong. The next allocation keeps the previous value, because the line variable is reused.

See sample: [`carry-fields-through-recurring-journal-allocations.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-through-recurring-journal-allocations.bad.al).

## References

- [Gen. Jnl.-Post Batch, PostAllocations](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Posting/GenJnlPostBatch.Codeunit.al).
- [Gen. Journal Line, CopyFromGenJnlAllocation](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Journal/GenJournalLine.Table.al).
- [Gen. Jnl. Allocation](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/GeneralLedger/Journal/GenJnlAllocation.Table.al).

## Examples

- [Good: carry-fields-through-recurring-journal-allocations.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-through-recurring-journal-allocations.good.al)
- [Bad: carry-fields-through-recurring-journal-allocations.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-through-recurring-journal-allocations.bad.al)

## Names

- [table 221 "Gen. Jnl. Allocation"](../../../../objects/table/221.md) (possibly related: a code span names it)
- [codeunit 13 "Gen. Jnl.-Post Batch"](../../../../objects/codeunit/13.md) (possibly related: a code span names it)

## Changed by

- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
