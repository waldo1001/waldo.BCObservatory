---
id: guideline/microsoft/knowledge/e-documents/carry-custom-fields-through-e-document-export-and-import
type: guideline
title: Carry custom fields through e-document export and import
summary: Export. The format's Create gets the posted header and lines as temporary record refs. "E-Doc. Mapping".MapRecord fills them with RecordRef.Copy, so they also hold table extension fields.
tier: official
language: en
tags:
  - onaftercreatepeppolxmldocument
  - onafterprocessincomingedocument
  - e-document-purchase-header
  - e-document-link
  - read-into-draft
  - istructuredformatreader
  - import-process
  - e-document-create-purch-doc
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
  input_hash: 37bb7ba9e63e568e3935b3cdb1ffa5d84433f7c0
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/e-documents/carry-custom-fields-through-e-document-export-and-import.md
    title: "microsoft/BCQuality: Carry custom fields through e-document export and import"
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
    - to: object/codeunit/6165
      title: codeunit 6165 "EDoc PEPPOL BIS 3.0"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6100
      title: table 6100 "E-Document Purchase Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/6101
      title: table 6101 "E-Document Purchase Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/enum/6109
      title: enum 6109 "E-Doc. Read into Draft"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/6140
      title: codeunit 6140 "E-Doc. Import"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/6136
      title: codeunit 6136 "E-Document Create Purch. Doc."
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/e-documents/carry-custom-fields-through-e-document-export-and-import.md
layer: microsoft
kind: rule
domain: e-documents
bc_version:
  - 26..
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - OnAfterCreatePEPPOLXMLDocument
  - OnAfterProcessIncomingEDocument
  - SystemId
  - OnCreateNewPurchHdrOnBeforeRecRefInsert
  - GetCompleteInfoFromReceivedDocument
  - SourceDocumentHeader
  - IStructuredFormatReader
  - DesiredEndState
---

# Carry custom fields through e-document export and import

> Export. The format's Create gets the posted header and lines as temporary record refs. "E-Doc. Mapping".MapRecord fills them with RecordRef.Copy, so they also hold table extension fields.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/e-documents/carry-custom-fields-through-e-document-export-and-import.md) · microsoft layer · e-documents · BC 26.. · tier official · derived

## Description

**Export.** The format's `Create` gets the posted header and lines as temporary record refs. `"E-Doc. Mapping".MapRecord` fills them with `RecordRef.Copy`, so they also hold table extension fields. The value must already be on the posted table, for example on `Sales Invoice Header`; see mirror sales fields on every TransferFields target. The built-in `PEPPOL BIS 3.0` format is codeunit `"EDoc PEPPOL BIS 3.0"`. It builds the XML with the PEPPOL app's XMLports and then raises `OnAfterCreatePEPPOLXMLDocument`. That event passes the service, the E-Document, both record refs and the `Temp Blob`, so a subscriber can add an element to the finished XML.

**Import (BC29 and later for the staging extension shown here).** V2 import exists from BC26, but its `"E-Document Purchase Header"` and `"E-Document Purchase Line"` staging tables are public and extensible from BC29. Configure the service's `"Import Process"` to `Version 2.0` and verify the actual setting, especially on upgraded services that can still use V1. BC29 initializes the field to `Version 2.0` for new records; do not assume that default on BC26-28 or that it switches existing records. In V2 a reader, the `"E-Doc. Read into Draft"` value, fills the staging tables. The purchase-invoice finish step copies named staging fields into a new `Purchase Header`; it does not copy extension fields automatically. After a successful run, `"E-Doc. Import"` raises `OnAfterProcessIncomingEDocument` with the start and desired status. The created purchase header holds the E-Document's `SystemId` in `"E-Document Link"`.

The V1 events on `"E-Document Create Purch. Doc."`, such as `OnCreateNewPurchHdrOnBeforeRecRefInsert`, only run for a service set to `Version 1.0`. The same applies to the format's `GetCompleteInfoFromReceivedDocument`.

## Best Practice

