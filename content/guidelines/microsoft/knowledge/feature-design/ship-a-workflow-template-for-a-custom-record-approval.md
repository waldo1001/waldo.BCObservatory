---
id: guideline/microsoft/knowledge/feature-design/ship-a-workflow-template-for-a-custom-record-approval
type: guideline
title: Ship a workflow template for a custom record approval through Workflow Setup
summary: '"Workflow Setup" (codeunit 1502) builds the workflow templates users pick on the Workflow Templates page. InitWorkflow runs each time that page opens. It refreshes the event and response libraries and the categories.'
tier: official
language: en
tags:
  - approval-workflow
  - workflow-setup
  - workflow-template
  - onafterinitworkflowtemplates
  - oninsertworkflowtemplates
  - onaddworkflowcategoriestolibrary
  - insertdocapprovalworkflowsteps
  - insertworkflowtemplate
  - event-conditions
  - custom-document
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-18T00:12:27.894Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 302953c840521ad55d8da04f7f1defb6a4f54de4
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/feature-design/ship-a-workflow-template-for-a-custom-record-approval.md
    title: "microsoft/BCQuality: Ship a workflow template for a custom record approval through Workflow Setup"
    date: "2026-12-16"
    commit: 63d8cb1e909872e161bea39de2bd92a54fb92bd0
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/text/text-strsubstno-method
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
    - to: object/codeunit/1502
      title: codeunit 1502 "Workflow Setup"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/1501
      title: codeunit 1501 "Workflow Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/1502
      title: table 1502 "Workflow Step"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/feature-design/ship-a-workflow-template-for-a-custom-record-approval.md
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
  - InitWorkflow
  - OnInsertWorkflowTemplates
  - OnAfterInitWorkflowTemplates
  - OnAddWorkflowCategoriesToLibrary
  - InsertWorkflowCategory
  - OnAddWorkflowTemplatesToLibrary
  - InsertRecApprovalWorkflowSteps
  - InsertEventArgument
  - InitWorkflowStepArgument
  - MarkWorkflowAsTemplate
  - InsertWorkflowTemplate
  - InsertDocApprovalWorkflowSteps
  - StrSubstNo
  - OnAddWorkflowEventsToLibrary
---

# Ship a workflow template for a custom record approval through Workflow Setup

> "Workflow Setup" (codeunit 1502) builds the workflow templates users pick on the Workflow Templates page. InitWorkflow runs each time that page opens. It refreshes the event and response libraries and the categories.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/feature-design/ship-a-workflow-template-for-a-custom-record-approval.md) · microsoft layer · feature-design · BC all · tier official · derived

## Description

`"Workflow Setup"` (codeunit 1502) builds the workflow templates users pick on the Workflow Templates page. `InitWorkflow` runs each time that page opens. It refreshes the event and response libraries and the categories. It builds the templates only when no template with the template prefix (`MS-` by default) exists. At the end of that build it raises `OnInsertWorkflowTemplates`. After that check, on every run, it raises `OnAfterInitWorkflowTemplates`. Categories come from `OnAddWorkflowCategoriesToLibrary` and `InsertWorkflowCategory`. No event named `OnAddWorkflowTemplatesToLibrary` exists.

So a subscriber to `OnInsertWorkflowTemplates` runs only when the template set is built from empty. That happens in a new company, or when a user chooses Reset Microsoft Templates on the Workflow Templates page. An extension installed in a company that already has templates never gets its template that way. Microsoft's own Sustainability app inserts its approval template from `OnAfterInitWorkflowTemplates`, after checking that the template code does not exist yet.

The public helpers on `"Workflow Setup"` build the template:

