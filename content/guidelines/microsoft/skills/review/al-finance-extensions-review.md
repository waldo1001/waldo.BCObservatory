---
id: guideline/microsoft/skills/review/al-finance-extensions-review
type: guideline
title: AL finance extensions review
summary: Reviews AL extensions of finance, payment, reminder and fixed asset processes against BCQuality guidance.
tier: official
language: en
tags:
  - review-skill
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-14T00:16:23.065Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 8ab97320aeb4d33e075aaa2b5905b585839beaf8
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/skills/review/al-finance-extensions-review.md
    title: "microsoft/BCQuality: AL finance extensions review"
    date: "2026-12-10"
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
    - change/bcquality/314
    - change/bcquality/299
  related:
    - to: object/codeunit/13
      title: codeunit 13 "Gen. Jnl.-Post Batch"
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
    - to: object/table/475
      title: table 475 "Vendor Payment Buffer"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1226
      title: table 1226 "Payment Export Data"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/17
      title: codeunit 17 "Gen. Jnl.-Post Reverse"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/352
      title: table 352 "Default Dimension"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/393
      title: report 393 "Suggest Vendor Payments"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1273
      title: codeunit 1273 "Exp. Pre-Mapping Gen. Jnl."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/370
      title: codeunit 370 "Bank Acc. Reconciliation Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1255
      title: codeunit 1255 "Match Bank Payments"
      label: possibly related
      why: a code span in the rule names it
      by: code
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
    - to: object/table/295
      title: table 295 "Reminder Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/302
      title: table 302 "Finance Charge Memo Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/392
      title: codeunit 392 "Reminder-Make"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/394
      title: codeunit 394 "FinChrgMemo-Make"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/379
      title: table 379 "Detailed Cust. Ledg. Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/226
      title: codeunit 226 "CustEntry-Apply Posted Entries"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/221
      title: table 221 "Gen. Jnl. Allocation"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1701
      title: table 1701 "Deferral Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1702
      title: table 1702 "Deferral Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/skills/review/al-finance-extensions-review.md
layer: microsoft
kind: skill
domain: null
bc_version:
  - all
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 0
identifiers:
  - ICInboxOutboxMgt
  - ChangeCompany
  - OnAfterCopyGLEntryFromGenJnlLine
  - OnAfterCopyFromGenJnlLine
  - OnAfterCopyGenJnlLineFromGenJnlAllocation
  - OnPostAllocationsOnBeforeCopyFromGenJnlAlloc
  - SetUpNewLine
  - DeleteDefaultDim
  - OnDelete
  - RenameDefaultDim
  - OnRename
  - OnAfterUpdateGlobalDimCode
  - OnBeforeInsertPaymentExportData
  - OnBeforeInsertPaymentExoprtData
  - OnBeforeInsertPmtExportDataJnlFromGenJnlLine
  - OnPostPaymentApplicationsOnAfterInitGenJnlLine
  - IsHandled
  - OnAfterFinalizePost
  - OnAfterInitGenJnlLine
  - OnAfterIssueReminder
  - OnAfterIssueFinChargeMemo
  - OnAfterCopyFromFAJnlLine
  - OnBeforeFAJnlLineInsert
  - OnBeforeGenJnlLineInsert
  - OnBeforeReminderHeaderInsert
  - OnValidateCustomerNoOnAfterAssignCustomerValues
  - OnBeforeInsertDtldCustLedgEntry
  - OnBeforeCreateSalesLine
  - OnBeforeCreatePurchaseLine
  - OnBeforeICInboxPurchHeaderInsert
  - OnBeforeICInboxPurchLineInsert
  - OnCreatePurchLinesOnAfterTransferFields
  - CreateDeferralSchedule
---

# AL finance extensions review

> Reviews AL extensions of finance, payment, reminder and fixed asset processes against BCQuality guidance.

[Skill on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/skills/review/al-finance-extensions-review.md) · microsoft layer · review skill · BC all · tier official · derived

Reviews AL source changes against the `finance-extensions` knowledge domain in BCQuality. This is a leaf action skill composed by `al-code-review`.

