---
id: object/controladdin/earlyaccesspreviewbanner
type: object
title: Control add-in "EarlyAccessPreviewBanner"
summary: Control add-in "EarlyAccessPreviewBanner" in System Application (System.Environment.Configuration). Introduced in BC28, still in BC30, changed in BC30.
tier: official
language: en
tags:
  - controladdin
  - system application
versions:
  introduced: "28"
  last_changed: "30"
  deprecated: null
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-29T00:56:16.646Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 13b4225febed6b5def02175a86164131d2bb2d85829e748a0bb350b5276971eb
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/bdd9ce44e2f2ebc86714eeb9450b424998fd1a4a/src/System%20Application/App/Guided%20Experience/src/Early%20Access%20Preview/EarlyAccessPreviewBanner.ControlAddin.al
    title: src/System Application/App/Guided Experience/src/Early Access Preview/EarlyAccessPreviewBanner.ControlAddin.al (releases/29.x)
    date: null
    commit: bdd9ce44e2f2ebc86714eeb9450b424998fd1a4a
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
    - change/bcapps/15348
object_type: controladdin
object_id: null
name: EarlyAccessPreviewBanner
namespace: System.Environment.Configuration
app: System Application
extends: null
first_version: "28"
last_version: "30"
present_in:
  - "28"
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
  procedures: 0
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

# Control add-in "EarlyAccessPreviewBanner"

> Control add-in "EarlyAccessPreviewBanner" in System Application (System.Environment.Configuration). Introduced in BC28, still in BC30, changed in BC30.

System Application · System.Environment.Configuration · BC28-30 · [source at bdd9ce44](https://github.com/microsoft/BCApps/blob/bdd9ce44e2f2ebc86714eeb9450b424998fd1a4a/src/System%20Application/App/Guided%20Experience/src/Early%20Access%20Preview/EarlyAccessPreviewBanner.ControlAddin.al) · facts from BC29

## Recent changes

- 2026-12-18 [#15348 List financial report row and column definition preview in EAP](../../changes/bcapps/15348.md) (main, BC30, feature)

## Across versions

- Present in: BC28-30
- Changed (declaration) in: BC30

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "controladdin", object_name: "EarlyAccessPreviewBanner")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
