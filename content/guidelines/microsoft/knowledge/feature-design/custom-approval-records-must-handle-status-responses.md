---
id: guideline/microsoft/knowledge/feature-design/custom-approval-records-must-handle-status-responses
type: guideline
title: A custom record in an approval workflow must handle the status responses
summary: The standard approval workflow responses change the status of the record being approved. "Workflow Response Handling" implements Open Document and Release Document, and "Approvals Mgmt." implements Set Status to Pending Approval.
tier: official
language: en
tags:
  - approval-workflow
  - workflow-response-handling
  - approvals-mgmt
  - onopendocument
  - onreleasedocument
  - onsetstatustopendingapproval
  - unsupportedrecordtypeerr
  - custom-document
  - status
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-19T00:11:37.593Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: a6bf12bd8d736470deb4eae02c9939ca1bc94058
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/feature-design/custom-approval-records-must-handle-status-responses.md
    title: "microsoft/BCQuality: A custom record in an approval workflow must handle the status responses"
    date: "2026-12-16"
    commit: 1fee36f98688c11fd9067b00fcb597804ae8023e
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
    - change/bcquality/300
  related:
    - to: object/codeunit/1521
      title: codeunit 1521 "Workflow Response Handling"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1535
      title: codeunit 1535 "Approvals Mgmt."
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/feature-design/custom-approval-records-must-handle-status-responses.md
layer: microsoft
kind: rule
domain: feature-design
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
  - OnOpenDocument
  - OnReleaseDocument
  - OnSetStatusToPendingApproval
  - IsHandled
---

# A custom record in an approval workflow must handle the status responses

> The standard approval workflow responses change the status of the record being approved. "Workflow Response Handling" implements Open Document and Release Document, and "Approvals Mgmt." implements Set Status to Pending Approval.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/feature-design/custom-approval-records-must-handle-status-responses.md) · microsoft layer · feature-design · BC all · tier official · derived

## Description

The standard approval workflow responses change the status of the record being approved. `"Workflow Response Handling"` implements Open Document and Release Document, and `"Approvals Mgmt."` implements Set Status to Pending Approval. Each one switches on the table of the record: standard tables such as `Sales Header` and `Purchase Header` are handled in the `case` statement, and every other table falls to an integration event.

For a custom table, the response raises `OnOpenDocument`, `OnReleaseDocument` or `OnSetStatusToPendingApproval`. If no subscriber sets the `Handled` flag, the response stops with "Record type %1 is not supported by this workflow response." The workflow can be enabled and the request sent, and the error only appears when the first approval step runs.

## Best Practice

For each custom table that goes through an approval workflow, subscribe to all three events and handle only your own table:

- `OnSetStatusToPendingApproval` on `"Approvals Mgmt."`: set your status to Pending Approval, modify the record, and set `IsHandled`.
- `OnReleaseDocument` on `"Workflow Response Handling"`: set your status to Released, modify, and set `Handled`.
- `OnOpenDocument` on `"Workflow Response Handling"`: set your status back to Open, modify, and set `Handled`.

Check `RecRef.Number` first and exit for any other table, so the subscriber never claims a record it does not own. Keep the status change in a procedure on the table or a codeunit, so the page actions and the workflow use the same code.

See sample: [`custom-approval-records-must-handle-status-responses.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/feature-design/custom-approval-records-must-handle-status-responses.good.al).

## Anti Pattern

Register the workflow events, link the standard responses and enable the workflow, but leave the status responses unhandled. Or handle them without checking the table, which sets `Handled` for records of other extensions and silently skips their status change.

See sample: [`custom-approval-records-must-handle-status-responses.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/feature-design/custom-approval-records-must-handle-status-responses.bad.al).

## References

- [Workflow Response Handling, OpenDocument and ReleaseDocument](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/System/Workflow/WorkflowResponseHandling.Codeunit.al).
- [Approvals Mgmt., SetStatusToPendingApproval](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/OtherCapabilities/Approvals/ApprovalsMgmt.Codeunit.al).

## Examples

- [Good: custom-approval-records-must-handle-status-responses.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/feature-design/custom-approval-records-must-handle-status-responses.good.al)
- [Bad: custom-approval-records-must-handle-status-responses.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/feature-design/custom-approval-records-must-handle-status-responses.bad.al)

## Names

- [codeunit 1521 "Workflow Response Handling"](../../../../objects/codeunit/1521.md) (possibly related: a code span names it)
- [codeunit 1535 "Approvals Mgmt."](../../../../objects/codeunit/1535.md) (possibly related: a code span names it)

## Changed by

- [#300 Complete the AL feature design maps and cross-domain links](../../../../changes/bcquality/300.md), 2026-12-16

---

From microsoft/BCQuality at 1fee36f, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
