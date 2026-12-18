---
id: guideline/microsoft/knowledge/finance-extensions/give-a-new-master-table-default-dimensions
type: guideline
title: Give a new master table default dimensions, and a custom document a Dimension Set ID
summary: DimensionManagement.DefaultDimObjectNoList decides which tables appear in the Default Dimensions lookup. It includes a table automatically when the table has Code[20] fields named like Global Dimension 1 Code, has no field related to Dimension Set Entry, and has a primary key made of one Code field.
tier: official
language: en
tags:
  - default-dimension
  - dimension-management
  - global-dimension
  - defaultdimobjectnolist
  - savedefaultdim
  - deletedefaultdim
  - renamedefaultdim
  - getdefaultdimid
  - adddimsource
  - dimension-set-id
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
  input_hash: 14c5fc40dec363b837429e4eda3dcccb88ad173f
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/give-a-new-master-table-default-dimensions.md
    title: "microsoft/BCQuality: Give a new master table default dimensions, and a custom document a Dimension Set ID"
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
    - change/bcquality/299
  related:
    - to: object/table/352
      title: table 352 "Default Dimension"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/finance-extensions/give-a-new-master-table-default-dimensions.md
layer: microsoft
kind: rule
domain: finance-extensions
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
  - OnAfterUpdateGlobalDimCode
  - UpdateDefaultDim
  - RenameDefaultDim
  - DeleteDefaultDim
  - AddDimSource
  - CaptionClass
  - ValidateShortcutDimCode
  - ValidateDimValueCode
  - SaveDefaultDim
  - OnInsert
  - OnRename
  - OnDelete
  - GetDefaultDimID
---

# Give a new master table default dimensions, and a custom document a Dimension Set ID

> DimensionManagement.DefaultDimObjectNoList decides which tables appear in the Default Dimensions lookup. It includes a table automatically when the table has Code[20] fields named like Global Dimension 1 Code, has no field related to Dimension Set Entry, and has a primary key made of one Code field.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/give-a-new-master-table-default-dimensions.md) · microsoft layer · finance-extensions · BC all · tier official · derived

## Description

`DimensionManagement.DefaultDimObjectNoList` decides which tables appear in the Default Dimensions lookup. It includes a table automatically when the table has `Code[20]` fields named like `Global Dimension 1 Code`, has no field related to `Dimension Set Entry`, and has a primary key made of one `Code` field. A typical new master table qualifies without any subscriber.

What is not automatic: the `Default Dimension` table writes global dimension values back only to the standard tables it knows. For any other table it raises `OnAfterUpdateGlobalDimCode`. The master table also owns its default dimensions on insert, rename and delete, as `Customer` does with `UpdateDefaultDim`, `RenameDefaultDim` and `DeleteDefaultDim`.

A document that should carry dimensions stores a `Dimension Set ID`. `DimensionManagement.GetDefaultDimID` computes it from a list of default dimension sources built with `AddDimSource`.

## Best Practice

For a new master table, follow the `Customer` pattern:

- Add `Global Dimension 1 Code` and `Global Dimension 2 Code` with `CaptionClass` `'1,1,1'` and `'1,1,2'`.
- Validate them through a `ValidateShortcutDimCode` procedure that calls `ValidateDimValueCode` and `SaveDefaultDim`.
- Call `UpdateDefaultDim` in `OnInsert`, `RenameDefaultDim` in `OnRename` and `DeleteDefaultDim` in `OnDelete`.
- Subscribe to `OnAfterUpdateGlobalDimCode` on `Default Dimension` and update the record's global dimension field when its table ID matches, so editing defaults on the Default Dimensions page stays in sync.

For a custom document, keep `Dimension Set ID` and the shortcut dimension fields on the header. When a master record is validated, build the sources with `AddDimSource` for each master record that contributes defaults and set the ID with `GetDefaultDimID`. Write dimensions only as dimension sets; see [write dimensions as dimension set entries](../finance/write-dimensions-as-dimension-set-entries.md) and [do not edit shared dimension sets](../finance/do-not-edit-shared-dimension-sets.md).

See sample: [`give-a-new-master-table-default-dimensions.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/give-a-new-master-table-default-dimensions.good.al).

For designing dimensions for a feature end to end, start from [plan the dimension sources of a custom document](../feature-design/plan-the-dimension-sources-of-a-custom-document.md).

## Anti Pattern

Add global dimension fields to a new master table and stop there. Users can set default dimensions on the Default Dimensions page, but the record's global dimension fields never update. Renaming or deleting the record leaves orphaned `Default Dimension` rows. Copying dimension codes into a custom document's own code fields, without a `Dimension Set ID`, gives posting nothing to transfer.

See sample: [`give-a-new-master-table-default-dimensions.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/give-a-new-master-table-default-dimensions.bad.al).

## References

- [DimensionManagement: DefaultDimObjectNoList, SaveDefaultDim, GetDefaultDimID](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/Dimension/DimensionManagement.Codeunit.al).
- [Default Dimension: UpdateGlobalDimCode and OnAfterUpdateGlobalDimCode](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Finance/Dimension/DefaultDimension.Table.al).
- [Customer: the master-table dimension pattern](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Customer/Customer.Table.al).

## Examples

- [Good: give-a-new-master-table-default-dimensions.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/give-a-new-master-table-default-dimensions.good.al)
- [Bad: give-a-new-master-table-default-dimensions.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/finance-extensions/give-a-new-master-table-default-dimensions.bad.al)

## Names

- [table 352 "Default Dimension"](../../../../objects/table/352.md) (possibly related: a code span names it)

## Changed by

- [#300 Complete the AL feature design maps and cross-domain links](../../../../changes/bcquality/300.md), 2026-12-16
- [#299 Add AL review guidance for Finance extensions](../../../../changes/bcquality/299.md), 2026-12-08

---

From microsoft/BCQuality at 63d8cb1, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
