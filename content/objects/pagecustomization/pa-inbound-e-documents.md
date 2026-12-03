---
id: object/pagecustomization/pa-inbound-e-documents
type: object
title: Page customization "PA Inbound E-Documents"
summary: Page customization "PA Inbound E-Documents" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC29, still in BC30.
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
  input_hash: da131bfa800c32ead7249fcd7afd18db6bda97c748ed6a90d67d073d98d0bcc8
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/89c40e2c7d68aa3c2d423847e2974832c4cd9f87/src/Apps/W1/PayablesAgent/app/Profile/PageCustomizations/PAInboundEDocuments.PageCust.al
    title: src/Apps/W1/PayablesAgent/app/Profile/PageCustomizations/PAInboundEDocuments.PageCust.al (releases/29.x)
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
    - to: https://learn.microsoft.com/dynamics365/business-central/payables-agent
      title: Payables Agent Overview in Business Central
      label: possibly related
      why: Inbound e-documents processing; Learn page describes Payables Agent extracts e-document data from email.
      by: model
    - to: https://learn.microsoft.com/dynamics365/business-central/supervise-agent-tasks
      title: Supervise Agent Activities in Business Central
      label: possibly related
      why: Agent activities supervision UI; Learn page covers supervising autonomous agents' work.
      by: model
object_type: pagecustomization
object_id: null
name: PA Inbound E-Documents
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

# Page customization "PA Inbound E-Documents"

> Page customization "PA Inbound E-Documents" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC29, still in BC30.

PayablesAgent · Microsoft.Agent.PayablesAgent · BC29-30 · [source at 89c40e2c](https://github.com/microsoft/BCApps/blob/89c40e2c7d68aa3c2d423847e2974832c4cd9f87/src/Apps/W1/PayablesAgent/app/Profile/PageCustomizations/PAInboundEDocuments.PageCust.al) · facts from BC29

## Recent changes

- 2026-11-14 [#13361 Foundation for Payables Agent V2.0](../../changes/bcapps/13361.md) (main, BC30, refactor, renamed)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Payables Agent Overview in Business Central](https://learn.microsoft.com/dynamics365/business-central/payables-agent) — possibly related: Inbound e-documents processing; Learn page describes Payables Agent extracts e-document data from email. (model-linked)
- [Supervise Agent Activities in Business Central](https://learn.microsoft.com/dynamics365/business-central/supervise-agent-tasks) — possibly related: Agent activities supervision UI; Learn page covers supervising autonomous agents' work. (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "pagecustomization", object_name: "PA Inbound E-Documents")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
