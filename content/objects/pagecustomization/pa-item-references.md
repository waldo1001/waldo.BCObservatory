---
id: object/pagecustomization/pa-item-references
type: object
title: Page customization "PA Item References"
summary: Page customization "PA Item References" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC30.
tier: official
language: en
tags:
  - pagecustomization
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
  at: "2026-12-29T00:56:16.646Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 88b24189513c794c50118766c2f446daba6ec35f2f5b1f6f71ba3899ea111195
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/37d70ff7fcd5cb420af4847fde981b3b84c10fcf/src/Apps/W1/PayablesAgent/app/Flows/Execution/AgentWorkspace/PAItemReferences.PageCust.al
    title: src/Apps/W1/PayablesAgent/app/Flows/Execution/AgentWorkspace/PAItemReferences.PageCust.al (main)
    date: null
    commit: 37d70ff7fcd5cb420af4847fde981b3b84c10fcf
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
object_type: pagecustomization
object_id: null
name: PA Item References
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

# Page customization "PA Item References"

> Page customization "PA Item References" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC30.

PayablesAgent · Microsoft.Agent.PayablesAgent · BC30 · [source at 37d70ff7](https://github.com/microsoft/BCApps/blob/37d70ff7fcd5cb420af4847fde981b3b84c10fcf/src/Apps/W1/PayablesAgent/app/Flows/Execution/AgentWorkspace/PAItemReferences.PageCust.al) · facts from BC30

## Recent changes

- 2026-12-04 [#14848 Payables Agent V2: make Item References read-only for the agent](../../changes/bcapps/14848.md) (main, BC30, fix, added)

## Across versions

- Present in: BC30
- Changed (declaration) in: none

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "pagecustomization", object_name: "PA Item References")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
