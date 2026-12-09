---
id: object/controladdin/pdf-viewer
type: object
title: Control add-in "PDF Viewer"
summary: Control add-in "PDF Viewer" in EDocument. 4 public procedures. Introduced in BC29, gone after BC29. Obsolete (Pending since 27.0).
tier: official
language: en
tags:
  - controladdin
  - edocument
versions:
  introduced: "29"
  last_changed: null
  deprecated: "27.0"
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-09T00:56:55.093Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: a0f2ff8801d37086243a0fdb8192ab9d62b8cc693962d433a53c8366d4351212
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/fd171cd3442bc7197a22ebf1168d2efcd83f72e4/src/Apps/W1/EDocument/app/src/ControlAddIn/PDFViewer.ControlAddIn.al
    title: src/Apps/W1/EDocument/app/src/ControlAddIn/PDFViewer.ControlAddIn.al (releases/29.x)
    date: null
    commit: fd171cd3442bc7197a22ebf1168d2efcd83f72e4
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
object_type: controladdin
object_id: null
name: PDF Viewer
namespace: null
app: EDocument
extends: null
first_version: "29"
last_version: "29"
present_in:
  - "29"
changed_in: []
source_major: "29"
obsolete:
  state: Pending
  tag: "27.0"
  reason: Replaced by platform support
countries: []
ms_search_form_ids: []
counts:
  fields: 0
  procedures: 4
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
---

# Control add-in "PDF Viewer"

> Control add-in "PDF Viewer" in EDocument. 4 public procedures. Introduced in BC29, gone after BC29. Obsolete (Pending since 27.0).

EDocument · BC29 · [source at fd171cd3](https://github.com/microsoft/BCApps/blob/fd171cd3442bc7197a22ebf1168d2efcd83f72e4/src/Apps/W1/EDocument/app/src/ControlAddIn/PDFViewer.ControlAddIn.al) · facts from BC29

## Properties

| Property | Value |
|---|---|
| ObsoleteState | Pending |
| ObsoleteTag | 27.0 |
| ObsoleteReason | Replaced by platform support |

## Procedures

- `LoadPDF(PDFDocument: Text)`
- `NextPage()`
- `PreviousPage()`
- `SetVisible(IsVisible: Boolean)`

## Across versions

- Present in: BC29
- Changed (declaration) in: none
- Obsolete: Pending since 27.0, "Replaced by platform support"

## Deprecations

- object: Pending 27.0 (#if not CLEAN27), "Replaced by platform support"

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "controladdin", object_name: "PDF Viewer")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
