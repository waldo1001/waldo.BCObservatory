---
id: object/entitlement/payables-agent
type: object
title: Entitlement "Payables Agent"
summary: Entitlement "Payables Agent" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC29, still in BC30.
tier: official
language: en
tags:
  - entitlement
  - payablesagent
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
  at: "2026-12-10T00:59:00.937Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: ece2a4c127b01142d24f85387cfd814df4134fa845dc851174b7bcc535889996
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/df528c7edb1f959e90e2135bf918a8c1a580e609/src/Apps/W1/PayablesAgent/app/PermissionSets/PayablesAgent.Entitlement.al
    title: src/Apps/W1/PayablesAgent/app/PermissionSets/PayablesAgent.Entitlement.al (releases/29.x)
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
    - change/bcapps/13361
  related:
    - to: https://learn.microsoft.com/dynamics365/business-central/payables-agent
      title: Payables Agent Overview in Business Central
      label: possibly related
      why: Documents Payables Agent feature that the entitlement controls access to
      by: model
    - to: https://learn.microsoft.com/dynamics365/business-central/payables-agent-setup
      title: Set Up Payables Agent in Business Central
      label: possibly related
      why: Documents setup and configuration of Payables Agent functionality
      by: model
object_type: entitlement
object_id: null
name: Payables Agent
namespace: Microsoft.Agent.PayablesAgent
app: PayablesAgent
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

# Entitlement "Payables Agent"

> Entitlement "Payables Agent" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC29, still in BC30.

PayablesAgent · Microsoft.Agent.PayablesAgent · BC29-30 · [source at df528c7e](https://github.com/microsoft/BCApps/blob/df528c7edb1f959e90e2135bf918a8c1a580e609/src/Apps/W1/PayablesAgent/app/PermissionSets/PayablesAgent.Entitlement.al) · facts from BC29

## Recent changes

- 2026-11-14 [#13361 Foundation for Payables Agent V2.0](../../changes/bcapps/13361.md) (main, BC30, refactor, renamed)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Payables Agent Overview in Business Central](https://learn.microsoft.com/dynamics365/business-central/payables-agent) — possibly related: Documents Payables Agent feature that the entitlement controls access to (model-linked)
- [Set Up Payables Agent in Business Central](https://learn.microsoft.com/dynamics365/business-central/payables-agent-setup) — possibly related: Documents setup and configuration of Payables Agent functionality (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "entitlement", object_name: "Payables Agent")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
