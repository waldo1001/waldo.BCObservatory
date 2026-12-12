---
id: object/interface/peppol-document-info-provider
type: object
title: Interface "PEPPOL Document Info Provider"
summary: Interface "PEPPOL Document Info Provider" in PEPPOL (Microsoft.Peppol). 9 public procedures. Introduced in BC29, still in BC30, changed in BC30.
tier: official
language: en
tags:
  - interface
  - peppol
versions:
  introduced: "29"
  last_changed: "30"
  deprecated: null
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-12T00:58:25.069Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 59d0933190fa0289d47fd54b49ccc0661c87d1b7baca887d73f2ead0f841fbff
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/1dfb6cbeb9e71e46e3d6b0a55d3850e4e8ef08c3/src/Apps/W1/PEPPOL/app/src/Interfaces/PEPPOLDocumentInfoProvider.Interface.al
    title: src/Apps/W1/PEPPOL/app/src/Interfaces/PEPPOLDocumentInfoProvider.Interface.al (releases/29.x)
    date: null
    commit: 1dfb6cbeb9e71e46e3d6b0a55d3850e4e8ef08c3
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
    - change/bcapps/13737
    - change/bcapps/13733
object_type: interface
object_id: null
name: PEPPOL Document Info Provider
namespace: Microsoft.Peppol
app: PEPPOL
extends: null
first_version: "29"
last_version: "30"
present_in:
  - "29"
  - "30"
changed_in:
  - "30"
source_major: "29"
obsolete: null
countries: []
ms_search_form_ids: []
counts:
  fields: 0
  procedures: 9
  events: 0
  subscribers: 0
relations:
  out: 0
  referenced_by: 0
  pages: 0
  extended_by: 0
  event_subscribers: 0
  calls: 0
  called_by: 0
  implements: 0
  implemented_by: 0
---

# Interface "PEPPOL Document Info Provider"

> Interface "PEPPOL Document Info Provider" in PEPPOL (Microsoft.Peppol). 9 public procedures. Introduced in BC29, still in BC30, changed in BC30.

PEPPOL · Microsoft.Peppol · BC29-30 · [source at 1dfb6cbe](https://github.com/microsoft/BCApps/blob/1dfb6cbeb9e71e46e3d6b0a55d3850e4e8ef08c3/src/Apps/W1/PEPPOL/app/src/Interfaces/PEPPOLDocumentInfoProvider.Interface.al) · facts from BC29

## Procedures

- `GetGeneralInfo(SalesHeader: Record "Sales Header"; var ID: Text; var IssueDate: Text; var InvoiceTypeCode: Text; var InvoiceTypeCodeListID: Text; var Note: Text; var TaxPointDate: Text; var DocumentCurrencyCode: Text; var DocumentCurrencyCodeListID: Text; var TaxCurrencyCode: Text; var TaxCurrencyCodeListID: Text; var AccountingCost: Text)`
- `GetGeneralInfoBIS(SalesHeader: Record "Sales Header"; var ID: Text; var IssueDate: Text; var InvoiceTypeCode: Text; var Note: Text; var TaxPointDate: Text; var DocumentCurrencyCode: Text; var AccountingCost: Text)`: Gets general information for PEPPOL BIS format document creation.
- `GetInvoicePeriodInfo(var StartDate: Text; var EndDate: Text)`: Gets invoice period information for PEPPOL documents.
- `GetOrderReferenceInfo(SalesHeader: Record "Sales Header"; var OrderReferenceID: Text)`: Gets order reference information from the sales header.
- `GetOrderReferenceInfoBIS(SalesHeader: Record "Sales Header"; var OrderReferenceID: Text)`: Gets order reference information for PEPPOL BIS format.
- `GetContractDocRefInfo(SalesHeader: Record "Sales Header"; var ContractDocumentReferenceID: Text; var DocumentTypeCode: Text; var ContractRefDocTypeCodeListID: Text; var DocumentType: Text)`: Gets contract document reference information from the sales header.
- `GetBuyerReference(SalesHeader: Record "Sales Header"): Text`: Gets the buyer reference from the sales header.
- `GetCrMemoBillingReferenceInfo(SalesCrMemoHeader: Record "Sales Cr.Memo Header"; var InvoiceDocRefID: Text; var InvoiceDocRefIssueDate: Text)`: Gets credit memo billing reference information for referencing the original invoice.
- `GetCrMemoBillingReferenceInfo(SalesCrMemoHeader: Record "Sales Cr.Memo Header"; var InvoiceDocRefID: Text; var InvoiceDocRefIssueDate: Text; ProcessedDocType: Option Sale,Service)`: Gets billing reference information using the original credit memo document type.

## Recent changes

- 2026-12-08 [#13737 Bug 658069: [29.x] ICM 21000000019532: Original invoice reference (BT-25) missing from XRechnung and ZUGFeRD credit memo exports](../../changes/bcapps/13737.md) (releases/29.x, BC29, fix)
- 2026-12-08 [#13733 Add original invoice references to XRechnung and ZUGFeRD credit memos](../../changes/bcapps/13733.md) (main, BC30, feature)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: BC30

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "interface", object_name: "PEPPOL Document Info Provider")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
