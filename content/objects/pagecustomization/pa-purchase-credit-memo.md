---
id: object/pagecustomization/pa-purchase-credit-memo
type: object
title: Page customization "PA Purchase Credit Memo"
summary: Page customization "PA Purchase Credit Memo" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC29, still in BC30.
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
  at: "2026-12-10T00:59:00.937Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 9ae4c03fab07fd1253b3d1df4325e5d46c596e7e0b33d395beb213c28acdb402
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/df528c7edb1f959e90e2135bf918a8c1a580e609/src/Apps/W1/PayablesAgent/app/Navigation/PAPurchaseCreditMemo.PageCust.al
    title: src/Apps/W1/PayablesAgent/app/Navigation/PAPurchaseCreditMemo.PageCust.al (releases/29.x)
    date: null
    commit: df528c7edb1f959e90e2135bf918a8c1a580e609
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
    - change/bcapps/12894
  related:
    - to: https://learn.microsoft.com/dynamics365/business-central/check-purchase-amounts
      title: Check amounts on purchase invoices and credit memos
      label: possibly related
      why: Purchase credit memo page; Learn page documents checking amounts on purchase credit memos.
      by: model
object_type: pagecustomization
object_id: null
name: PA Purchase Credit Memo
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

# Page customization "PA Purchase Credit Memo"

> Page customization "PA Purchase Credit Memo" in PayablesAgent (Microsoft.Agent.PayablesAgent). Introduced in BC29, still in BC30.

PayablesAgent · Microsoft.Agent.PayablesAgent · BC29-30 · [source at df528c7e](https://github.com/microsoft/BCApps/blob/df528c7edb1f959e90e2135bf918a8c1a580e609/src/Apps/W1/PayablesAgent/app/Navigation/PAPurchaseCreditMemo.PageCust.al) · facts from BC29

## Recent changes

- 2026-11-14 [#13361 Foundation for Payables Agent V2.0](../../changes/bcapps/13361.md) (main, BC30, refactor, renamed)
- 2026-10-22 [#12894 [PayablesAgent] Add support for credit memos, recognised from the PDF and applied to the original invoice](../../changes/bcapps/12894.md) (main, BC30, feature, added)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Check amounts on purchase invoices and credit memos](https://learn.microsoft.com/dynamics365/business-central/check-purchase-amounts) — possibly related: Purchase credit memo page; Learn page documents checking amounts on purchase credit memos. (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "pagecustomization", object_name: "PA Purchase Credit Memo")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
