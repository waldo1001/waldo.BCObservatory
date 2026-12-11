---
id: guideline/microsoft/knowledge/inventory/catalog-items-substitutions-and-item-references-set-sales-lines-differently
type: guideline
title: Catalog items, substitutions and item references set sales lines differently
summary: A sales line can get its item in three ways besides typing No.. Each one still validates No., so OnAfterAssignItemValues on Sales Line runs. Each one also does something around that validation that a custom default can miss.
tier: official
language: en
tags:
  - nonstock-item
  - catalog-item-management
  - item-subst
  - item-reference-management
  - createnewitem
  - oncreatenewitemonbeforeitemmodify
  - onitemsubstgetonaftersubstsaleslineitem
  - onaftervalidatesalesreferenceno
  - onafterassignitemvalues
  - item-templ
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-11T00:15:48.880Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 27b626f6c85d2382309c8c8784ad9e89b70e3c5f
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/catalog-items-substitutions-and-item-references-set-sales-lines-differently.md
    title: "microsoft/BCQuality: Catalog items, substitutions and item references set sales lines differently"
    date: "2026-12-08"
    commit: f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7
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
    - change/bcquality/295
  related:
    - to: object/codeunit/5703
      title: codeunit 5703 "Catalog Item Management"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5718
      title: table 5718 "Nonstock Item"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5701
      title: codeunit 5701 "Item Subst."
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/inventory/catalog-items-substitutions-and-item-references-set-sales-lines-differently.md
layer: microsoft
kind: rule
domain: inventory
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
  - OnAfterAssignItemValues
  - ShowNonstock
  - CreateNewItem
  - OnInsert
  - NonstockAutoItem
  - ShowItemSub
  - IsTemporary
  - OnAfterValidateSalesReferenceNo
  - OnCreateNewItemOnBeforeItemModify
  - OnAfterShowNonStock
  - OnItemSubstGetOnAfterSubstSalesLineItem
  - ReturnedItemReference
  - OnAfterInsertEvent
  - RunTrigger
  - OnAfterValidateEvent
---

# Catalog items, substitutions and item references set sales lines differently

> A sales line can get its item in three ways besides typing No.. Each one still validates No., so OnAfterAssignItemValues on Sales Line runs. Each one also does something around that validation that a custom default can miss.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/catalog-items-substitutions-and-item-references-set-sales-lines-differently.md) · microsoft layer · inventory · BC all · tier official · derived

## Description

A sales line can get its item in three ways besides typing `No.`. Each one still validates `No.`, so `OnAfterAssignItemValues` on `Sales Line` runs. Each one also does something around that validation that a custom default can miss.

- Catalog item. `ShowNonstock` on `Sales Line` calls `Catalog Item Management.NonStockSales` (codeunit 5703), then `Validate("No.")`, then overwrites the unit price from the catalog item. When the item does not exist yet, `CreateNewItem` creates it. It inserts the `Item` with `Insert()` without running the trigger, so the item's `OnInsert` code and table extension `OnInsert` triggers do not run. It then applies the item template by copying `Item Templ.` fields to `Item` by field number, and assigns the catalog fields one by one. The same `CreateNewItem` runs from `NonstockAutoItem` and when a substitute is a catalog item.
- Substitution. `ShowItemSub` calls `Item Subst.ItemSubstGet` (codeunit 5701). The substitute is validated on a temporary copy of the line: `No.`, `Variant Code`, `Quantity` and `Unit of Measure Code`. The copy then replaces the real line by record assignment. A subscriber that exits on `IsTemporary`, or that writes records keyed to the line, behaves differently here. Reservations on the line are deleted.
- Item reference. Validating `Item Reference No.` runs `Item Reference Management.ValidateSalesReferenceNo` (codeunit 5720). It validates `No.` only when the item differs from the current one. Afterwards it overwrites `Description` and `Description 2` when the reference has them. `OnAfterValidateSalesReferenceNo` passes the reference that was found.

## Best Practice

Keep the general item default in `OnAfterAssignItemValues`; see default sales and purchase fields from customer, vendor and item. Do not guard it with `IsTemporary`, or substitutes never get the value. Then add only what each route needs:

- A value on the new item from the catalog item: subscribe to `OnCreateNewItemOnBeforeItemModify` on `Catalog Item Management` and assign it to `Item`. For a value every new item should get, add the field to `Item Templ.` with the same number as on `Item`; the template copy carries it.
- A value on the line from the catalog item: subscribe to `OnAfterShowNonStock` on `Sales Line`, which passes the `Nonstock Item`.
- A value from the original item to the substitute line, such as the requested brand: subscribe to `OnItemSubstGetOnAfterSubstSalesLineItem` on `Item Subst.`. The first parameter is the new line, the second is the line before substitution.
- A value from the customer's item reference: subscribe to `OnAfterValidateSalesReferenceNo` and read `ReturnedItemReference`. This runs even when the item did not change.

See sample: [`catalog-items-substitutions-and-item-references-set-sales-lines-differently.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/catalog-items-substitutions-and-item-references-set-sales-lines-differently.good.al).

## Anti Pattern

Default an item field in a table extension `OnInsert` trigger on `Item`, or in an `OnAfterInsertEvent` subscriber that exits when `RunTrigger` is false. Items created from catalog items stay blank. Default a line field in `OnAfterValidateEvent` of `No.` on the sales order page. Substitutions and item references validate the table field from code, so the page event never runs.

See sample: [`catalog-items-substitutions-and-item-references-set-sales-lines-differently.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/catalog-items-substitutions-and-item-references-set-sales-lines-differently.bad.al).

## References

- [Catalog Item Management, NonStockSales and CreateNewItem](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Item/Catalog/CatalogItemManagement.Codeunit.al).
- [Item Subst., ItemSubstGet](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Item/Substitution/ItemSubst.Codeunit.al).
- [Item Reference Management, ValidateSalesReferenceNo](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Item/Catalog/ItemReferenceManagement.Codeunit.al).
- [Item Templ. Mgt., InitFromTemplate](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Item/ItemTemplMgt.Codeunit.al).
- [Sales Line, ShowNonstock and ShowItemSub](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Document/SalesLine.Table.al).

## Examples

- [Good: catalog-items-substitutions-and-item-references-set-sales-lines-differently.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/catalog-items-substitutions-and-item-references-set-sales-lines-differently.good.al)
- [Bad: catalog-items-substitutions-and-item-references-set-sales-lines-differently.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/catalog-items-substitutions-and-item-references-set-sales-lines-differently.bad.al)

## Names

- [codeunit 5703 "Catalog Item Management"](../../../../objects/codeunit/5703.md) (possibly related: a code span names it)
- [table 5718 "Nonstock Item"](../../../../objects/table/5718.md) (possibly related: a code span names it)
- [codeunit 5701 "Item Subst."](../../../../objects/codeunit/5701.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
