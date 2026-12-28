---
id: object/interface/exportoptionssaft
type: object
title: Interface "ExportOptionsSAFT"
summary: Interface "ExportOptionsSAFT" in SAF-T (Microsoft.Finance.AuditFileExport). 1 public procedures. Introduced in BC29, still in BC30.
tier: official
language: en
tags:
  - interface
  - saf-t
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
  input_hash: 8d8d629c6d0a9d3ec91ac3117b1d404b23ee9ce28637d5e540db5ceb955fb9ea
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/0a758ff58aab22c0f4c145f1e7877a56dd11adb7/src/Apps/W1/SAF-T/app/src/ExportEngineSAFT/ExportOptionsSAFT.Interface.al
    title: src/Apps/W1/SAF-T/app/src/ExportEngineSAFT/ExportOptionsSAFT.Interface.al (releases/29.x)
    date: null
    commit: 0a758ff58aab22c0f4c145f1e7877a56dd11adb7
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
    - change/bcapps/14860
object_type: interface
object_id: null
name: ExportOptionsSAFT
namespace: Microsoft.Finance.AuditFileExport
app: SAF-T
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
counts:
  fields: 0
  procedures: 1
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
  implemented_by: 3
---

# Interface "ExportOptionsSAFT"

> Interface "ExportOptionsSAFT" in SAF-T (Microsoft.Finance.AuditFileExport). 1 public procedures. Introduced in BC29, still in BC30.

SAF-T · Microsoft.Finance.AuditFileExport · BC29-30 · [source at 0a758ff5](https://github.com/microsoft/BCApps/blob/0a758ff58aab22c0f4c145f1e7877a56dd11adb7/src/Apps/W1/SAF-T/app/src/ExportEngineSAFT/ExportOptionsSAFT.Interface.al) · facts from BC29

## Procedures

- `GetExportOptions(AuditFileExportHeader: Record "Audit File Export Header"; var ExportOptions: Codeunit "Xml Helper SAF-T Public")`

## Implemented by

- [Codeunit 13689 "Xml Data Handling SAF-T DK"](../codeunit/13689.md)
- [Codeunit 5282 "Xml Data Handling SAF-T"](../codeunit/5282.md)
- [Enum 5280 "SAF-T Modification"](../enum/5280.md)

## Recent changes

- 2026-12-08 [#14860 [DK] Support SAF-T Financial format version 2.1](../../changes/bcapps/14860.md) (main, BC30, feature, added)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). The call sections above are our own, per object, from the BC29 call graph. For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "interface", object_name: "ExportOptionsSAFT")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
