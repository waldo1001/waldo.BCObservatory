---
id: topic/dev-itpro/development/programming-in-the-al-language/developing-reports/report-triggers-and-events
type: topic
title: Report triggers and events
summary: "Report triggers and events in AL for Business Central: events raised during report generation, printing, and export. Answers questions about patching documents, setting up printers, custom rendering, and customizing export filenames."
tier: official
language: en
system: reporting
review:
  state: reviewed
  by: opus
  at: "2026-10-07T02:22:38.147Z"
  flags: []
generated:
  at: "2026-12-11T01:08:04.134Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 943d75fdebb061c4580dcc95b54f5c903740ef5f4712be5e20baa9bee8a59ede
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onafterdocumentprintready-event
    title: OnAfterDocumentPrintReady Event Reference
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onafterdocumentready-event
    title: OnAfterDocumentReady Event
    date: "2023-03-13"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onafterintermediatedocumentready-event
    title: OnAfterIntermediateDocumentReady Event
    date: "2023-03-10"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onaftersetupprinters-event
    title: OnAfterSetupPrinters Event Reference
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-oncustomdocumentmergerex-event
    title: OnCustomDocumentMergerEx event
    date: "2023-12-20"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ongetfilename-event
    title: OnGetFilename Event
    date: "2025-06-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-triggers
    title: Report Triggers and Runtime Operations
    date: "2021-05-17"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onafterdocumentprintready-event
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onafterdocumentready-event
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onafterintermediatedocumentready-event
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onaftersetupprinters-event
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-oncustomdocumentmergerex-event
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ongetfilename-event
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-triggers
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language/developing-reports
  localizations: []
  videos: []
  posts:
    - post/yzhums-com/69019
  guidelines: []
  changes:
    - change/bcquality/183
    - change/bcquality/255
learn_toc_path:
  - Development
  - Programming in the AL language
  - Developing reports
  - Report triggers and events
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language/developing-reports
children: []
coverage:
  learn: 7
  code: 0
  video: 0
  blog: 1
  guideline: 0
bc_forms: []
member_hash: d16d28c5aab1a326b93bc04eaa396b88a50db7cbbe6dc7f16de727aa757cb6ca
narrative: generated
---

# Report triggers and events

> Report triggers and events in AL for Business Central: events raised during report generation, printing, and export. Answers questions about patching documents, setting up printers, custom rendering, and customizing export filenames.

Path: [Development](../../../development.md) > [Programming in the AL language](../../programming-in-the-al-language.md) > [Developing reports](../developing-reports.md) > Report triggers and events · tier official · system reporting · narrative reviewed (checked by Opus)

## Overview

This section documents the events a developer can subscribe to in order to change how reports are generated, delivered, and named. The events cover the report life cycle: setting up printers, rendering, intermediate and final document handling, printing, and file naming.

The pages are independent reference topics, one per event. OnAfterDocumentReady and OnAfterIntermediateDocumentReady are for document patching, and the latter works on intermediate artifacts such as XML or Word files. OnCustomDocumentMergerEx handles custom rendering. OnAfterSetupPrinters and OnAfterDocumentPrintReady cover printer extensions. OnGetFilename customizes export file names.

Start with the event that matches your scenario. For a printer extension, read OnAfterSetupPrinters first, then OnAfterDocumentPrintReady. For changes to generated output, begin with OnAfterDocumentReady.

## Key points

- OnAfterDocumentPrintReady is raised when a user selects print on a report request page, and is used to send the report to a target extension printer.
- OnAfterDocumentReady lets you modify generated report artifacts before they are saved or printed, by subscribing in the ReportManagement codeunit.
- OnAfterIntermediateDocumentReady intercepts intermediate artifacts such as XML or Word files, for document patching and testing.
- OnAfterSetupPrinters defines printers with payload settings: paper sizes, trays, duplex, color, and default copies.
- OnCustomDocumentMergerEx supports custom rendering using the dataset, layout, and report JSON payload parameters.
- OnGetFilename is an integration event in codeunit 44 ReportManagement for naming PDF, Excel, or Word exports.
- Several events use a report payload and relate to SaveAs, SendTo actions, and print.

## Learn pages

- [OnAfterDocumentPrintReady Event Reference](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onafterdocumentprintready-event): Handle the OnAfterDocumentPrintReady event in Business Central to send a PDF report to a printer and work with the report payload.
  - In the observatory: [Codeunit 44 "ReportManagement"](../../../../../objects/codeunit/44.md)
- [OnAfterDocumentReady Event](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onafterdocumentready-event): Describe the OnAfterDocumentReady Event in Business Central.
  - In the observatory: [Codeunit 44 "ReportManagement"](../../../../../objects/codeunit/44.md)
- [OnAfterIntermediateDocumentReady Event](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onafterintermediatedocumentready-event): Describe the OnAfterIntermediateDocumentReady Event in Business Central.
  - In the observatory: [Codeunit 44 "ReportManagement"](../../../../../objects/codeunit/44.md)
- [OnAfterSetupPrinters Event Reference](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-onaftersetupprinters-event): Register printers with the OnAfterSetupPrinters event in Business Central and define valid payloads for paper trays, sizes, copies, and orientation.
  - In the observatory: [Codeunit 44 "ReportManagement"](../../../../../objects/codeunit/44.md), [Page 64 "Printer Selections"](../../../../../objects/page/64.md)
- [OnCustomDocumentMergerEx event](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-oncustomdocumentmergerex-event): Describe the OnCustomDocumentMergerEx Event in Business Central.
  - In the observatory: [Codeunit 44 "ReportManagement"](../../../../../objects/codeunit/44.md)
- [OnGetFilename Event](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-ongetfilename-event): Learn about the OnGetFilename event in Business Central.
  - In the observatory: [Codeunit 44 "ReportManagement"](../../../../../objects/codeunit/44.md)
- [Report Triggers and Runtime Operations](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-triggers): Report triggers in AL for Business Central.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#183 Add reporting review guidance and evaluation fixtures](../../../../../changes/bcquality/183.md) (code change): "covering report variable clearing, CurrReport control flow, report extensions"
- [#255 Correct CurrReport.Skip guidance and retire false fixture expectations](../../../../../changes/bcquality/255.md) (code change): "statements after CurrReport.Skip() keep running in the same OnAfterGetRecord trigger"
- [Dynamics 365 Business Central: Set a PDF password for the report (Password protect the document using a user and admin passwords) – No control add-in and APIs](../../../../../posts/yzhums-com/69019.md) (community post): "OnPreRendering trigger runs after the report dataset is finalized but before rendering"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
