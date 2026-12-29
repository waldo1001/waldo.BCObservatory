---
id: object/controladdin/earlyaccessvideoplayer
type: object
title: Control add-in "EarlyAccessVideoPlayer"
summary: Control add-in "EarlyAccessVideoPlayer" in System Application (System.Environment.Configuration). 1 public procedures. Introduced in BC30.
tier: official
language: en
tags:
  - controladdin
  - system application
versions:
  introduced: "30"
  last_changed: null
  deprecated: null
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-29T00:56:16.646Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 686294067a186fd2192d6864b9e338e9d320a7b2cadc0e98c65bc128f6c19adf
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/37d70ff7fcd5cb420af4847fde981b3b84c10fcf/src/System%20Application/App/Guided%20Experience/src/Early%20Access%20Preview/EarlyAccessVideoPlayer.ControlAddin.al
    title: src/System Application/App/Guided Experience/src/Early Access Preview/EarlyAccessVideoPlayer.ControlAddin.al (main)
    date: null
    commit: 37d70ff7fcd5cb420af4847fde981b3b84c10fcf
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
    - change/bcapps/15399
object_type: controladdin
object_id: null
name: EarlyAccessVideoPlayer
namespace: System.Environment.Configuration
app: System Application
extends: null
first_version: "30"
last_version: "30"
present_in:
  - "30"
changed_in: []
source_major: "30"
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
---

# Control add-in "EarlyAccessVideoPlayer"

> Control add-in "EarlyAccessVideoPlayer" in System Application (System.Environment.Configuration). 1 public procedures. Introduced in BC30.

System Application · System.Environment.Configuration · BC30 · [source at 37d70ff7](https://github.com/microsoft/BCApps/blob/37d70ff7fcd5cb420af4847fde981b3b84c10fcf/src/System%20Application/App/Guided%20Experience/src/Early%20Access%20Preview/EarlyAccessVideoPlayer.ControlAddin.al) · facts from BC30

## Procedures

- `SetVideoUrl(Url: Text)`

## Recent changes

- 2026-12-18 [#15399 Play direct EAP MP4 videos inside Business Central](../../changes/bcapps/15399.md) (main, BC30, feature, added)

## Across versions

- Present in: BC30
- Changed (declaration) in: none

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "controladdin", object_name: "EarlyAccessVideoPlayer")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
