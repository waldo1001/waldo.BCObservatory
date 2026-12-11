---
id: object/interface/ea-corp-card-expense-match
type: object
title: Interface "EA Corp Card Expense Match"
summary: Interface "EA Corp Card Expense Match" in ExpenseAgent (Microsoft.ExpenseAgent). 3 public procedures. Introduced in BC29, still in BC30.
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
  at: "2026-12-11T00:59:09.344Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: b62eee28464e936612f96d3c648563843cf4d6affd9fdda561a9435c04686d9f
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/5ca870b3975e2ec467fcdf73a875c6ce1e8c2783/src/Apps/W1/ExpenseAgent/app/src/CorporateCard/Interfaces/EACorpCardExpenseMatch.Interface.al
    title: src/Apps/W1/ExpenseAgent/app/src/CorporateCard/Interfaces/EACorpCardExpenseMatch.Interface.al (releases/29.x)
    date: null
    commit: 5ca870b3975e2ec467fcdf73a875c6ce1e8c2783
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
    - change/bcapps/13587
  related:
    - to: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent
      title: Expense Agent Overview in Business Central
      label: possibly related
      why: Documents Expense Agent's automated expense processing and corporate card matching capabilities.
      by: model
object_type: interface
object_id: null
name: EA Corp Card Expense Match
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
  implemented_by: 0
---

# Interface "EA Corp Card Expense Match"

> Interface "EA Corp Card Expense Match" in ExpenseAgent (Microsoft.ExpenseAgent). 3 public procedures. Introduced in BC29, still in BC30.

ExpenseAgent · Microsoft.ExpenseAgent · BC29-30 · [source at 5ca870b3](https://github.com/microsoft/BCApps/blob/5ca870b3975e2ec467fcdf73a875c6ce1e8c2783/src/Apps/W1/ExpenseAgent/app/src/CorporateCard/Interfaces/EACorpCardExpenseMatch.Interface.al) · facts from BC29

## Properties

| Property | Value |
|---|---|
| Access | Internal |

## Procedures

- `MatchExistingExpense(CorpCardTrans: Record "EA Corp Card Trans"; var MatchedDocumentId: RecordId): Boolean`
- `LinkExpense(var CorpCardTrans: Record "EA Corp Card Trans"; MatchedDocumentId: RecordId)`
- `LinkExpense(var CorpCardTrans: Record "EA Corp Card Trans"; ExpenseNo: Code[20])`

## Recent changes

- 2026-11-16 [#13587 Update Corp Card manual selection](../../changes/bcapps/13587.md) (main, BC30, feature, added)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Expense Agent Overview in Business Central](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent) — possibly related: Documents Expense Agent's automated expense processing and corporate card matching capabilities. (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "interface", object_name: "EA Corp Card Expense Match")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
