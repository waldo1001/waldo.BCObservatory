---
id: object/interface/mcp-server-features
type: object
title: Interface "MCP Server Features"
summary: Interface "MCP Server Features" in System Application (System.MCP). 7 public procedures. Introduced in BC29, still in BC30.
tier: official
language: en
tags:
  - interface
  - system application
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
  input_hash: 2db613a23b783d26717c1a8a15808f009aee50fc173fa9afb73c26bbe13836d5
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/4e6a307ce8a2e8c5a28f8f0c4c2c7d561f4fe679/src/System%20Application/App/MCP/src/Configuration/Interfaces/MCPServerFeatures.Interface.al
    title: src/System Application/App/MCP/src/Configuration/Interfaces/MCPServerFeatures.Interface.al (releases/29.x)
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
    - change/bcapps/8085
  related:
    - to: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/ai/mcp-overview
      title: Business Central MCP Server Overview and Setup
      label: possibly related
      why: MCP Server Features interface enables AI clients to interact with Business Central through Model Context Protocol standard.
      by: model
    - to: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/ai/configure-mcp-server
      title: Configure Business Central MCP Server
      label: possibly related
      why: MCP Server Features interface configuration to enable agents to perform operations on Business Central data.
      by: model
object_type: interface
object_id: null
name: MCP Server Features
namespace: System.MCP
app: System Application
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
  procedures: 7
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
  implemented_by: 4
---

# Interface "MCP Server Features"

> Interface "MCP Server Features" in System Application (System.MCP). 7 public procedures. Introduced in BC29, still in BC30.

System Application · System.MCP · BC29-30 · [source at 4e6a307c](https://github.com/microsoft/BCApps/blob/4e6a307ce8a2e8c5a28f8f0c4c2c7d561f4fe679/src/System%20Application/App/MCP/src/Configuration/Interfaces/MCPServerFeatures.Interface.al) · facts from BC29

## Properties

| Property | Value |
|---|---|
| Access | Internal |

## Procedures

- `SetActive(ConfigId: Guid; Active: Boolean)`: Activates or deactivates the feature for the specified MCP configuration.
- `IsActive(ConfigId: Guid): Boolean`: Returns whether the feature is currently active for the specified MCP configuration.
- `HasSettings(): Boolean`: Returns whether the feature exposes additional settings (drives the Configure action).
- `OpenSettings(ConfigId: Guid)`: Opens the feature's settings dialog. No-op when HasSettings() returns false.
- `Description(): Text[500]`: Returns the description shown for the feature in the Server Features list.
- `LoadSystemTools(var MCPSystemTool: Record "MCP System Tool")`: Appends the feature's system tools to the buffer. Called only when the feature is active.
- `TryGetParentFeature(var ParentFeature: Enum "MCP Server Feature"): Boolean`: Returns true and the parent feature when this is a sub-feature. The Server Features list shows a sub-feature indented beneath its parent.

## Implemented by

- [Codeunit 8368 "MCP Data Query Tools Feature"](../codeunit/8368.md)
- [Codeunit 8369 "MCP API Tools Feature"](../codeunit/8369.md)
- [Codeunit 8370 "MCP Dyn. Tool Mode Feature"](../codeunit/8370.md)
- [Enum 8351 "MCP Server Feature"](../enum/8351.md)

## Recent changes

- 2026-07-27 [#8085 [MCP] Server Features in MCP configuration: API Tools, Dynamic Tool Mode, Data Query Tools (Preview)](../../changes/bcapps/8085.md) (main, BC30, feature, added)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [Business Central MCP Server Overview and Setup](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/ai/mcp-overview) — possibly related: MCP Server Features interface enables AI clients to interact with Business Central through Model Context Protocol standard. (model-linked)
- [Configure Business Central MCP Server](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/ai/configure-mcp-server) — possibly related: MCP Server Features interface configuration to enable agents to perform operations on Business Central data. (model-linked)

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). The call sections above are our own, per object, from the BC29 call graph. For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "interface", object_name: "MCP Server Features")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
