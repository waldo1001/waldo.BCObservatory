---
id: object/pagecustomization/pa-vendors
type: object
title: Page customization "PA Vendors"
summary: Page customization "PA Vendors" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC29, still in BC30.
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
  at: "2026-12-03T01:00:55.314Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 6b39f4db1ebd75fb811f10fbfb21b32857583beb83fa40a040f3c9894e896e79
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/89c40e2c7d68aa3c2d423847e2974832c4cd9f87/src/Apps/W1/PayablesAgent/app/Profile/PageCustomizations/PAVendors.PageCust.al
    title: src/Apps/W1/PayablesAgent/app/Profile/PageCustomizations/PAVendors.PageCust.al (releases/29.x)
    date: null
    commit: 89c40e2c7d68aa3c2d423847e2974832c4cd9f87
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
    - to: https://learn.microsoft.com/dynamics365/business-central/payables-agent-known-senders
      title: Manage known senders for Payables Agent
      label: possibly related
      why: Vendors page customization; Learn page covers managing known senders in Payables Agent.
      by: model
object_type: pagecustomization
object_id: null
name: PA Vendors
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

# Page customization "PA Vendors"

> Page customization "PA Vendors" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC29, still in BC30.

PayablesAgent · Microsoft.Agent.PayablesAgent · BC29-30 · [source at 89c40e2c](https://github.com/microsoft/BCApps/blob/89c40e2c7d68aa3c2d423847e2974832c4cd9f87/src/Apps/W1/PayablesAgent/app/Profile/PageCustomizations/PAVendors.PageCust.al) · facts from BC29

## Recent changes

- 2026-11-14 [#13361 Foundation for Payables Agent V2.0](../../changes/bcapps/13361.md) (main, BC30, refactor, renamed)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Manage known senders for Payables Agent](https://learn.microsoft.com/dynamics365/business-central/payables-agent-known-senders) — possibly related: Vendors page customization; Learn page covers managing known senders in Payables Agent. (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "pagecustomization", object_name: "PA Vendors")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