For your own format, read the custom field from the `SourceDocumentHeader` record ref in `Create`. For PEPPOL, subscribe to `OnAfterCreatePEPPOLXMLDocument`. Read the field from the record ref and load the XML from the blob. For a UBL invoice, replace the existing `cbc:AccountingCost` if the custom field supplies the intended value. If it is absent, insert a single element before the first following sibling in the UBL sequence, not after the invoice lines. The example handles invoices, not credit notes; use the corresponding schema and namespaces for other document types.

For V2 import on BC29 and later, add the field to `"E-Document Purchase Header"` and to `Purchase Header`. Fill the staging field in your own `IStructuredFormatReader`, bound to a new `"E-Doc. Read into Draft"` value. Then subscribe to `OnAfterProcessIncomingEDocument`. When `DesiredEndState` is `Processed`, find the purchase header by `"E-Document Link"` and copy the value. If no header is linked, exit.

See the combined export/import sample (BC29 and later): [`carry-custom-fields-through-e-document-export-and-import.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/e-documents/carry-custom-fields-through-e-document-export-and-import.good.al).

## Anti Pattern

Use the V1 purchase-creation events for a service that runs the V2 import process. They never fire, so the field stays empty and no error shows it. Expecting Core to copy a staging extension field to `Purchase Header` because the names match fails for the same reason. Another mistake is to re-read the posted invoice by number in the PEPPOL subscriber instead of using the record ref. That bypasses the service's mapping rules.

See sample: [`carry-custom-fields-through-e-document-export-and-import.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/e-documents/carry-custom-fields-through-e-document-export-and-import.bad.al).

## References

- [UBL 2.1 Invoice schema, element order and cardinality](https://docs.oasis-open.org/ubl/os-UBL-2.1/xsd/maindoc/UBL-Invoice-2.1.xsd).
- [EDoc PEPPOL BIS 3.0, Create and OnAfterCreatePEPPOLXMLDocument](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/EDocument/App/src/Format/EDocPEPPOLBIS30.Codeunit.al).
- [E-Doc. Create Purchase Invoice, CreatePurchaseInvoice](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/EDocument/App/src/Processing/Import/FinishDraft/EDocCreatePurchaseInvoice.Codeunit.al).
- [E-Doc. Import, OnAfterProcessIncomingEDocument](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/EDocument/App/src/Processing/EDocImport.Codeunit.al).
- [Import E-Document Process, V1 and V2 dispatch](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/EDocument/App/src/Processing/Import/ImportEDocumentProcess.Codeunit.al).
- [E-Document Service, Import Process](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/EDocument/App/src/Service/EDocumentService.Table.al).
- [E-Document Purchase Header](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/EDocument/App/src/Processing/Import/Purchase/EDocumentPurchaseHeader.Table.al).

## Examples

- [Good: carry-custom-fields-through-e-document-export-and-import.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/e-documents/carry-custom-fields-through-e-document-export-and-import.good.al)
- [Bad: carry-custom-fields-through-e-document-export-and-import.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/e-documents/carry-custom-fields-through-e-document-export-and-import.bad.al)

## Names

- [ErrorInfo.SystemId(\[Guid\]) Method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/errorinfo/errorinfo-systemid-method) (names SystemId)
- [codeunit 6165 "EDoc PEPPOL BIS 3.0"](../../../../objects/codeunit/6165.md) (possibly related: a code span names it)
- [table 6100 "E-Document Purchase Header"](../../../../objects/table/6100.md) (possibly related: a code span names it)
- [table 6101 "E-Document Purchase Line"](../../../../objects/table/6101.md) (possibly related: a code span names it)
- [enum 6109 "E-Doc. Read into Draft"](../../../../objects/enum/6109.md) (possibly related: a code span names it)
- [codeunit 6140 "E-Doc. Import"](../../../../objects/codeunit/6140.md) (possibly related: a code span names it)
- [codeunit 6136 "E-Document Create Purch. Doc."](../../../../objects/codeunit/6136.md) (possibly related: a code span names it)

## Changed by

- [#298 Add AL guidance for data imports and document integrations](../../../../changes/bcquality/298.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