## Source

Use READ's **Bounded retrieval for review skills** workflow with `-Domain finance-extensions`. Consume every catalog page across enabled layers before applying this leaf's Relevance and Worklist; preserve each exact catalog path and open complete bodies only for exact paths selected by the Worklist. If the helper or prepared index is unavailable or invalid, use READ's explicit path-discovery and bounded native-read fallback.

## Relevance

Apply READ's frontmatter matching rules against the task context. Use the target version from `app.json` when available and `[al]` for technologies. Retain conditionally applicable files only when configured; cap resulting confidence at `medium` and name every unknown dimension in the finding message.

Return `not-applicable` when the input contains none of the following: code that inserts `Gen. Journal Line` rows and runs `"Gen. Jnl.-Post Batch"`, table extensions of `G/L Entry`, `VAT Entry`, `Bank Account Ledger Entry`, `Vendor Payment Buffer`, `Payment Export Data`, bank reconciliation, reminder, finance charge memo or fixed asset tables, a new table with global dimension fields, or event subscribers to `Gen. Jnl.-Post Reverse`, `Default Dimension`, `Suggest Vendor Payments`, `Exp. Pre-Mapping Gen. Jnl.`, `Bank Acc. Reconciliation Post`, `Match Bank Payments`, `Reminder-Issue`, `FinChrgMemo-Issue`, `Make FA Ledger Entry`, `Make Maintenance Ledger Entry` or the `Calculate Depreciation` report; code or subscribers touching `Reminder Header`, `Finance Charge Memo Header`, `Reminder-Make`, `FinChrgMemo-Make`, `Detailed Cust. Ledg. Entry`, `CustEntry-Apply Posted Entries`, allocation accounts or `Gen. Jnl. Allocation`, or intercompany outbox and inbox tables and `ICInboxOutboxMgt`. Also review inputs that extend `Deferral Header`, `Deferral Line` or `Deferral Posting Buffer`, subscribe to `Deferral Utilities` or the deferral insert events of `Gen. Jnl.-Post Line`, extend intercompany outbox or inbox tables, subscribe to `ICInboxOutboxMgt`, or call `ChangeCompany`.

Also admit standalone subscribers on `G/L Entry` (`OnAfterCopyGLEntryFromGenJnlLine`), `VAT Entry` and `Bank Account Ledger Entry` (`OnAfterCopyFromGenJnlLine`), and `Gen. Journal Line` (`OnAfterCopyGenJnlLineFromGenJnlAllocation`). Admit code that uses `Vendor Payment Buffer` or fills payment journal lines from `Vendor Ledger Entry`, directly inserts or modifies deferral records or assigns amounts on deferral-coded lines, or handles generated allocation lines through the allocation management codeunits or sales/purchase posting subscribers that repair allocated results. Admit `Gen. Jnl.-Post Batch` subscribers to `OnPostAllocationsOnBeforeCopyFromGenJnlAlloc` even without journal insertion code.

## Worklist

Match relevant entries against the changed objects and subscribers named in Relevance. The following targeted checks cover the reviewable `finance-extensions` articles:

