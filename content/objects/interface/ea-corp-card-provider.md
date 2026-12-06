---
id: object/interface/ea-corp-card-provider
type: object
title: Interface "EA Corp Card Provider"
summary: Interface "EA Corp Card Provider" in ExpenseAgent (Microsoft.ExpenseAgent). 3 public procedures. Introduced in BC29, still in BC30.
tier: official
language: en
tags:
  - interface
  - expenseagent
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
  at: "2026-12-06T00:48:06.827Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 6d0982a4f8773ddc6fa2242c8fcb839a3a15a0c7160e55db7a95241f9c96acf4
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/4e6a307ce8a2e8c5a28f8f0c4c2c7d561f4fe679/src/Apps/W1/ExpenseAgent/app/src/CorporateCard/Interfaces/EACorpCardProvider.Interface.al
    title: src/Apps/W1/ExpenseAgent/app/src/CorporateCard/Interfaces/EACorpCardProvider.Interface.al (releases/29.x)
    date: null
    commit: 4e6a307ce8a2e8c5a28f8f0c4c2c7d561f4fe679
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
    - change/bcapps/14335
    - change/bcapps/12147
  related:
    - to: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/ai/ai-agent-sdk-define-register
      title: Define and register an agent programmatically (preview)
      label: possibly related
      why: Covers programmatic agent definition and registration interfaces for custom agents.
      by: model
    - to: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent
      title: Expense Agent Overview in Business Central
      label: possibly related
      why: Documents Expense Agent's integration with corporate card providers for expense automation.
      by: model
object_type: interface
object_id: null
name: EA Corp Card Provider
namespace: Microsoft.ExpenseAgent
app: ExpenseAgent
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

# Interface "EA Corp Card Provider"

> Interface "EA Corp Card Provider" in ExpenseAgent (Microsoft.ExpenseAgent). 3 public procedures. Introduced in BC29, still in BC30.

ExpenseAgent · Microsoft.ExpenseAgent · BC29-30 · [source at 4e6a307c](https://github.com/microsoft/BCApps/blob/4e6a307ce8a2e8c5a28f8f0c4c2c7d561f4fe679/src/Apps/W1/ExpenseAgent/app/src/CorporateCard/Interfaces/EACorpCardProvider.Interface.al) · facts from BC29

## Properties

| Property | Value |
|---|---|
| Access | Internal |

## Procedures

- `Download(var CorpCardStatement: Record "EA Corp Card Statement")`
- `ParseToStaging(StatementEntryNo: Integer)`
- `Ack(StatementEntryNo: Integer)`

## Implemented by

- [Codeunit 7434 "EA Corp Card Data Exch Prov"](../codeunit/7434.md)
- [Enum 7430 "EA Corp Card Feed Type"](../enum/7430.md)

## Recent changes

- 2026-11-20 [#14335 [Main] Expense Management: make Expense Management Setup public; keep agent and corporate card surface internal](../../changes/bcapps/14335.md) (main, BC30, feature)
- 2026-10-28 [#12147 Bugs/add corp card basics](../../changes/bcapps/12147.md) (main, BC30, feature, added)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Define and register an agent programmatically (preview)](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/ai/ai-agent-sdk-define-register) — possibly related: Covers programmatic agent definition and registration interfaces for custom agents. (model-linked)
- [Expense Agent Overview in Business Central](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent) — possibly related: Documents Expense Agent's integration with corporate card providers for expense automation. (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). The call sections above are our own, per object, from the BC29 call graph. For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "interface", object_name: "EA Corp Card Provider")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
