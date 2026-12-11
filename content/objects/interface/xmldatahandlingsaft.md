---
id: object/interface/xmldatahandlingsaft
type: object
title: Interface "XmlDataHandlingSAFT"
summary: Interface "XmlDataHandlingSAFT" in SAF-T. 8 public procedures. Introduced in BC29, still in BC30.
tier: official
language: en
tags:
  - interface
  - saf-t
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
  input_hash: cd4fcff4a573b0018dbdfd3b183877e29275c63ea31efe7066ba2c18e15a7e2e
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/blob/5ca870b3975e2ec467fcdf73a875c6ce1e8c2783/src/Apps/W1/SAF-T/app/src/ExportEngineSAFT/XmlDataHandlingSAFT.Interface.al
    title: src/Apps/W1/SAF-T/app/src/ExportEngineSAFT/XmlDataHandlingSAFT.Interface.al (releases/29.x)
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
    - change/bcapps/14860
object_type: interface
object_id: null
name: XmlDataHandlingSAFT
namespace: null
app: SAF-T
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
  procedures: 8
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
  implemented_by: 3
---

# Interface "XmlDataHandlingSAFT"

> Interface "XmlDataHandlingSAFT" in SAF-T. 8 public procedures. Introduced in BC29, still in BC30.

SAF-T · BC29-30 · [source at 5ca870b3](https://github.com/microsoft/BCApps/blob/5ca870b3975e2ec467fcdf73a875c6ce1e8c2783/src/Apps/W1/SAF-T/app/src/ExportEngineSAFT/XmlDataHandlingSAFT.Interface.al) · facts from BC29

## Procedures

- `GetAuditFileNamespace(var Prefix: Text; var Uri: Text)`
- `GetHeaderModificationAllowed(var AddPrevSiblingsAllowed: Boolean; var AddNextSiblingsAllowed: Boolean; var AddChildNodesAllowed: Boolean; var SetNameValueAllowed: Boolean; var RemoveNodeAllowed: Boolean)`: Defines if the child nodes of the Header node can be modified/removed or other child nodes can be added.
- `GetNodeModificationAllowed(AuditFileExportDataType: Enum "Audit File Export Data Type"; var AddPrevSiblingsAllowed: Boolean; var AddNextSiblingsAllowed: Boolean; var AddChildNodesAllowed: Boolean; var SetNameValueAllowed: Boolean; var RemoveNodeAllowed: Boolean)`: Defines if the child nodes of the MasterFiles node can be modified/removed or other child nodes can be added. The function is used to enchance the performance of the export process by allowing the specific modifications of the specific nodes.
- `GetPrevSiblingsToAdd(RecRef: RecordRef; XPath: Text; NamespaceUri: Text; var Params: Dictionary of [Text, Text]): XmlNodeList`: Returns the list of the nodes which should be added before the selected node.
- `GetNextSiblingsToAdd(RecRef: RecordRef; XPath: Text; NamespaceUri: Text; var Params: Dictionary of [Text, Text]): XmlNodeList`: Returns the list of the nodes which should be added after the selected node.
- `GetChildNodesToAdd(RecRef: RecordRef; XPath: Text; NamespaceUri: Text; var Params: Dictionary of [Text, Text]): XmlNodeList`: Returns the list of the nodes which should be added as child nodes of the selected node.
- `SetCurrXmlElementNameValue(var Name: Text; var Content: Text; var EmptyContentAllowed: Boolean; RecRef: RecordRef; XPath: Text; var Params: Dictionary of [Text, Text])`: Returns updated name and value of the selected node.
- `RemoveCurrentXmlElement(RecRef: RecordRef; XPath: Text; var Params: Dictionary of [Text, Text]): Boolean`: Defines if the selected node should not be added.

## Implemented by

- [Codeunit 13689 "Xml Data Handling SAF-T DK"](../codeunit/13689.md)
- [Codeunit 5282 "Xml Data Handling SAF-T"](../codeunit/5282.md)
- [Enum 5280 "SAF-T Modification"](../enum/5280.md)

## Recent changes

- 2026-12-08 [#14860 [DK] Support SAF-T Financial format version 2.1](../../changes/bcapps/14860.md) (main, BC30, feature)

## Across versions

- Present in: BC29-30
- Changed (declaration) in: none

Source: AL metadata extracted from the code (names, ids, signatures, properties); no code bodies (D10).

## Ask your agent

Procedure bodies are not stored here (D10). The call sections above are our own, per object, from the BC29 call graph. For a procedure body or the calls of one procedure, ask bc-code-atlas (external, by Stefan Maron, MIT; default corpus w1-28), which the bc-observatory plugin connects: `bcatlas_resolve_node(object_type: "interface", object_name: "XmlDataHandlingSAFT")`, then `bcatlas_get_procedure_body` or `bcatlas_get_neighbors` on the returned id.
