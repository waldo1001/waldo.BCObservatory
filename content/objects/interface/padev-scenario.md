---
id: object/interface/padev-scenario
type: object
title: Interface "PADev Scenario"
summary: Interface "PADev Scenario" in PayablesAgentDevelopmentTools (Microsoft.Agent.PayablesAgent). 6 public procedures. Introduced in BC30.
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
  input_hash: 8e121b5df3334c9e987891ff343294dd739532ceb8726efba1acc195c80a2058
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/37d70ff7fcd5cb420af4847fde981b3b84c10fcf/src/Apps/W1/PayablesAgentDevelopmentTools/app/src/Scenarios/PADevScenario.Interface.al
    title: src/Apps/W1/PayablesAgentDevelopmentTools/app/src/Scenarios/PADevScenario.Interface.al (main)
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
name: PADev Scenario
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
  procedures: 6
  events: 0
  subscribers: 0
relations:
  out: 0
  referenced_by: 0
  pages: 0
  extended_by: 0
  event_subscribers: 0
  calls: 2
  called_by: 0
  implements: 0
  implemented_by: 0
---

# Interface "PADev Scenario"

> Interface "PADev Scenario" in PayablesAgentDevelopmentTools (Microsoft.Agent.PayablesAgent). 6 public procedures. Introduced in BC30.

PayablesAgentDevelopmentTools · Microsoft.Agent.PayablesAgent · BC30 · [source at 37d70ff7](https://github.com/microsoft/BCApps/blob/37d70ff7fcd5cb420af4847fde981b3b84c10fcf/src/Apps/W1/PayablesAgentDevelopmentTools/app/src/Scenarios/PADevScenario.Interface.al) · facts from BC30

## Properties

| Property | Value |
|---|---|
| Access | Internal |

## Procedures

- `GetDescription(): Text`
- `GetExpectedBehavior(): Text`
- `GetVariants(var Variant: Record "PADev Scenario Variant" temporary)`
- `GetPdfResourceName(VariantCode: Code[20]): Text`
- `Declare(VariantCode: Code[20]; var Declarations: Codeunit "PADev Scenario Declarations")`
- `Prepare(VariantCode: Code[20])`

## Calls

From the extracted call graph of BC30 (graphify-al on the snapshot checkout): calls whose target is known from a declared type or an `Object::"Name"` argument. Interface dispatch and calls through events are not counted, so the list is not complete.

- [Codeunit 133301 "PADev Scenario Preparation"](../codeunit/133301.md) (1 call: `Prepare → CleanCompany`)
- [Codeunit 133302 "PADev Scenario Declarations"](../codeunit/133302.md) (1 call: `Prepare → CreateFixtures`)

## Recent changes

- 2026-12-17 [#15235 Developer tools for the PA](../../changes/bcapps/15235.md) (main, BC30, feature, added)

## Across versions

- Present in: BC30
- Changed (declaration) in: none

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). The call sections above are our own, per object, from the BC30 call graph. For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "interface", object_name: "PADev Scenario")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