- A subscriber to `OnAfterCopyGLEntryFromGenJnlLine`, or to `OnAfterCopyFromGenJnlLine` on `VAT Entry` or `Bank Account Ledger Entry`, copies a custom Decimal amount and the app has no matching reversal subscriber on `Gen. Jnl.-Post Reverse` that negates it — `carry-gen-journal-line-fields-to-gl-vat-and-bank-entries`.
- Code inserts `Gen. Journal Line` rows and runs `"Gen. Jnl.-Post Batch"` with hard-coded template or batch names, a hard-coded `"Document No."` instead of `SetUpNewLine`, or a caller that expects rollback without `SetSuppressCommit(true)` — `post-finance-journal-lines-from-code-in-a-dedicated-batch`.
- A new table with Global Dimension 1 and 2 Code fields does not call `DeleteDefaultDim` in `OnDelete` or `RenameDefaultDim` in `OnRename`, or has no subscriber to `OnAfterUpdateGlobalDimCode` on `Default Dimension` — `give-a-new-master-table-default-dimensions`.
- Code modifies payment journal lines after Suggest Vendor Payments to fill a value by looking up vendor ledger entries, whether in a subscriber or a standalone helper, or expects a per-invoice value on lines created with Summarize per Vendor — `carry-vendor-ledger-fields-to-suggested-payment-lines`.
- A subscriber targets `OnBeforeInsertPaymentExportData` (a spelling that does not exist; the publisher is `OnBeforeInsertPaymentExoprtData`), an online app subscribes to the OnPrem-scoped `OnBeforeInsertPmtExportDataJnlFromGenJnlLine`, or the app ships a copy of `"Exp. Pre-Mapping Gen. Jnl."` to add a value — `add-custom-data-to-payment-export-files`.
- A subscriber to `OnPostPaymentApplicationsOnAfterInitGenJnlLine` sets `IsHandled` to add a field, or an `OnAfterFinalizePost` subscriber tries to propagate a payment value by rewriting persisted ledger entries after the posting engine has derived the related entries — `carry-bank-reconciliation-line-fields-to-payment-postings`.
- A field on `Reminder Header` or `Finance Charge Memo Header` is expected on customer or G/L entries with no subscriber to the issuing codeunit's `OnAfterInitGenJnlLine`, or a subscriber to `OnAfterIssueReminder` or `OnAfterIssueFinChargeMemo` modifies issued documents or performs external calls — `carry-reminder-and-finance-charge-fields-when-issuing`.
- A subscriber carries a custom field to `FA Ledger Entry` or `Maintenance Ledger Entry` from only one of `OnAfterCopyFromFAJnlLine` and `OnAfterCopyFromGenJnlLine` on `Make FA Ledger Entry` or `Make Maintenance Ledger Entry` when the input states both sources matter, or code rewrites persisted entries after posting in a way that leaves related entries inconsistent — `carry-fields-to-fa-ledger-entries-from-fa-and-gen-journal-lines`.
- A purchase line field is expected on `FA Ledger Entry` through matching field numbers only, or a depreciation field required with and without G/L integration is populated in only one journal type or is not copied from both journal types to the FA ledger — `carry-purchase-and-depreciation-fields-to-fixed-asset-entries`. Trace `OnBeforeFAJnlLineInsert` and `OnBeforeGenJnlLineInsert` separately through to the ledger.
- A customer default on `Reminder Header` is set only in `OnBeforeReminderHeaderInsert`, or an `OnValidateCustomerNoOnAfterAssignCustomerValues` subscriber on `Reminder Header` or `Finance Charge Memo Header` calls `Modify` — `default-customer-fields-on-reminder-and-finance-charge-headers`.
- An `OnBeforeInsertDtldCustLedgEntry` subscriber assigns a custom field from the journal line to every detailed entry, or code overwrites the invoice's own field with the applying payment's value after a payment posts or applies — `carry-cash-receipt-fields-to-customer-and-detailed-ledger-entries`.
- A custom `Sales Line` or `Purchase Line` field on allocation-account lines has no `OnBeforeCreateSalesLine` or `OnBeforeCreatePurchaseLine` subscriber, or allocated lines are repaired after posting — `carry-fields-through-allocation-account-lines`.
- An `OnAfterCopyGenJnlLineFromGenJnlAllocation` subscriber assigns only when the source is not blank, or a recurring-line field expected on allocation postings has no `OnPostAllocationsOnBeforeCopyFromGenJnlAlloc` subscriber — `carry-fields-through-recurring-journal-allocations`.
- A custom field on IC outbox or inbox tables has no `OnBeforeICInboxPurchHeaderInsert` or `OnBeforeICInboxPurchLineInsert` subscriber, a purchase line field is set in `OnCreatePurchLinesOnAfterTransferFields`, or `OnBeforeICInboxPurchHeaderInsert` reads company setup — `carry-intercompany-document-fields-to-the-partner-document`.
- An `OnAfterCopyGLEntryFromGenJnlLine` subscriber reads the G/L entry's posting date, account or amount to derive a value, a per-period value is written only on one of the `...ForGLAccount` / `...ForDeferralAccount` deferral insert events, `Deferral Header` or `Deferral Line` rows are inserted or modified directly instead of validating `Deferral Code` and calling `CreateDeferralSchedule`, or amount fields on a line with a `Deferral Code` are assigned without `Validate` — `carry-fields-to-deferral-gl-entries-and-maintain-deferral-schedules`.
- A record after `ChangeCompany` is used with `Validate`, `Insert(true)`, `Modify(true)` or a posting codeunit on journal or document tables, a journal line with an IC partner is posted through `Gen. Jnl.-Post Line` or from a non-Intercompany template, or a custom IC journal field is copied in fewer than the three outbox, inbox and journal-creation hops — `send-intercompany-journals-through-the-ic-outbox-not-changecompany`.

