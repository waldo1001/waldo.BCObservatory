---
id: object/interface/intrastat-posted-origin-cz-cz
type: object
title: Interface "Intrastat Posted Origin CZ" (CZ)
summary: Interface "Intrastat Posted Origin CZ" (CZ) in the CZ country layer (Microsoft.Inventory.Intrastat). 1 public procedures. Introduced in BC29, still in BC30.
tier: official
language: en
tags:
  - interface
  - cz layer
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
  at: "2026-12-12T00:58:25.069Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 6b16649542ebfa12e0e9f1902f010638f282728b44616970cb5e7f406f6218c3
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/1dfb6cbeb9e71e46e3d6b0a55d3850e4e8ef08c3/src/Apps/CZ/IntrastatCZ/app/src/Interfaces/IntrastatPostedOriginCZ.Interface.al
    title: src/Apps/CZ/IntrastatCZ/app/src/Interfaces/IntrastatPostedOriginCZ.Interface.al (releases/29.x)
    date: null
    commit: 1dfb6cbeb9e71e46e3d6b0a55d3850e4e8ef08c3
    t: null
    quote: null
links:
  learn: []
  objects: []
  features: []
  topics: []
  localizations:
    - localization/cz
  videos: []
  posts: []
  guidelines: []
  changes:
    - change/bcapps/12846
  related:
    - to: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-role-customization
      title: Role-Based Customization in Business Central
      label: possibly related
      why: CZ layer customization interface relates to role-based customization in Business Central.
      by: model
object_type: interface
object_id: null
name: Intrastat Posted Origin CZ
namespace: Microsoft.Inventory.Intrastat
app: IntrastatCZ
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
country: CZ
counts:
  fields: 0
  procedures: 1
  events: 0
  subscribers: 0
relations:
  out: 0
  referenced_by: 0
  pages: 0
  extended_by: 0
  event_subscribers: 0
---

# Interface "Intrastat Posted Origin CZ" (CZ)

> Interface "Intrastat Posted Origin CZ" (CZ) in the CZ country layer (Microsoft.Inventory.Intrastat). 1 public procedures. Introduced in BC29, still in BC30.

CZ country layer · Microsoft.Inventory.Intrastat · BC29-30 · [source at 1dfb6cbe](https://github.com/microsoft/BCApps/blob/1dfb6cbeb9e71e46e3d6b0a55d3850e4e8ef08c3/src/Apps/CZ/IntrastatCZ/app/src/Interfaces/IntrastatPostedOriginCZ.Interface.al) · facts from BC29

An object of the [CZ localization](../../localizations/cz.md), not part of W1.

## Procedures

- `GetCountryOfOriginCode(IntrastatReportLine: Record "Intrastat Report Line"): Code[10]`

## Recent changes

- 2026-10-19 [#12846 [main] bug 652274 - [CZ] Add the Country/Region of Origin Code field to a document line](../../changes/bcapps/12846.md) (main, BC30, feature, added)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Role-Based Customization in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-role-customization) — possibly related: CZ layer customization interface relates to role-based customization in Business Central. (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "interface", object_name: "Intrastat Posted Origin CZ")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.

A CZ country object, not part of W1: the default corpus does not have it; `bcatlas_list_countries` shows which countries the atlas has.
