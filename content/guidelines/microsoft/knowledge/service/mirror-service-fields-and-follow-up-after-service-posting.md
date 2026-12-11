---
id: guideline/microsoft/knowledge/service/mirror-service-fields-and-follow-up-after-service-posting
type: guideline
title: Mirror service fields on posted service documents and follow up after service posting
summary: "Serv-Documents Mgt. builds the posted service documents with TransferFields: Service Header into Service Shipment Header, Service Invoice Header and Service Cr.Memo Header, and Service Line into Service Shipment Line, Service Invoice Line and Service Cr.Memo Line."
tier: official
language: en
tags:
  - service-header
  - service-line
  - service-invoice-header
  - service-shipment-header
  - service-cr-memo-header
  - serv-documents-mgt
  - transferfields
  - onafterpostservicedoc
  - service-post
  - previewmode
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
  input_hash: b7dc2d41c57e3a8b8b00664812ed66793de00145
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/mirror-service-fields-and-follow-up-after-service-posting.md
    title: "microsoft/BCQuality: Mirror service fields on posted service documents and follow up after service posting"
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
    - change/bcquality/294
  related:
    - to: object/codeunit/5988
      title: codeunit 5988 "Serv-Documents Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5900
      title: table 5900 "Service Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5990
      title: table 5990 "Service Shipment Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5992
      title: table 5992 "Service Invoice Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5994
      title: table 5994 "Service Cr.Memo Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5902
      title: table 5902 "Service Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5991
      title: table 5991 "Service Shipment Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5993
      title: table 5993 "Service Invoice Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5995
      title: table 5995 "Service Cr.Memo Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5980
      title: codeunit 5980 "Service-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/service/mirror-service-fields-and-follow-up-after-service-posting.md
layer: microsoft
kind: rule
domain: service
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
  - PreviewMode
  - OnAfterPostServiceDoc
  - CommitIsSuppressed
---

# Mirror service fields on posted service documents and follow up after service posting

> Serv-Documents Mgt. builds the posted service documents with TransferFields: Service Header into Service Shipment Header, Service Invoice Header and Service Cr.Memo Header, and Service Line into Service Shipment Line, Service Invoice Line and Service Cr.Memo Line.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/mirror-service-fields-and-follow-up-after-service-posting.md) · microsoft layer · service · BC all · tier official · derived

## Description

`Serv-Documents Mgt.` builds the posted service documents with `TransferFields`: `Service Header` into `Service Shipment Header`, `Service Invoice Header` and `Service Cr.Memo Header`, and `Service Line` into `Service Shipment Line`, `Service Invoice Line` and `Service Cr.Memo Line`. It first writes them to temporary records. Only at the end, in `Finalize`, does it copy each temporary record with `Copy()` into the real table and insert it. Extension fields survive both steps, but until `Finalize` runs the posted documents do not exist in the database.

`Service-Post` then commits, unless commit is suppressed, and raises `OnAfterPostServiceDoc(var ServiceHeader; ServShipmentNo; ServInvoiceNo; ServCrMemoNo; var ServDocumentsMgt; CommitIsSuppressed; PassedShip; PassedConsume; PassedInvoice; WhseShip; Invoice)`. The event has no `PreviewMode` parameter, and needs none: in posting preview `Service-Post` stops with the preview error before `Finalize`, so the event is never raised during preview. That differs from sales, where the after-posting event also runs in preview, and from purchases, where it runs without telling the subscriber.

## Best Practice

Give a custom service field the same field number, name, type and length on `Service Header` or `Service Line` and on each posted table the plan needs, as for sales; see mirror sales fields on every TransferFields target. No subscriber is needed for that hop.

Do follow-up work, such as notifying another system, in `OnAfterPostServiceDoc`, using the posted document numbers it passes. Because the commit has already happened in normal posting, an error there does not undo the posting; hand external calls to an outbox, as OnAfterPostSalesDoc runs after the posting commit describes. Do not call `Commit()` when `CommitIsSuppressed` is true.

See sample: [`mirror-service-fields-and-follow-up-after-service-posting.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/mirror-service-fields-and-follow-up-after-service-posting.good.al).

## Anti Pattern

Copy a sales or purchase after-posting subscriber to service and add a `PreviewMode` parameter, which the service event does not have. Or read the posted service invoice with `Get` from a subscriber that runs while lines are being posted: the row is still only in a temporary table, so the lookup fails.

See sample: [`mirror-service-fields-and-follow-up-after-service-posting.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/mirror-service-fields-and-follow-up-after-service-posting.bad.al).

## References

- [Serv-Documents Mgt., TransferFields into temporary posted documents and Finalize](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Service/Posting/ServDocumentsMgt.Codeunit.al).
- [Service-Post, preview error, commit and OnAfterPostServiceDoc](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Service/Posting/ServicePost.Codeunit.al).

## Examples

- [Good: mirror-service-fields-and-follow-up-after-service-posting.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/mirror-service-fields-and-follow-up-after-service-posting.good.al)
- [Bad: mirror-service-fields-and-follow-up-after-service-posting.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/mirror-service-fields-and-follow-up-after-service-posting.bad.al)

## Names

- [codeunit 5988 "Serv-Documents Mgt."](../../../../objects/codeunit/5988.md) (possibly related: a code span names it)
- [table 5900 "Service Header"](../../../../objects/table/5900.md) (possibly related: a code span names it)
- [table 5990 "Service Shipment Header"](../../../../objects/table/5990.md) (possibly related: a code span names it)
- [table 5992 "Service Invoice Header"](../../../../objects/table/5992.md) (possibly related: a code span names it)
- [table 5994 "Service Cr.Memo Header"](../../../../objects/table/5994.md) (possibly related: a code span names it)
- [table 5902 "Service Line"](../../../../objects/table/5902.md) (possibly related: a code span names it)
- [table 5991 "Service Shipment Line"](../../../../objects/table/5991.md) (possibly related: a code span names it)
- [table 5993 "Service Invoice Line"](../../../../objects/table/5993.md) (possibly related: a code span names it)
- [table 5995 "Service Cr.Memo Line"](../../../../objects/table/5995.md) (possibly related: a code span names it)
- [codeunit 5980 "Service-Post"](../../../../objects/codeunit/5980.md) (possibly related: a code span names it)

## Changed by

- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
