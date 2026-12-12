---
id: guideline/microsoft/knowledge/e-documents/e-document-creation-runs-after-the-posting-commit
type: guideline
title: E-document creation runs after the posting commit
summary: E-Document Core hooks into sales posting in two places, through its internal codeunit "E-Document Subscribers".
tier: official
language: en
tags:
  - e-document-subscribers
  - onafterpostsalesdoc
  - onaftercheckandupdate
  - document-sending-profile
  - extended-e-document-service-flow
  - commitissuppressed
  - export-error
  - e-document-processing-phase
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-12T00:15:19.223Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 34eff2170788926f2e64f104ee82ac15773d8443
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/e-documents/e-document-creation-runs-after-the-posting-commit.md
    title: "microsoft/BCQuality: E-document creation runs after the posting commit"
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
    - change/bcquality/312
    - change/bcquality/298
  related:
    - to: object/codeunit/6103
      title: codeunit 6103 "E-Document Subscribers"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/80
      title: codeunit 80 "Sales-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/414
      title: codeunit 414 "Release Sales Document"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/6102
      title: codeunit 6102 "E-Doc. Export"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/6115
      title: codeunit 6115 "E-Document Error Helper"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/e-documents/e-document-creation-runs-after-the-posting-commit.md
layer: microsoft
kind: rule
domain: e-documents
bc_version:
  - 28..
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - OnAfterCheckAndUpdate
  - OnBeforeReleaseSalesDoc
  - OnAfterPostSalesDoc
  - CommitIsSuppressed
  - PreviewMode
---

# E-document creation runs after the posting commit

> E-Document Core hooks into sales posting in two places, through its internal codeunit "E-Document Subscribers".

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/e-documents/e-document-creation-runs-after-the-posting-commit.md) · microsoft layer · e-documents · BC 28.. · tier official · derived

## Description

E-Document Core hooks into sales posting in two places, through its internal codeunit `"E-Document Subscribers"`.

- **Check.** On `OnAfterCheckAndUpdate` of `Sales-Post`, it runs the format's `Check` with phase `Post`, inside the posting transaction. On `OnBeforeReleaseSalesDoc` of `Release Sales Document`, it runs `Check` with phase `Release`. It does this only for an electronic document that has no E-Document yet. An error in `Check` stops posting or release.
- **Create.** On `OnAfterPostSalesDoc`, after the posting commit, it creates the E-Document for the posted invoice, credit memo or shipment. `"E-Doc. Export"` then commits and runs the format's `Create` in its own error scope. An error there leaves the posted invoice in place and sets the service status to `Export Error`. Sending is then started from a job queue entry.

Creation needs setup. The bill-to customer's document sending profile must have `"Electronic Document"` set to `Extended E-Document Service Flow`. Its `"Electronic Service Flow"` must name an existing, enabled workflow that uses the service. The service must support the document type for the outgoing direction.

From BC28, the sales-posting subscriber skips creation when `OnAfterPostSalesDoc` reports `CommitIsSuppressed`, `PreviewMode` or inventory pick/put-away posting, and logs "E-Document creation deferred". Preview creates no posted document to send. After a real posting with commit suppressed, the posted document can be sent through its document sending profile once the transaction commits. For inventory picks, Core can create the E-Document on completion of the warehouse activity. Do not assume the same guard on earlier versions or in every posting subscriber.

## Best Practice

Put every rule that must stop posting in the format's `Check`, and use the processing phase to decide when it applies. `Check` also runs for credit memos that Cancel and Correct create and post in one step, so a rule about an inherited header value must not reject them; see [posting checks must accept credit memos the system creates](../sales-purchase/posting-checks-must-accept-credit-memos-the-system-creates.md). Keep `Create` for building the file. Log problems there with `"E-Document Error Helper"` so that they show on the E-Document.

When a feature posts sales documents from code with commit suppressed, do not expect an E-Document right after posting. Plan for the user to send the posted document, or let the normal posting commit run. Tests must also enable the document sending profile, the workflow and the supported types. Without them, no E-Document is created and no error is raised.

See sample: [`e-document-creation-runs-after-the-posting-commit.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/e-documents/e-document-creation-runs-after-the-posting-commit.good.al).

## Anti Pattern

Raise a blocking validation error in `Create` and expect ordinary committed posting to stop. The user gets a posted invoice and an E-Document in `Export Error`. Another mistake is to subscribe to `OnAfterPostSalesDoc` in the extension, look for the E-Document and fail when none is found. That subscriber may run before Core's, and from BC28 Core skips creation in this subscriber when commit is suppressed.

See sample: [`e-document-creation-runs-after-the-posting-commit.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/e-documents/e-document-creation-runs-after-the-posting-commit.bad.al).

## References

- [E-Document Subscribers, posting check and after-posting regions, AllowCreateEDocument](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/EDocument/App/src/Processing/EDocumentSubscribers.Codeunit.al).
- [E-Doc. Export, CheckEDocument, CreateEDocument and CreateAndExportEDocument](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/EDocument/App/src/Processing/EDocExport.Codeunit.al).
- [E-Document Processing, RunEDocumentCheck](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/EDocument/App/src/Processing/EDocumentProcessing.Codeunit.al).
- [E-Document Background Jobs, StartEDocumentCreatedFlow](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/EDocument/App/src/Processing/EDocumentBackgroundJobs.Codeunit.al).

## Examples

- [Good: e-document-creation-runs-after-the-posting-commit.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/e-documents/e-document-creation-runs-after-the-posting-commit.good.al)
- [Bad: e-document-creation-runs-after-the-posting-commit.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/e-documents/e-document-creation-runs-after-the-posting-commit.bad.al)

## Names

- [codeunit 6103 "E-Document Subscribers"](../../../../objects/codeunit/6103.md) (possibly related: a code span names it)
- [codeunit 80 "Sales-Post"](../../../../objects/codeunit/80.md) (possibly related: a code span names it)
- [codeunit 414 "Release Sales Document"](../../../../objects/codeunit/414.md) (possibly related: a code span names it)
- [codeunit 6102 "E-Doc. Export"](../../../../objects/codeunit/6102.md) (possibly related: a code span names it)
- [codeunit 6115 "E-Document Error Helper"](../../../../objects/codeunit/6115.md) (possibly related: a code span names it)

## Changed by

- [#312 knowledge(sales-purchase): posting checks must accept credit documents the system creates](../../../../changes/bcquality/312.md), 2026-12-10
- [#298 Add AL guidance for data imports and document integrations](../../../../changes/bcquality/298.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
