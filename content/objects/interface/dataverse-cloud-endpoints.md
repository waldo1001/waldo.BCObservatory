---
id: object/interface/dataverse-cloud-endpoints
type: object
title: Interface "Dataverse Cloud Endpoints"
summary: Interface "Dataverse Cloud Endpoints" in Base Application (Microsoft.Integration.Dataverse). 4 public procedures. Introduced in BC29, still in BC30, changed in BC30.
tier: official
language: en
tags:
  - interface
  - base application
versions:
  introduced: "29"
  last_changed: "30"
  deprecated: null
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-04T01:00:01.459Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 7b2f5e912c68cc2bb20021f54d4e108e65ef53618cb38a8136abeabfe7621778
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/1ea59b26a5ae1746fbf3a77d6e077fd42fd5b4c9/src/Layers/W1/BaseApp/Integration/Dataverse/DataverseCloudEndpoints.Interface.al
    title: src/Layers/W1/BaseApp/Integration/Dataverse/DataverseCloudEndpoints.Interface.al (releases/29.x)
    date: null
    commit: 1ea59b26a5ae1746fbf3a77d6e077fd42fd5b4c9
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
    - change/bcapps/11171
    - change/bcapps/9127
  related:
    - to: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-custom-cds-integration
      title: Customizing an integration with Microsoft Dataverse
      label: possibly related
      why: Covers customizing Dataverse integration including required interfaces and mappings.
      by: model
    - to: https://learn.microsoft.com/dynamics365/business-central/admin-common-data-service
      title: Integrate with Microsoft Dataverse via data sync
      label: possibly related
      why: Documents Dataverse integration setup and cloud endpoints configuration for Business Central.
      by: model
object_type: interface
object_id: null
name: Dataverse Cloud Endpoints
namespace: Microsoft.Integration.Dataverse
app: Base Application
extends: null
first_version: "29"
last_version: "30"
present_in:
  - "29"
  - "30"
changed_in:
  - "30"
source_major: "29"
obsolete: null
countries: []
ms_search_form_ids: []
counts:
  fields: 0
  procedures: 4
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

# Interface "Dataverse Cloud Endpoints"

> Interface "Dataverse Cloud Endpoints" in Base Application (Microsoft.Integration.Dataverse). 4 public procedures. Introduced in BC29, still in BC30, changed in BC30.

Base Application · Microsoft.Integration.Dataverse · BC29-30 · [source at 1ea59b26](https://github.com/microsoft/BCApps/blob/1ea59b26a5ae1746fbf3a77d6e077fd42fd5b4c9/src/Layers/W1/BaseApp/Integration/Dataverse/DataverseCloudEndpoints.Interface.al) · facts from BC29

## Properties

| Property | Value |
|---|---|
| Access | Public |

## Procedures

- `GetOAuthAuthorityUrl(): Text`: Gets the OAuth authority URL used for the authorization code flow (delegated user sign-in).
- `GetClientCredentialsTokenAuthorityUrl(): Text`: Gets the OAuth authority URL used for the client credentials flow (service-to-service tokens).
- `GetGlobalDiscoveryScope(): Text`: Gets the OAuth scope requested when acquiring a token for the Dataverse Global Discovery service.
- `GetGlobalDiscoveryApiUrl(): Text`: Gets the Dataverse Global Discovery service instances endpoint used to enumerate environments.

## Implemented by

- [Codeunit 7208 "Commercial Dataverse Endpoints"](../codeunit/7208.md)
- [Enum 7207 "Dataverse Cloud"](../enum/7207.md)

## Recent changes

- 2026-09-22 [#11171 [Security][Hardening] Validate integration URLs stored in setup tables](../../changes/bcapps/11171.md) (main, BC30, fix)
- 2026-07-09 [#9127 Add Dataverse Cloud endpoints override for sovereign clouds](../../changes/bcapps/9127.md) (main, BC30, feature, added)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: BC30

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Customizing an integration with Microsoft Dataverse](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/administration-custom-cds-integration) — possibly related: Covers customizing Dataverse integration including required interfaces and mappings. (model-linked)
- [Integrate with Microsoft Dataverse via data sync](https://learn.microsoft.com/dynamics365/business-central/admin-common-data-service) — possibly related: Documents Dataverse integration setup and cloud endpoints configuration for Business Central. (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). The call sections above are our own, per object, from the BC29 call graph. For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "interface", object_name: "Dataverse Cloud Endpoints")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
