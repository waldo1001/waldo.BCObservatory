---
id: object/profile/payables-agent-profile
type: object
title: Profile "Payables Agent Profile"
summary: Profile "Payables Agent Profile" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC30.
tier: official
language: en
tags:
  - profile
  - payablesagent
versions:
  introduced: "30"
  last_changed: null
  deprecated: null
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-11-30T11:06:24.632Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: d781b839e26badb68242539d0c757599945ca37a668b629c8790ba2787b790cc
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/4d60d10920084a35a6231e5a0ffbd0577b0c399e/src/Apps/W1/PayablesAgent/app/Flows/Execution/AgentWorkspace/PayablesAgentProfile.Profile.al
    title: src/Apps/W1/PayablesAgent/app/Flows/Execution/AgentWorkspace/PayablesAgentProfile.Profile.al (main)
    date: null
    commit: 4d60d10920084a35a6231e5a0ffbd0577b0c399e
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
object_type: profile
object_id: null
name: Payables Agent Profile
namespace: Microsoft.Agent.PayablesAgent
app: PayablesAgent
extends: null
first_version: "30"
last_version: "30"
present_in:
  - "30"
changed_in: []
source_major: "30"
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

# Profile "Payables Agent Profile"

> Profile "Payables Agent Profile" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC30.

PayablesAgent · Microsoft.Agent.PayablesAgent · BC30 · [source at 4d60d109](https://github.com/microsoft/BCApps/blob/4d60d10920084a35a6231e5a0ffbd0577b0c399e/src/Apps/W1/PayablesAgent/app/Flows/Execution/AgentWorkspace/PayablesAgentProfile.Profile.al) · facts from BC30

## Properties

| Property | Value |
|---|---|
| Caption | 'Payables Agent (Copilot) v2', Locked = true |

## Across versions

- Present in: BC30
- Changed (declaration) in: none

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "profile", object_name: "Payables Agent Profile")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
