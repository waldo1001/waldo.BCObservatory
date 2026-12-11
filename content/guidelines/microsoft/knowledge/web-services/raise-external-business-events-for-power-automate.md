---
id: guideline/microsoft/knowledge/web-services/raise-external-business-events-for-power-automate
type: guideline
title: Raise external business events for Power Automate, and version them by adding new ones
summary: An external business event is how a Business Central action triggers Power Automate or another external subscriber. It is a procedure with an empty body and the ExternalBusinessEvent(Name, DisplayName, Description, Category [, Version]) attribute.
tier: official
language: en
tags:
  - external-business-event
  - externalbusinessevent
  - eventcategory
  - power-automate
  - requiredpermissions
  - business-event-versioning
  - obsolete
  - dataverse
  - notification-after-commit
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
  input_hash: b20eee8207259108367154cca2ba5633255c3562
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/web-services/raise-external-business-events-for-power-automate.md
    title: "microsoft/BCQuality: Raise external business events for Power Automate, and version them by adding new ones"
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
    - change/bcquality/298
  related:
    - to: object/enumextension/6102
      title: enumextension 6102 "E-Doc. Event Category"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/6185
      title: codeunit 6185 "E-Document Business Events"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/6108
      title: codeunit 6108 "E-Document Processing"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/web-services/raise-external-business-events-for-power-automate.md
layer: microsoft
kind: rule
domain: web-services
bc_version:
  - 22..
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - EventCategory
  - RecordId
  - SystemId
  - RequiredPermissions
  - EDocumentStatusChanged
  - OnAfterModifyEDocumentStatus
  - HttpClient
---

# Raise external business events for Power Automate, and version them by adding new ones

> An external business event is how a Business Central action triggers Power Automate or another external subscriber. It is a procedure with an empty body and the ExternalBusinessEvent(Name, DisplayName, Description, Category [, Version]) attribute.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/web-services/raise-external-business-events-for-power-automate.md) · microsoft layer · web-services · BC 22.. · tier official · derived

## Description

An external business event is how a Business Central action triggers Power Automate or another external subscriber. It is a procedure with an empty body and the `ExternalBusinessEvent(Name, DisplayName, Description, Category [, Version])` attribute. The category is a value of the extensible enum `EventCategory`. The procedure parameters are the payload. Learn lists the allowed payload types: simple types such as `Guid`, `Text`, `Code`, `Enum`, `Decimal`, `Date` and `RecordId`, not records.

Business Central sends the notification only after the current transaction commits. If the transaction rolls back, for example on an error, the notification is never sent. A long transaction only delays it. So the event can be raised inside a posting or status change. It needs no `Commit`, and a failed posting does not leak a notification.

Subscribers bind to the event by its name and version, and read the payload by parameter name. AppSourceCop treats them as a contract: the name cannot change (AS0114), the version cannot be added, removed or changed (AS0134), and the event cannot be removed in one step (AS0135).

## Best Practice

- Add an `enumextension` of `EventCategory` for the app's category, as E-Documents (`E-Doc. Event Category`) and Quality Management do.
- Declare each event in one codeunit, with an explicit version such as `'1.0'` from the first release. Pass identifiers and small values: the record `SystemId`, a status enum, a document number, an API or web client URL. The flow reads details back through the API.
- Add the optional `RequiredPermissions` attribute when subscribers must hold a specific permission.
- Raise the event from a subscriber to an existing event that fires when the business action happens. `E-Document Business Events` raises `EDocumentStatusChanged` from `OnAfterModifyEDocumentStatus` on `E-Document Processing`.
- To change the payload, add a new procedure with the same name and a higher version and raise both. From BC26, the documented deprecation procedure is to mark the old one `[Obsolete]` with `[OBSOLETE]` at the start of its display name and remove it in a later release. The good sample demonstrates that BC26+ procedure; keep the old contract on BC22–25.

See sample: [`raise-external-business-events-for-power-automate.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/web-services/raise-external-business-events-for-power-automate.good.al).

## Anti Pattern

Call a Power Automate HTTP trigger URL with `HttpClient` from inside posting. The call runs before the commit, so a later error sends a notification for a document that was never posted, and the HTTP wait holds the posting locks. See [webhook eligibility and validation token renewal](webhook-eligibility-and-validationtoken-renewal.md) for when a record webhook is the better fit.

Edit a shipped event in place: rename it, add or change its version, or change its parameters. Existing flows stop matching or read missing values. The same rule for integration events is in [do not change shipped event attribute flags](../events/do-not-change-shipped-event-attribute-flags.md).

See sample: [`raise-external-business-events-for-power-automate.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/web-services/raise-external-business-events-for-power-automate.bad.al).

## References

- [Business events on Business Central: payload types, notification after commit, custom events](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/business-events-overview).
- [ExternalBusinessEvent attribute](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/attributes/devenv-externalbusinessevent-attribute).
- [Deprecate external business events](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-deprecate-external-business-events).
- [AppSourceCop AS0114](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/analyzers/appsourcecop-as0114) and [AS0134](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/analyzers/appsourcecop-as0134).
- [E-Document Business Events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/EDocument/App/src/Processing/API/EDocumentBusinessEvents.Codeunit.al) and [E-Doc. Event Category](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/EDocument/App/src/Processing/API/EDocEventCategory.EnumExt.al).

## Examples

- [Good: raise-external-business-events-for-power-automate.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/web-services/raise-external-business-events-for-power-automate.good.al)
- [Bad: raise-external-business-events-for-power-automate.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/web-services/raise-external-business-events-for-power-automate.bad.al)

## Names

- [ErrorInfo.SystemId(\[Guid\]) Method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/errorinfo/errorinfo-systemid-method) (names SystemId)
- [enumextension 6102 "E-Doc. Event Category"](../../../../objects/enumextension/6102.md) (possibly related: a code span names it)
- [codeunit 6185 "E-Document Business Events"](../../../../objects/codeunit/6185.md) (possibly related: a code span names it)
- [codeunit 6108 "E-Document Processing"](../../../../objects/codeunit/6108.md) (possibly related: a code span names it)

## Changed by

- [#298 Add AL guidance for data imports and document integrations](../../../../changes/bcquality/298.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