Resolve layer conflicts per READ. When no finance-extensions knowledge exists, emit `no-knowledge`; when knowledge exists but no article matches the changed code, emit `completed` with no findings.

## Action

Evaluate every worklist article against the changed objects and the subscribers that touch the process.

- Emit `major` for a subscriber that breaks a financial or posting invariant by changing persisted ledger entries (identify the changed fields and the resulting inconsistency), performs external side effects during posting preview, declares a parameter the publisher does not have, or subscribes to an event that does not exist or is not available to the app's target. A ledger write alone is not evidence: do not flag supported edits, temporary buffers, or extension-only metadata writes that preserve the invariant. Follow [the Finance posted-ledger rule](../../knowledge/finance/do-not-modify-or-delete-posted-ledger-entries.md).
- Emit `minor` for a missing copy path, a mismatched field number or a copy-and-modify subscriber on posted document tables.
- Do not emit applicability-only information.

Set confidence to `high` when the table extensions and subscribers involved are all visible, and `medium` when the source table extension or the target table is outside the input. Domain-scoped agent findings follow DO's precision bar and remain capped at `minor`/`medium`.

Provide `suggested-code` only for a complete, local replacement. Otherwise set `suggested-code-omission-reason`.

Outcome selection follows DO: `completed`, `no-knowledge`, `not-applicable`, `partial`, or `failed`.

## Output

Output conforms to the DO findings-report contract. Every finding this skill emits MUST set `findings[].domain` to `"Finance extensions"`. A populated example:

```json
{
  "skill": {
    "id": "al-finance-extensions-review",
    "version": 1
  },
  "outcome": "completed",
  "summary": {
    "counts": {
      "blocker": 0,
      "major": 1,
      "minor": 0,
      "info": 0
    },
    "coverage": {
      "worklist-size": 1,
      "items-evaluated": 1
    }
  },
  "findings": [
    {
      "id": "microsoft/knowledge/finance-extensions/add-custom-data-to-payment-export-files.md",
      "severity": "major",
      "message": "The custom remittance value is written to Gen. Journal Line only, but payment export through the data exchange framework reads Payment Export Data, so the value never reaches the file.",
      "location": {
        "file": "src/Payments/PaymentExportExt.Codeunit.al",
        "line": 22
      },
      "references": [
        {
          "path": "microsoft/knowledge/finance-extensions/add-custom-data-to-payment-export-files.md"
        }
      ],
      "confidence": "high",
      "domain": "Finance extensions",
      "suggested-code-omission-reason": "the subscriber that fills Payment Export Data depends on the export setup"
    }
  ],
  "suppressed": []
}
```

When no applicable knowledge is available, the report is:

```json
{
  "skill": {
    "id": "al-finance-extensions-review",
    "version": 1
  },
  "outcome": "no-knowledge",
  "summary": {
    "counts": {
      "blocker": 0,
      "major": 0,
      "minor": 0,
      "info": 0
    },
    "coverage": {
      "worklist-size": 0,
      "items-evaluated": 0
    }
  },
  "findings": [],
  "suppressed": []
}
```

### Before returning

