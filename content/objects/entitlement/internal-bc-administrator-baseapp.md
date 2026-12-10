---
id: object/entitlement/internal-bc-administrator-baseapp
type: object
title: Entitlement "Internal BC Administrator BaseApp"
summary: Entitlement "Internal BC Administrator BaseApp" in Base Application (System.Security.AccessControl). Present since at least BC23, still in BC30.
tier: official
language: en
tags:
  - entitlement
  - base application
versions:
  introduced: null
  last_changed: null
  deprecated: null
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-10T00:59:00.937Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 13b78b60d1c60b32a50cc24204a7ace7742df77b6b80049e93f972392d86ba7b
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/df528c7edb1f959e90e2135bf918a8c1a580e609/src/Layers/W1/BaseApp/Entitlements/InternalBCAdministratorBaseApp.Entitlement.al
    title: src/Layers/W1/BaseApp/Entitlements/InternalBCAdministratorBaseApp.Entitlement.al (releases/29.x)
    date: null
    commit: df528c7edb1f959e90e2135bf918a8c1a580e609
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
    - change/bcapps/11156
object_type: entitlement
object_id: null
name: Internal BC Administrator BaseApp
namespace: System.Security.AccessControl
app: Base Application
extends: null
first_version: "23"
last_version: "30"
present_in:
  - "23"
  - "24"
  - "25"
  - "26"
  - "27"
  - "28"
  - "29"
  - "30"
changed_in: []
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

# Entitlement "Internal BC Administrator BaseApp"

> Entitlement "Internal BC Administrator BaseApp" in Base Application (System.Security.AccessControl). Present since at least BC23, still in BC30.

Base Application · System.Security.AccessControl · BC23-30 · [source at df528c7e](https://github.com/microsoft/BCApps/blob/df528c7edb1f959e90e2135bf918a8c1a580e609/src/Layers/W1/BaseApp/Entitlements/InternalBCAdministratorBaseApp.Entitlement.al) · facts from BC29

## Recent changes

- 2026-12-03 [#11156 Allow controlled changes to item tracking codes](../../changes/bcapps/11156.md) (main, BC30, feature)

## Across versions

- Present in: BC23-30
- Changed (declaration) in: none

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "entitlement", object_name: "Internal BC Administrator BaseApp")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
