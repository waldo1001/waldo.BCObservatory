---
id: object/interface/iris-xml-schema-us
type: object
title: Interface "IRIS XML Schema" (US)
summary: Interface "IRIS XML Schema" (US) in the US country layer (Microsoft.Finance.VAT.Reporting). 3 public procedures. Introduced in BC29, still in BC30.
tier: official
language: en
tags:
  - interface
  - us layer
versions:
  introduced: "29"
  last_changed: null
  deprecated: null
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-28T00:55:41.872Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 80a56ccaa6307ec7288bc7e65566ae961517cda8944b5ecbcdbdec98f4afc0c4
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/0a758ff58aab22c0f4c145f1e7877a56dd11adb7/src/Apps/US/IRSForms/app/src/Interface/IRISXmlSchema.Interface.al
    title: src/Apps/US/IRSForms/app/src/Interface/IRISXmlSchema.Interface.al (releases/29.x)
    date: null
    commit: 0a758ff58aab22c0f4c145f1e7877a56dd11adb7
    t: null
    quote: null
links:
  learn: []
  objects: []
  features: []
  topics: []
  localizations:
    - localization/us
  videos: []
  posts: []
  guidelines: []
  changes:
    - change/bcapps/14388
object_type: interface
object_id: null
name: IRIS XML Schema
namespace: Microsoft.Finance.VAT.Reporting
app: IRSForms
extends: null
first_version: "29"
last_version: "30"
present_in:
  - "29"
  - "30"
changed_in: []
source_major: "29"
obsolete: null
countries: []
ms_search_form_ids: []
country: US
counts:
  fields: 0
  procedures: 3
  events: 0
  subscribers: 0
relations:
  out: 0
  referenced_by: 0
  pages: 0
  extended_by: 0
  event_subscribers: 0
---

# Interface "IRIS XML Schema" (US)

> Interface "IRIS XML Schema" (US) in the US country layer (Microsoft.Finance.VAT.Reporting). 3 public procedures. Introduced in BC29, still in BC30.

US country layer · Microsoft.Finance.VAT.Reporting · BC29-30 · [source at 0a758ff5](https://github.com/microsoft/BCApps/blob/0a758ff58aab22c0f4c145f1e7877a56dd11adb7/src/Apps/US/IRSForms/app/src/Interface/IRISXmlSchema.Interface.al) · facts from BC29

An object of the [US localization](../../localizations/us.md), not part of W1.

## Procedures

- `GetVersionText(): Text`
- `ValidateTransmission(Transmission: Record "Transmission IRIS")`
- `CreateTransmissionXmlContent(var Transmission: Record "Transmission IRIS"; TransmissionType: Enum "Transmission Type IRIS"; CorrectionToZeroMode: Boolean; var UniqueTransmissionId: Text[100]; var TempDocHeader: Record "IRS 1099 Form Doc. Header" temporary; var TempBlob: Codeunit "Temp Blob")`

## Recent changes

- 2026-12-01 [#14388 [IRS Forms] Prepare IRIS for tax year 2026](../../changes/bcapps/14388.md) (main, BC30, feature, added)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "interface", object_name: "IRIS XML Schema")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.

A US country object, not part of W1: the default corpus does not have it; `bcatlas_list_countries` shows which countries the atlas has.
