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
  at: "2026-12-05T00:55:56.315Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: d4fd841831f47a321d744742a13e4c25ee8c73c03052544727c770bbbfc17b53
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/f53bb0f1ecd89fde9f133f9dcaf5bf43cf5f2671/src/Apps/W1/PayablesAgent/app/Flows/Execution/AgentWorkspace/PayablesAgentProfile.Profile.al
    title: src/Apps/W1/PayablesAgent/app/Flows/Execution/AgentWorkspace/PayablesAgentProfile.Profile.al (main)
    date: null
    commit: f53bb0f1ecd89fde9f133f9dcaf5bf43cf5f2671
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
    - change/bcapps/14848
    - change/bcapps/13361
  related:
    - to: https://learn.microsoft.com/dynamics365/business-central/payables-agent
      title: Payables Agent Overview in Business Central
      label: possibly related
      why: Documents Payables Agent autonomous AI agent processing vendor invoices and credit notes from email.
      by: model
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

PayablesAgent · Microsoft.Agent.PayablesAgent · BC30 · [source at f53bb0f1](https://github.com/microsoft/BCApps/blob/f53bb0f1ecd89fde9f133f9dcaf5bf43cf5f2671/src/Apps/W1/PayablesAgent/app/Flows/Execution/AgentWorkspace/PayablesAgentProfile.Profile.al) · facts from BC30

## Properties

| Property | Value |
|---|---|
| Caption | 'Payables Agent (Copilot) v2', Locked = true |

## Recent changes

- 2026-12-04 [#14848 Payables Agent V2: make Item References read-only for the agent](../../changes/bcapps/14848.md) (main, BC30, fix)
- 2026-11-14 [#13361 Foundation for Payables Agent V2.0](../../changes/bcapps/13361.md) (main, BC30, refactor, added)

## Across versions

- Present in: BC30
- Changed (declaration) in: none

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Payables Agent Overview in Business Central](https://learn.microsoft.com/dynamics365/business-central/payables-agent) — possibly related: Documents Payables Agent autonomous AI agent processing vendor invoices and credit notes from email. (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "profile", object_name: "Payables Agent Profile")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
