---
id: guideline/microsoft/knowledge/ui/register-user-notifications-in-my-notifications
type: guideline
title: Register advisory notifications in My Notifications so users can turn them off
summary: A warning that does not stop the user belongs in a Notification, not in Message or Confirm. Message and Confirm block the page and cannot be turned off by the user. In a background or web service session, Confirm raises a callback error.
tier: official
language: en
tags:
  - notification
  - my-notifications
  - oninitializingnotificationwithdefaultstate
  - insertdefault
  - isenabled
  - disable
  - dont-show-again
  - message
  - confirm
  - instruction-mgt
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
  input_hash: a79f6a38facddecd8326a7a355b60b21b8e41ea7
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/ui/register-user-notifications-in-my-notifications.md
    title: "microsoft/BCQuality: Register advisory notifications in My Notifications so users can turn them off"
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
    - change/bcquality/298
  related:
    - to: object/table/1518
      title: table 1518 "My Notifications"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/77
      title: table 77 "Report Selections"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/ui/register-user-notifications-in-my-notifications.md
layer: microsoft
kind: rule
domain: ui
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
  - OnInitializingNotificationWithDefaultState
  - DimensionManagement
  - InsertDefault
  - IsEnabledForRecord
  - IsMyNotificationEnabled
---

# Register advisory notifications in My Notifications so users can turn them off

> A warning that does not stop the user belongs in a Notification, not in Message or Confirm. Message and Confirm block the page and cannot be turned off by the user. In a background or web service session, Confirm raises a callback error.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/ui/register-user-notifications-in-my-notifications.md) · microsoft layer · ui · BC all · tier official · derived

## Description

A warning that does not stop the user belongs in a `Notification`, not in `Message` or `Confirm`. `Message` and `Confirm` block the page and cannot be turned off by the user. In a background or web service session, `Confirm` raises a callback error. A notification shows in the bar on top of the page and does not block.

A notification the user cannot switch off becomes noise. Table 1518 `My Notifications` is the standard per-user switch. The `My Notifications` page raises `OnInitializingNotificationWithDefaultState` when it opens. Each feature subscribes to it and calls `MyNotifications.InsertDefault(Id, Name, Description, DefaultState)`. That creates the row the user sees and can toggle. A notification that is never registered there does not appear on the page, so it cannot be turned off.

Two checks with the same purpose return different results when the user has no row yet:

- `"My Notifications".IsEnabled(Id)` returns `true` when no row exists, and `Enabled` otherwise.
- `"Instruction Mgt.".IsMyNotificationEnabled(Id)` returns `false` when no row exists. A notification gated only by it stays silent until the row is created, for example by opening the page.

## Best Practice

Follow the pattern of `DimensionManagement` for its default dimension priorities notification:

- Keep a fixed notification `Guid` in a procedure.
- Subscribe to `OnInitializingNotificationWithDefaultState` on page `My Notifications` and call `InsertDefault` with a name, a description and the default state.
- Before sending, exit when `"My Notifications".IsEnabled(Id)` is false. Use `IsEnabledForRecord` when the user may filter by record.
- Set the `Id`, `Recall()` the previous one, set the message, then `Send()`.
- Add a "Don't show again" action. Its handler calls `MyNotifications.Disable(Id)`, and when that returns `false` (no row yet) calls `InsertDefault(..., false)`.

Keep `Error` for conditions that must stop the transaction, and `Confirm` for a real decision that changes what the code does next. Recalling and tracking per-record notifications is covered in [a notification that must be recalled needs a known Id](notification-recall-needs-known-id.md).

To send a document by email, do not build the email by hand. Use `Report Selections`; see [custom document dispatch must not bypass Report Selections](../data-modeling/custom-document-dispatch-must-not-bypass-report-selections.md) and [document print and email actions call Report Selections directly](../data-modeling/document-print-and-email-actions-call-report-selections-directly.md).

See sample: [`register-user-notifications-in-my-notifications.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/ui/register-user-notifications-in-my-notifications.good.al).

## Anti Pattern

A `Message` for an advisory check that runs on every validation, or a notification sent with a new `CreateGuid()` each time, with no `My Notifications` registration and no "Don't show again" action. Users cannot silence it, and the message pops up again for every record a user validates in a batch from the UI. A second form registers the notification but checks `IsMyNotificationEnabled` alone, so it never appears for a user who has not opened `My Notifications`.

See sample: [`register-user-notifications-in-my-notifications.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/ui/register-user-notifications-in-my-notifications.bad.al).

## References

- [My Notifications table: InsertDefault, IsEnabled, IsEnabledForRecord, Disable](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Modules/System/Notifications/MyNotifications.Table.al).
- [My Notifications page: OnInitializingNotificationWithDefaultState](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Modules/System/Notifications/MyNotifications.Page.al).
- [Instruction Mgt.: IsMyNotificationEnabled, CreateMissingMyNotificationsWithDefaultState](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Utilities/InstructionMgt.Codeunit.al).
- [DimensionManagement: default dimension priorities notification and DontNotifyCurrentUserAgain](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/Dimension/DimensionManagement.Codeunit.al).
- [Handling UI interaction in web services and background sessions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/webservices/handling-ui-interaction-when-working-with-web-services).
- [Using nonintrusive notifications](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-notifications-developing).

## Examples

- [Good: register-user-notifications-in-my-notifications.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/ui/register-user-notifications-in-my-notifications.good.al)
- [Bad: register-user-notifications-in-my-notifications.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/ui/register-user-notifications-in-my-notifications.bad.al)

## Names

- [table 1518 "My Notifications"](../../../../objects/table/1518.md) (possibly related: a code span names it)
- [table 77 "Report Selections"](../../../../objects/table/77.md) (possibly related: a code span names it)

## Changed by

- [#298 Add AL guidance for data imports and document integrations](../../../../changes/bcquality/298.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
