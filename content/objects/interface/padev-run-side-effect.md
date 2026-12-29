---
id: object/interface/padev-run-side-effect
type: object
title: Interface "PADev Run Side Effect"
summary: Interface "PADev Run Side Effect" in PayablesAgentDevelopmentTools (Microsoft.Agent.PayablesAgent). 3 public procedures. Introduced in BC30.
tier: official
language: en
tags:
  - interface
  - payablesagentdevelopmenttools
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
  input_hash: 2fbda4bc1f8339c28385649674a5eb7fac292e547abeefa10e4bb7e5354d8457
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/37d70ff7fcd5cb420af4847fde981b3b84c10fcf/src/Apps/W1/PayablesAgentDevelopmentTools/app/src/SideEffects/PADevRunSideEffect.Interface.al
    title: src/Apps/W1/PayablesAgentDevelopmentTools/app/src/SideEffects/PADevRunSideEffect.Interface.al (main)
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
    - change/bcapps/15235
object_type: interface
object_id: null
name: PADev Run Side Effect
namespace: Microsoft.Agent.PayablesAgent
app: PayablesAgentDevelopmentTools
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
  procedures: 3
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
  implemented_by: 2
---

# Interface "PADev Run Side Effect"

> Interface "PADev Run Side Effect" in PayablesAgentDevelopmentTools (Microsoft.Agent.PayablesAgent). 3 public procedures. Introduced in BC30.

PayablesAgentDevelopmentTools · Microsoft.Agent.PayablesAgent · BC30 · [source at 37d70ff7](https://github.com/microsoft/BCApps/blob/37d70ff7fcd5cb420af4847fde981b3b84c10fcf/src/Apps/W1/PayablesAgentDevelopmentTools/app/src/SideEffects/PADevRunSideEffect.Interface.al) · facts from BC30

## Properties

| Property | Value |
|---|---|
| Access | Internal |

## Procedures

- `Describe(): Text`
- `Find(var Found: List of [RecordId])`
- `Delete(Found: RecordId)`

## Implemented by

- [Codeunit 133309 "PADev Purch. Doc. Side Effect"](../codeunit/133309.md)
- [Codeunit 133317 "PADev New Vendor Side Effect"](../codeunit/133317.md)

## Recent changes

- 2026-12-17 [#15235 Developer tools for the PA](../../changes/bcapps/15235.md) (main, BC30, feature, added)

## Across versions

- Present in: BC30
- Changed (declaration) in: none

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). The call sections above are our own, per object, from the BC30 call graph. For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "interface", object_name: "PADev Run Side Effect")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
