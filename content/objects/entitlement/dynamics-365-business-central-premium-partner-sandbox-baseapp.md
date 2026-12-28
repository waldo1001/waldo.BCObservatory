---
id: object/entitlement/dynamics-365-business-central-premium-partner-sandbox-baseapp
type: object
title: Entitlement "Dynamics 365 Business Central Premium Partner Sandbox BaseApp"
summary: Entitlement "Dynamics 365 Business Central Premium Partner Sandbox BaseApp" in Base Application (System.Security.AccessControl). Present since at least BC23, still in BC30, changed in BC30.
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
  at: "2026-12-28T00:55:41.872Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: d6f2f521ad1e36b2386f6288f796945161c9f8411af207f645394887ce56ed19
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/0a758ff58aab22c0f4c145f1e7877a56dd11adb7/src/Layers/W1/BaseApp/Entitlements/Dynamics365BusinessCentralPremiumPartnerSandboxBaseApp.Entitlement.al
    title: src/Layers/W1/BaseApp/Entitlements/Dynamics365BusinessCentralPremiumPartnerSandboxBaseApp.Entitlement.al (releases/29.x)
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
    - change/bcapps/15545
object_type: entitlement
object_id: null
name: Dynamics 365 Business Central Premium Partner Sandbox BaseApp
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

# Entitlement "Dynamics 365 Business Central Premium Partner Sandbox BaseApp"

> Entitlement "Dynamics 365 Business Central Premium Partner Sandbox BaseApp" in Base Application (System.Security.AccessControl). Present since at least BC23, still in BC30, changed in BC30.

Base Application · System.Security.AccessControl · BC23-30 · [source at 0a758ff5](https://github.com/microsoft/BCApps/blob/0a758ff58aab22c0f4c145f1e7877a56dd11adb7/src/Layers/W1/BaseApp/Entitlements/Dynamics365BusinessCentralPremiumPartnerSandboxBaseApp.Entitlement.al) · facts from BC29

## Recent changes

- 2026-12-22 [#15545 [Item Tracking] Audit tracking code changes on save with indirect insert permission](../../changes/bcapps/15545.md) (main, BC30, fix)

## Across versions

- Present in: BC23-30
- Changed (declaration) in: BC30

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "entitlement", object_name: "Dynamics 365 Business Central Premium Partner Sandbox BaseApp")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
