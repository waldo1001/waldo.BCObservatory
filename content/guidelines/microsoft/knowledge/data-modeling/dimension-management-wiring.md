---
id: guideline/microsoft/knowledge/data-modeling/dimension-management-wiring
type: guideline
title: Wire dimension support through DimensionManagement, not ad hoc fields
summary: 'Adding dimension support to a custom table is not just a matter of adding a Code[20] field, and master tables and document/transactional tables wire into Codeunit "Dimension Management" through two different models — treating them as one mechanism is itself the mistake this article corrects:'
tier: official
language: en
tags:
  - dimensions
  - dimensionmanagement
  - global-dimension
  - shortcut-dimension
  - default-dimension
  - validatedimvaluecode
  - getdefaultdimid
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-18T00:12:27.894Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: de0d9d5bf751a9e0e1d11681ceb554e6203eeb20
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/dimension-management-wiring.md
    title: "microsoft/BCQuality: Wire dimension support through DimensionManagement, not ad hoc fields"
    date: "2026-12-16"
    commit: 63d8cb1e909872e161bea39de2bd92a54fb92bd0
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
    - change/bcquality/300
    - change/bcquality/156
repo_path: microsoft/knowledge/data-modeling/dimension-management-wiring.md
layer: microsoft
kind: rule
domain: data-modeling
bc_version:
  - all
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - ValidateDimValueCode
  - SaveDefaultDim
  - DeleteDefaultDim
  - OnDelete
  - AddDimSource
  - GetDefaultDimID
  - ValidateShortcutDimValues
  - InheritFromDimSetID
  - TableRelation
  - DimensionManagement
---

# Wire dimension support through DimensionManagement, not ad hoc fields

> Adding dimension support to a custom table is not just a matter of adding a Code[20] field, and master tables and document/transactional tables wire into Codeunit "Dimension Management" through two different models — treating them as one mechanism is itself the mistake this article corrects:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/dimension-management-wiring.md) · microsoft layer · data-modeling · BC all · tier official · derived

> Contributions welcome — open a PR to refine or extend this article.

## Description

Adding dimension support to a custom table is not just a matter of adding a `Code[20]` field, and master tables and document/transactional tables wire into `Codeunit "Dimension Management"` through two different models — treating them as one mechanism is itself the mistake this article corrects:

- **Master data** (a custom master table, e.g. "Course") persists **Default Dimension** records: each shortcut dimension field validates through `ValidateDimValueCode`, then the result is saved via `SaveDefaultDim`, and `DeleteDefaultDim` removes them again in `OnDelete`. Both `ValidateDimValueCode` and `SaveDefaultDim` take the shortcut dimension *number* (1-8, matching `General Ledger Setup`'s "Shortcut Dimension N Code" fields) as their first/third argument respectively — not the AL field ID of the table field being validated. The master record itself carries no `Dimension Set ID` field.
- **Transactional/document data** (a custom document or journal-line table) carries a single **`Dimension Set ID`** field — a pointer to a shared, deduplicated set of dimension values in `Dimension Set Entry`, assembled from whatever the document inherited plus whatever the user overrode. A document does not acquire that ID by calling `SaveDefaultDim`; it builds a source list with `AddDimSource` (naming the related master table and its key, e.g. `Database::Customer`), then calls `GetDefaultDimID` to compute a new `Dimension Set ID` that inherits the master's Default Dimension records. Editing a shortcut dimension field directly on the document validates through `ValidateShortcutDimValues`, which updates the same `Dimension Set ID` in place rather than writing a separate Default Dimension record.

Skipping the model that actually matches the table's kind produces a field that looks correct in the designer but silently fails to save, validate, or carry through to postings — or, for a document, one that never picks up the customer's/vendor's own dimensions at all.

## Best Practice

For a master table, validate each shortcut dimension field through `ValidateDimValueCode`, save the result with `SaveDefaultDim`, and delete the matching Default Dimension records in `OnDelete`.

For a document table, when the field that attaches the document to a master record changes (e.g. `Customer No.`), call `AddDimSource` naming that master table and key, then `GetDefaultDimID` to compute the document's new `Dimension Set ID`, inheriting the master's Default Dimension records. Pass `0` for `GetDefaultDimID`'s `InheritFromDimSetID` argument in this case — passing the document's *existing* `Dimension Set ID` instead inherits whatever dimensions were already in it, so a value the previous linked record supplied can survive into the new one even where the new record has no default for that dimension. Run this same recompute — clear the shortcut field, call `GetDefaultDimID` with no source added — when the lookup on the new key fails (blank or an invalid value), too: exiting early instead leaves the previous record's dimensions in place, which is the same staleness bug the `InheritFromDimSetID = 0` rule exists to prevent. Validate the document's own Shortcut Dimension fields through `ValidateShortcutDimValues`, which updates that same `Dimension Set ID` in place rather than persisting a separate Default Dimension record.

See sample: [`dimension-management-wiring.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/dimension-management-wiring.good.al).

For designing dimensions for a feature end to end, start from [plan the dimension sources of a custom document](../feature-design/plan-the-dimension-sources-of-a-custom-document.md).

## Anti Pattern

Adding a dimension-looking field with only a `TableRelation` to Dimension Value, and no call into `DimensionManagement` at all. The field accepts input but never becomes a real Default Dimension record, so it does not validate against blocked values and does not flow into postings.

See sample: [`dimension-management-wiring.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/dimension-management-wiring.bad.al).

## Examples

- [Good: dimension-management-wiring.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/dimension-management-wiring.good.al)
- [Bad: dimension-management-wiring.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/dimension-management-wiring.bad.al)

## Changed by

- [#300 Complete the AL feature design maps and cross-domain links](../../../../changes/bcquality/300.md), 2026-12-16
- [#156 18 AL/BC patterns: style, data-modeling, web-services, appsource, breaking-changes, performance, testing](../../../../changes/bcquality/156.md), 2026-09-29

---

From microsoft/BCQuality at 63d8cb1, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
