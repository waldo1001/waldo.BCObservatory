---
id: object/pagecustomization/pa-deferral-template-list
type: object
title: Page customization "PA Deferral Template List"
summary: Page customization "PA Deferral Template List" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC29, still in BC30.
tier: official
language: en
tags:
  - pagecustomization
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
  at: "2026-12-05T00:55:56.315Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 845740dccc4c10aaab22c85491ede53f9ebfc909e69c2d583f501e9edb50b9ed
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/449d6f46a5c26499f1b13736cc4dd2d1768a9b78/src/Apps/W1/PayablesAgent/app/Profile/PageCustomizations/PADeferralTemplateList.PageCust.al
    title: src/Apps/W1/PayablesAgent/app/Profile/PageCustomizations/PADeferralTemplateList.PageCust.al (releases/29.x)
    date: null
    commit: 449d6f46a5c26499f1b13736cc4dd2d1768a9b78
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
    - change/bcapps/7546
  related:
    - to: https://learn.microsoft.com/dynamics365/business-central/payables-agent-setup
      title: Set Up Payables Agent in Business Central
      label: possibly related
      why: Page customization for deferral templates; Learn page covers Payables Agent configuration and setup.
      by: model
object_type: pagecustomization
object_id: null
name: PA Deferral Template List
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

# Page customization "PA Deferral Template List"

> Page customization "PA Deferral Template List" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC29, still in BC30.

PayablesAgent · Microsoft.Agent.PayablesAgent · BC29-30 · [source at 449d6f46](https://github.com/microsoft/BCApps/blob/449d6f46a5c26499f1b13736cc4dd2d1768a9b78/src/Apps/W1/PayablesAgent/app/Profile/PageCustomizations/PADeferralTemplateList.PageCust.al) · facts from BC29

## Recent changes

- 2026-11-14 [#13361 Foundation for Payables Agent V2.0](../../changes/bcapps/13361.md) (main, BC30, refactor, renamed)
- 2026-08-18 [#7546 [Payables Agent] Agent-driven line matching](../../changes/bcapps/7546.md) (main, BC30, feature, added)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Set Up Payables Agent in Business Central](https://learn.microsoft.com/dynamics365/business-central/payables-agent-setup) — possibly related: Page customization for deferral templates; Learn page covers Payables Agent configuration and setup. (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "pagecustomization", object_name: "PA Deferral Template List")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
