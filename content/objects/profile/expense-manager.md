---
id: object/profile/expense-manager
type: object
title: Profile "EXPENSE MANAGER"
summary: Profile "EXPENSE MANAGER" in ExpenseAgent (Microsoft.ExpenseAgent). Introduced in BC29, still in BC30.
tier: official
language: en
tags:
  - profile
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
  at: "2026-12-08T00:56:18.565Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 7a931ba4f3879e5275cfeb0121e0e244f9d141fb4915fa4c352b3d1f9be59b67
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/ee4078bb1161a7390af4829a515897c475d21d69/src/Apps/W1/ExpenseAgent/app/src/Common/Profiles/ExpenseManager.Profile.al
    title: src/Apps/W1/ExpenseAgent/app/src/Common/Profiles/ExpenseManager.Profile.al (releases/29.x)
    date: null
    commit: ee4078bb1161a7390af4829a515897c475d21d69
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
    - change/bcapps/9859
  related:
    - to: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-overview
      title: Expense Agent Overview for Business Central
      label: possibly related
      why: Documents Expense Agent app enabling employees to manage business expenses and submit reports.
      by: model
    - to: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-management-approve-reports
      title: Review and Approve Expense Reports
      label: possibly related
      why: Documents expense report review and approval workflows managed by EXPENSE MANAGER profile users.
      by: model
object_type: profile
object_id: null
name: EXPENSE MANAGER
caption: Expense Manager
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

# Profile "EXPENSE MANAGER"

> Profile "EXPENSE MANAGER" in ExpenseAgent (Microsoft.ExpenseAgent). Introduced in BC29, still in BC30.

ExpenseAgent · Microsoft.ExpenseAgent · captioned "Expense Manager" · BC29-30 · [source at ee4078bb](https://github.com/microsoft/BCApps/blob/ee4078bb1161a7390af4829a515897c475d21d69/src/Apps/W1/ExpenseAgent/app/src/Common/Profiles/ExpenseManager.Profile.al) · facts from BC29

## Properties

| Property | Value |
|---|---|
| Caption | Expense Manager |

## Recent changes

- 2026-08-04 [#9859 [Master] - Move Expense Agent (Preview) app into BCApps](../../changes/bcapps/9859.md) (main, BC30, feature, added)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Expense Agent Overview for Business Central](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-overview) — possibly related: Documents Expense Agent app enabling employees to manage business expenses and submit reports. (model-linked)
- [Review and Approve Expense Reports](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-management-approve-reports) — possibly related: Documents expense report review and approval workflows managed by EXPENSE MANAGER profile users. (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "profile", object_name: "EXPENSE MANAGER")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