Validate the draft report before returning it. Save it to a temporary file and run
`tools/Validate-FindingsReport.ps1 -ReportPath <draft> -SourceRoot <review root> -SourcePaths <reviewed files> -RetrievedArticlePaths <every article path whose complete body Get-KnowledgeArticles returned>`
from the BCQuality root. If it reports errors, correct the draft and validate again; never return a report that fails.
Common corrections:

- Always include `suppressed`; emit `[]` when nothing was suppressed.
- Never emit `sub-results` or `skipped-sub-skills` from a leaf, not even as empty arrays.
- Omit optional fields instead of emitting empty or guessed values. Omit `suggested-code` and set `suggested-code-omission-reason` when there is no safe replacement. Omit `references[].sha` unless you were given the BCQuality commit SHA; never use a helper's content `sha256`.
- Keep `location.range.start-line` equal to `line`, and `items-evaluated` at most `worklist-size`.

If the validator cannot run, check these rules and the DO contract by hand. Either way this check is self-attestation; the consumer still validates the returned report.

## Names

- [codeunit 13 "Gen. Jnl.-Post Batch"](../../../../objects/codeunit/13.md) (possibly related: a code span names it)
- [table 254 "VAT Entry"](../../../../objects/table/254.md) (possibly related: a code span names it)
- [table 271 "Bank Account Ledger Entry"](../../../../objects/table/271.md) (possibly related: a code span names it)
- [table 475 "Vendor Payment Buffer"](../../../../objects/table/475.md) (possibly related: a code span names it)
- [table 1226 "Payment Export Data"](../../../../objects/table/1226.md) (possibly related: a code span names it)
- [codeunit 17 "Gen. Jnl.-Post Reverse"](../../../../objects/codeunit/17.md) (possibly related: a code span names it)
- [table 352 "Default Dimension"](../../../../objects/table/352.md) (possibly related: a code span names it)
- [report 393 "Suggest Vendor Payments"](../../../../objects/report/393.md) (possibly related: a code span names it)
- [codeunit 1273 "Exp. Pre-Mapping Gen. Jnl."](../../../../objects/codeunit/1273.md) (possibly related: a code span names it)
- [codeunit 370 "Bank Acc. Reconciliation Post"](../../../../objects/codeunit/370.md) (possibly related: a code span names it)
- [codeunit 1255 "Match Bank Payments"](../../../../objects/codeunit/1255.md) (possibly related: a code span names it)
- [codeunit 393 "Reminder-Issue"](../../../../objects/codeunit/393.md) (possibly related: a code span names it)
- [codeunit 395 "FinChrgMemo-Issue"](../../../../objects/codeunit/395.md) (possibly related: a code span names it)
- [codeunit 5604 "Make FA Ledger Entry"](../../../../objects/codeunit/5604.md) (possibly related: a code span names it)
- [codeunit 5647 "Make Maintenance Ledger Entry"](../../../../objects/codeunit/5647.md) (possibly related: a code span names it)
- [table 295 "Reminder Header"](../../../../objects/table/295.md) (possibly related: a code span names it)
- [table 302 "Finance Charge Memo Header"](../../../../objects/table/302.md) (possibly related: a code span names it)
- [codeunit 392 "Reminder-Make"](../../../../objects/codeunit/392.md) (possibly related: a code span names it)
- [codeunit 394 "FinChrgMemo-Make"](../../../../objects/codeunit/394.md) (possibly related: a code span names it)
- [table 379 "Detailed Cust. Ledg. Entry"](../../../../objects/table/379.md) (possibly related: a code span names it)
- [codeunit 226 "CustEntry-Apply Posted Entries"](../../../../objects/codeunit/226.md) (possibly related: a code span names it)
- [table 221 "Gen. Jnl. Allocation"](../../../../objects/table/221.md) (possibly related: a code span names it)
- [table 1701 "Deferral Header"](../../../../objects/table/1701.md) (possibly related: a code span names it)
- [table 1702 "Deferral Line"](../../../../objects/table/1702.md) (possibly related: a code span names it)

## Changed by

- [#314 Measure and improve how agents discover knowledge (ADO 663696)](../../../../changes/bcquality/314.md), 2026-12-10
- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
