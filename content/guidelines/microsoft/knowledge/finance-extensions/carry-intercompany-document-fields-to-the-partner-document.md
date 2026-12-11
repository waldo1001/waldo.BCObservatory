---
id: guideline/microsoft/knowledge/finance-extensions/carry-intercompany-document-fields-to-the-partner-document
type: guideline
title: Carry intercompany document fields to the partner document
summary: An intercompany sales document reaches the partner's purchase document in three hops, each with its own copy mechanism. All hops are in ICInboxOutboxMgt (427).
tier: official
language: en
tags:
  - intercompany
  - icinboxoutboxmgt
  - ic-outbox-sales-header
  - ic-inbox-purchase-header
  - onbeforeicinboxpurchheaderinsert
  - oncreatepurchdocumentonbeforepurchheadermodify
  - oncreatepurchlinesonbeforemodify
  - ic-outbox-imp-exp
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
  input_hash: 06133429118422ba7b374cd8b42da90df3c4bd5e
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-intercompany-document-fields-to-the-partner-document.md
    title: "microsoft/BCQuality: Carry intercompany document fields to the partner document"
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
    - to: object/table/114
      title: table 114 "Sales Cr.Memo Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/513
      title: report 513 "Move IC Trans. to Partner Comp"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/532
      title: codeunit 532 "IC Data Exchange Database"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/431
      title: codeunit 431 "IC Outbox Export"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/xmlport/12
      title: xmlport 12 "IC Outbox Imp/Exp"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/435
      title: codeunit 435 "IC Inbox Import"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/carry-intercompany-document-fields-to-the-partner-document.md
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
  - ICInboxOutboxMgt
  - TransferFields
  - OnAfterICOutBoxSalesHeaderTransferFields
  - OnAfterICOutBoxSalesLineInsert
  - OnBeforeICInboxPurchHeaderInsert
  - OnBeforeICInboxPurchLineInsert
  - OnCreatePurchDocumentOnBeforePurchHeaderModify
  - OnCreatePurchLinesOnBeforeModify
  - OnBeforeICInboxSalesHeaderInsert
  - OnCreateSalesDocumentOnBeforeSalesHeaderModify
  - OnAfterCreateSalesLines
  - OnInsertOutboxJnlLineOnBeforeICOutboxJnlLineInsert
  - OnOutboxJnlLineToInboxOnBeforeICInboxJnlLineInsert
  - OnCreateJournalLinesOnBeforeModify
  - OnCreatePurchLinesOnAfterTransferFields
---

# Carry intercompany document fields to the partner document

> An intercompany sales document reaches the partner's purchase document in three hops, each with its own copy mechanism. All hops are in ICInboxOutboxMgt (427).

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-intercompany-document-fields-to-the-partner-document.md) · microsoft layer · finance-extensions · BC all · tier official · derived

## Description

An intercompany sales document reaches the partner's purchase document in three hops, each with its own copy mechanism. All hops are in `ICInboxOutboxMgt` (427).

| Hop | Mechanism | Header event | Line event |
| --- | --- | --- | --- |
| Sales document to IC outbox | `TransferFields` | `OnAfterICOutBoxSalesHeaderTransferFields` | `OnAfterICOutBoxSalesLineInsert` |
| IC outbox to partner IC inbox | field by field | `OnBeforeICInboxPurchHeaderInsert` | `OnBeforeICInboxPurchLineInsert` |
| IC inbox to purchase document | field by field; lines `TransferFields`, then `Validate("No.")` | `OnCreatePurchDocumentOnBeforePurchHeaderModify` | `OnCreatePurchLinesOnBeforeModify` |

The first hop also runs from posted invoices and credit memos, with `TransferFields` from `Sales Invoice Header` or `Sales Cr.Memo Header`. A field with the same number on the IC outbox tables needs no subscriber. In the third hop, the `No.` trigger of `Purchase Line` runs `Init()`, which clears any custom field that `TransferFields` copied. The purchase-to-sales direction has matching events, such as `OnBeforeICInboxSalesHeaderInsert`, `OnCreateSalesDocumentOnBeforeSalesHeaderModify` and `OnAfterCreateSalesLines`.

How the second hop runs depends on the partner's inbox type. For a partner in the same database, report `Move IC Trans. to Partner Comp` (513) builds the inbox rows in the sending company. `IC Data Exchange Database` then copies them into the partner company with `TransferFields`. For a file partner, `IC Outbox Export` writes xmlport `IC Outbox Imp/Exp` (12), which has a fixed field list and cannot be extended. `IC Inbox Import` reads it back, so a custom field is blank when the second hop runs. Partners connected by API copy the rows to `Buffer IC Inbox` tables first; that transport is not covered here.

The IC general journal follows the same shape with field-by-field copies: `OnInsertOutboxJnlLineOnBeforeICOutboxJnlLineInsert`, `OnOutboxJnlLineToInboxOnBeforeICInboxJnlLineInsert` and `OnCreateJournalLinesOnBeforeModify`.

## Best Practice

Add the field with the same number to the source document, the IC outbox and the IC inbox tables. The handled IC tables are filled with `TransferFields`, so add it there too if users need the history. Subscribe to the inbox insert event and to the purchase document modify events. Write code that works in either company, because the inbox event can run in the sender's company. If file partners are in scope, state that the value cannot travel in the file.

See sample: [`carry-intercompany-document-fields-to-the-partner-document.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-intercompany-document-fields-to-the-partner-document.good.al).

## Anti Pattern

Rely on equal field numbers end to end, or copy the line value in `OnCreatePurchLinesOnAfterTransferFields`. The inbox hop and the partner header are built field by field, and `Validate("No.")` clears the line value after that event. Reading the partner's setup tables inside `OnBeforeICInboxPurchHeaderInsert` is also wrong, because it may run in the sending company.

See sample: [`carry-intercompany-document-fields-to-the-partner-document.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-intercompany-document-fields-to-the-partner-document.bad.al).

## References

- [ICInboxOutboxMgt](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/Intercompany/ICInboxOutboxMgt.Codeunit.al).
- [IC Data Exchange Database](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/Intercompany/DataExchange/ICDataExchangeDatabase.Codeunit.al).
- [IC Inbox Import](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/Intercompany/Inbox/ICInboxImport.Codeunit.al).
- [IC Outbox Export](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/Intercompany/Outbox/ICOutboxExport.Codeunit.al).

## Examples

- [Good: carry-intercompany-document-fields-to-the-partner-document.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-intercompany-document-fields-to-the-partner-document.good.al)
- [Bad: carry-intercompany-document-fields-to-the-partner-document.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/carry-intercompany-document-fields-to-the-partner-document.bad.al)

## Names

- [table 114 "Sales Cr.Memo Header"](../../../../objects/table/114.md) (possibly related: a code span names it)
- [report 513 "Move IC Trans. to Partner Comp"](../../../../objects/report/513.md) (possibly related: a code span names it)
- [codeunit 532 "IC Data Exchange Database"](../../../../objects/codeunit/532.md) (possibly related: a code span names it)
- [codeunit 431 "IC Outbox Export"](../../../../objects/codeunit/431.md) (possibly related: a code span names it)
- [xmlport 12 "IC Outbox Imp/Exp"](../../../../objects/xmlport/12.md) (possibly related: a code span names it)
- [codeunit 435 "IC Inbox Import"](../../../../objects/codeunit/435.md) (possibly related: a code span names it)

## Changed by

- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
