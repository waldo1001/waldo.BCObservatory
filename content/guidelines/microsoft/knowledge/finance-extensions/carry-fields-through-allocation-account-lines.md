---
id: guideline/microsoft/knowledge/finance-extensions/carry-fields-through-allocation-account-lines
type: guideline
title: Carry fields through allocation account lines
summary: An allocation account line is replaced by generated lines when it is posted. "Gen. Journal Alloc. Acc. Mgt." (2677) does this for journals from OnBeforeCode of Gen. Jnl.-Post Batch. "Sales Alloc. Acc. Mgt." (2678) and "Purchase Alloc. Acc. Mgt."
tier: official
language: en
tags:
  - allocation-account
  - allocation-line
  - gen-journal-alloc-acc-mgt
  - sales-alloc-acc-mgt
  - purchase-alloc-acc-mgt
  - onbeforecreategeneraljournalline
  - onbeforecreatesalesline
  - onbeforecreatepurchaseline
  - transferfields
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
  input_hash: 69aa1d2a2aaf88e16b101b503c6aa031622216f7
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-through-allocation-account-lines.md
    title: "microsoft/BCQuality: Carry fields through allocation account lines"
    date: "2026-12-08"
    commit: f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/errorinfo/errorinfo-systemid-method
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
    - to: object/codeunit/2677
      title: codeunit 2677 "Gen. Journal Alloc. Acc. Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/13
      title: codeunit 13 "Gen. Jnl.-Post Batch"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/2678
      title: codeunit 2678 "Sales Alloc. Acc. Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/2679
      title: codeunit 2679 "Purchase Alloc. Acc. Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/12
      title: codeunit 12 "Gen. Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/2672
      title: table 2672 "Allocation Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/carry-fields-through-allocation-account-lines.md
layer: microsoft
kind: rule
domain: finance-extensions
bc_version:
  - 23..
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - OnBeforeCode
  - OnBeforePostSalesDoc
  - OnBeforePostPurchaseDoc
  - TransferFields
  - CreateGLLine
  - CreateSalesLine
  - CreatePurchaseLine
  - OnBeforeCreateGeneralJournalLine
  - OnBeforeCreateSalesLine
  - OnBeforeCreatePurchaseLine
  - SystemId
  - AllocationLine
  - OnAfterPostSalesDoc
---

# Carry fields through allocation account lines

> An allocation account line is replaced by generated lines when it is posted. "Gen. Journal Alloc. Acc. Mgt." (2677) does this for journals from OnBeforeCode of Gen. Jnl.-Post Batch. "Sales Alloc. Acc. Mgt." (2678) and "Purchase Alloc. Acc. Mgt."

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-through-allocation-account-lines.md) · microsoft layer · finance-extensions · BC 23.. · tier official · derived

## Description

An allocation account line is replaced by generated lines when it is posted. `"Gen. Journal Alloc. Acc. Mgt."` (2677) does this for journals from `OnBeforeCode` of `Gen. Jnl.-Post Batch`. `"Sales Alloc. Acc. Mgt."` (2678) and `"Purchase Alloc. Acc. Mgt."` (2679) do it from `OnBeforePostSalesDoc` and `OnBeforePostPurchaseDoc`. The source line is deleted and the generated lines are posted instead. A journal line with an allocation account posted directly through `Gen. Jnl.-Post Line` raises an error.

Each generated line starts as a `TransferFields` copy of the source line, re-read from the database. What happens next differs by side:

- **Journal.** `CreateGLLine` assigns the account and validates `Amount`. A custom `Gen. Journal Line` field stays on every generated line.
- **Sales and purchase.** `CreateSalesLine` and `CreatePurchaseLine` call `Validate("No.")` with the destination G/L account. The `No.` trigger of `Sales Line` and `Purchase Line` runs `Init()` and restores only standard fields. A custom line field copied by `TransferFields` is cleared.

Before each insert, the codeunits raise `OnBeforeCreateGeneralJournalLine`, `OnBeforeCreateSalesLine` or `OnBeforeCreatePurchaseLine`. Each passes the new line, the `Allocation Line` and the source line.

## Best Practice

For journals, rely on `TransferFields` for values that are the same on every allocated line. The value must be saved on the source line, because the codeunit reads the line again by `SystemId`. For sales and purchase lines, copy the field from the source line in `OnBeforeCreateSalesLine` or `OnBeforeCreatePurchaseLine`. When the value depends on the destination, set it from the `AllocationLine` parameter in the same events. The generated lines then post like any other line; see carry sales and purchase line fields through the invoice posting buffer.

Recurring journal allocations are a different feature; see [carry fields through recurring journal allocations](carry-fields-through-recurring-journal-allocations.md).

See sample: [`carry-fields-through-allocation-account-lines.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-through-allocation-account-lines.good.al).

## Anti Pattern

Expect a custom sales line field to reach the generated lines because they are copied with `TransferFields`. `Validate("No.")` clears it before insert. Patching the generated lines from `OnAfterPostSalesDoc` is also too late, because the lines are already posted.

See sample: [`carry-fields-through-allocation-account-lines.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-through-allocation-account-lines.bad.al).

## References

- [Use General Ledger Allocations (2023 release wave 2)](https://learn.microsoft.com/en-us/dynamics365/release-plan/2023wave2/smb/dynamics365-business-central/use-general-ledger-allocations-distribute-costs-revenue-more-efficiently).
- [Gen. Journal Alloc. Acc. Mgt.](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/AllocationAccount/GenJournalAllocAccMgt.Codeunit.al).
- [Sales Alloc. Acc. Mgt.](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/AllocationAccount/Sales/SalesAllocAccMgt.Codeunit.al).
- [Purchase Alloc. Acc. Mgt.](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/AllocationAccount/Purchase/PurchaseAllocAccMgt.Codeunit.al).
- [Sales Line, No. trigger](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Document/SalesLine.Table.al).

## Examples

- [Good: carry-fields-through-allocation-account-lines.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-through-allocation-account-lines.good.al)
- [Bad: carry-fields-through-allocation-account-lines.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-fields-through-allocation-account-lines.bad.al)

## Names

- [ErrorInfo.SystemId(\[Guid\]) Method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/errorinfo/errorinfo-systemid-method) (names SystemId)
- [codeunit 2677 "Gen. Journal Alloc. Acc. Mgt."](../../../../objects/codeunit/2677.md) (possibly related: a code span names it)
- [codeunit 13 "Gen. Jnl.-Post Batch"](../../../../objects/codeunit/13.md) (possibly related: a code span names it)
- [codeunit 2678 "Sales Alloc. Acc. Mgt."](../../../../objects/codeunit/2678.md) (possibly related: a code span names it)
- [codeunit 2679 "Purchase Alloc. Acc. Mgt."](../../../../objects/codeunit/2679.md) (possibly related: a code span names it)
- [codeunit 12 "Gen. Jnl.-Post Line"](../../../../objects/codeunit/12.md) (possibly related: a code span names it)
- [table 2672 "Allocation Line"](../../../../objects/table/2672.md) (possibly related: a code span names it)

## Changed by

- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
