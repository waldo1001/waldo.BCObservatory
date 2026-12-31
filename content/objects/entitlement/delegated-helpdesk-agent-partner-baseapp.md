---
id: object/entitlement/delegated-helpdesk-agent-partner-baseapp
type: object
title: Entitlement "Delegated Helpdesk agent - Partner BaseApp"
summary: Entitlement "Delegated Helpdesk agent - Partner BaseApp" in Base Application (System.Security.AccessControl). Present since at least BC23, still in BC30, changed in BC30.
tier: official
language: en
tags:
  - entitlement
  - base application
versions:
  introduced: null
  last_changed: "30"
  deprecated: null
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-31T00:37:27.119Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 7a8edc9ba1e76e80f2fa897d39d213d8bafef14c03e5132fba08fc9154f84d3c
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/a3a3c72edfe9f971c7a6a73dbcdf2881074a0e46/src/Layers/W1/BaseApp/Entitlements/DelegatedHelpdeskagentPartnerBaseApp.Entitlement.al
    title: src/Layers/W1/BaseApp/Entitlements/DelegatedHelpdeskagentPartnerBaseApp.Entitlement.al (releases/29.x)
    date: null
    commit: a3a3c72edfe9f971c7a6a73dbcdf2881074a0e46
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
    - change/bcapps/15545
object_type: entitlement
object_id: null
name: Delegated Helpdesk agent - Partner BaseApp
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

# Entitlement "Delegated Helpdesk agent - Partner BaseApp"

> Entitlement "Delegated Helpdesk agent - Partner BaseApp" in Base Application (System.Security.AccessControl). Present since at least BC23, still in BC30, changed in BC30.

Base Application · System.Security.AccessControl · BC23-30 · [source at a3a3c72e](https://github.com/microsoft/BCApps/blob/a3a3c72edfe9f971c7a6a73dbcdf2881074a0e46/src/Layers/W1/BaseApp/Entitlements/DelegatedHelpdeskagentPartnerBaseApp.Entitlement.al) · facts from BC29

## Recent changes

- 2026-12-22 [#15545 [Item Tracking] Audit tracking code changes on save with indirect insert permission](../../changes/bcapps/15545.md) (main, BC30, fix)

## Across versions

- Present in: BC23-30
- Changed (declaration) in: BC30

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "entitlement", object_name: "Delegated Helpdesk agent - Partner BaseApp")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
