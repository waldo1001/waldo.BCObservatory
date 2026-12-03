---
id: object/interface/imessagesender
type: object
title: Interface "IMessageSender"
summary: Interface "IMessageSender" in EDocument (Microsoft.eServices.EDocument.Integration.Interfaces). 1 public procedures. Introduced in BC29, still in BC30.
tier: official
language: en
tags:
  - interface
  - edocument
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
  input_hash: 04c610b2a77de70af3d53f75bb60cd6e9ed0f279fbb75bc9bbf28caec6026e12
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/89c40e2c7d68aa3c2d423847e2974832c4cd9f87/src/Apps/W1/EDocument/app/src/Integration/Interfaces/IMessageSender.Interface.al
    title: src/Apps/W1/EDocument/app/src/Integration/Interfaces/IMessageSender.Interface.al (releases/29.x)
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
    - change/bcapps/10437
  related:
    - to: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extend-edocuments
      title: Extending the e-documents functionality
      label: possibly related
      why: Documents extending e-documents framework with message sender interfaces for service integration.
      by: model
object_type: interface
object_id: null
name: IMessageSender
namespace: Microsoft.eServices.EDocument.Integration.Interfaces
app: EDocument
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
  procedures: 1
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

# Interface "IMessageSender"

> Interface "IMessageSender" in EDocument (Microsoft.eServices.EDocument.Integration.Interfaces). 1 public procedures. Introduced in BC29, still in BC30.

EDocument · Microsoft.eServices.EDocument.Integration.Interfaces · BC29-30 · [source at 89c40e2c](https://github.com/microsoft/BCApps/blob/89c40e2c7d68aa3c2d423847e2974832c4cd9f87/src/Apps/W1/EDocument/app/src/Integration/Interfaces/IMessageSender.Interface.al) · facts from BC29

## Procedures

- `SendMessage(var EDocument: Record "E-Document"; var EDocumentService: Record "E-Document Service"; MessageContext: Codeunit "E-Doc. Message Context")`

## Recent changes

- 2026-09-15 [#10437 [FR E-Reporting] Add payment and invoice lifecycle messages](../../changes/bcapps/10437.md) (main, BC30, feature, added)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Extending the e-documents functionality](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extend-edocuments) — possibly related: Documents extending e-documents framework with message sender interfaces for service integration. (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "interface", object_name: "IMessageSender")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