- `InsertWorkflowTemplate(var Workflow, WorkflowCode: Code[17], Description, CategoryCode)` adds the prefix to the code. If the workflow exists, the insert is skipped silently, and the steps that follow would be added twice.
- `InsertDocApprovalWorkflowSteps(Workflow, SendConditions, SendEventCode, CancelConditions, CancelEventCode, WorkflowStepArgument, ShowConfirmationMessage)` wires the document chain. On send it restricts usage, sets Pending Approval, and creates and sends the requests. The last approval allows usage and releases. A reject rejects all and opens the record. A cancel cancels all, allows usage, opens and shows a message. `InsertRecApprovalWorkflowSteps` is the variant for records without a status.
- `InsertEventArgument` raises an error when the condition text is empty. The condition is request page XML whose `DataItem name` is the table name. At run time `"Workflow Management"` turns it into filters on the record's table.
- `InitWorkflowStepArgument` sets approver type, limit type, due date and confirmation. `MarkWorkflowAsTemplate` sets `Template`.

## Best Practice

Subscribe to `OnAfterInitWorkflowTemplates`. Exit when `Workflow.Get(WorkflowSetup.GetWorkflowTemplateCode(YourCode))` finds the template. Otherwise call `InsertWorkflowTemplate`, `InitWorkflowStepArgument`, `InsertDocApprovalWorkflowSteps` and `MarkWorkflowAsTemplate`. Add your category in `OnAddWorkflowCategoriesToLibrary`. Build the conditions as the standard does: `StrSubstNo` of the XML with `Encode(YourRecord.GetView(false))`. Use your own event codes, the ones registered through `OnAddWorkflowEventsToLibrary`.

The document chain calls the status responses and Release; handle them first, see [handle the status responses](custom-approval-records-must-handle-status-responses.md). If the template uses the Approver Chain limit type, fill the amount and handle the limit, see [fill the approval entry argument](fill-the-approval-entry-argument-for-a-custom-record.md). Ship the template disabled. Users create and enable a workflow from it after they set up approvers.

See sample: [`ship-a-workflow-template-for-a-custom-record-approval.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/feature-design/ship-a-workflow-template-for-a-custom-record-approval.good.al).

## Anti Pattern

Insert the template only from `OnInsertWorkflowTemplates`. It never appears in the companies where the extension is installed later. Inserting `Workflow` and `Workflow Step` rows directly from install code is no better. That gives an enabled workflow without conditions, which a reinstall duplicates and which runs before any approver is set up. Calling the helpers without the existence check adds a second set of steps each time the page opens.

See sample: [`ship-a-workflow-template-for-a-custom-record-approval.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/feature-design/ship-a-workflow-template-for-a-custom-record-approval.bad.al).

## References

- [Workflow Setup, InitWorkflow, template events and helpers](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/System/Workflow/WorkflowSetup.Codeunit.al).
- [Workflow Templates page, InitWorkflow on open and Reset Microsoft Templates](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/System/Workflow/WorkflowTemplates.Page.al).
- [Sust. Workflow Event Handling, a first-party template from OnAfterInitWorkflowTemplates](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Sustainability/app/src/Workflow/SustWorkflowEventHandling.Codeunit.al).
- [Workflow Management, event condition evaluation](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/System/Workflow/WorkflowManagement.Codeunit.al).
- [Walkthrough: implementing new workflow events and responses](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-walkthrough-workflow-events-responses).

## Examples

- [Good: ship-a-workflow-template-for-a-custom-record-approval.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/feature-design/ship-a-workflow-template-for-a-custom-record-approval.good.al)
- [Bad: ship-a-workflow-template-for-a-custom-record-approval.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/feature-design/ship-a-workflow-template-for-a-custom-record-approval.bad.al)

## Names

- [Text.StrSubstNo(Text \[, Any,...\]) Method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/text/text-strsubstno-method) (names StrSubstNo)
- [codeunit 1502 "Workflow Setup"](../../../../objects/codeunit/1502.md) (possibly related: a code span names it)
- [codeunit 1501 "Workflow Management"](../../../../objects/codeunit/1501.md) (possibly related: a code span names it)
- [table 1502 "Workflow Step"](../../../../objects/table/1502.md) (possibly related: a code span names it)

## Changed by

- [#300 Complete the AL feature design maps and cross-domain links](../../../../changes/bcquality/300.md), 2026-12-16

---

From microsoft/BCQuality at 63d8cb1, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
