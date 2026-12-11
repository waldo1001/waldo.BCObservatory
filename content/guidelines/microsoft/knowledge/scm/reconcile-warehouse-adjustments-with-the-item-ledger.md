---
id: guideline/microsoft/knowledge/scm/reconcile-warehouse-adjustments-with-the-item-ledger
type: guideline
title: Reconcile warehouse adjustments with the item ledger
summary: At a Directed Put-away and Pick location, registering an ordinary warehouse quantity or physical-inventory adjustment and synchronizing it to inventory are distinct steps. The warehouse registration balances quantity through the adjustment bin.
tier: official
language: en
tags:
  - warehouse-adjustment
  - calculate-whse-adjustment
  - adjustment-bin-code
  - directed-put-away-and-pick
  - item-journal-line
  - warehouse-entry
system: inventory
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-11T00:15:48.880Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 39e109f8d3e0c9f802e2a658eef925b95cb18d37
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/scm/reconcile-warehouse-adjustments-with-the-item-ledger.md
    title: "microsoft/BCQuality: Reconcile warehouse adjustments with the item ledger"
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
    - change/bcquality/192
    - change/bcquality/57
  related:
    - to: object/report/7315
      title: report 7315 "Calculate Whse. Adjustment"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/23
      title: codeunit 23 "Item Jnl.-Post Batch"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/scm/reconcile-warehouse-adjustments-with-the-item-ledger.md
layer: microsoft
kind: rule
domain: scm
bc_version:
  - all
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers: []
---

# Reconcile warehouse adjustments with the item ledger

> At a Directed Put-away and Pick location, registering an ordinary warehouse quantity or physical-inventory adjustment and synchronizing it to inventory are distinct steps. The warehouse registration balances quantity through the adjustment bin.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/scm/reconcile-warehouse-adjustments-with-the-item-ledger.md) · microsoft layer · scm · BC all · tier official · derived

## Description

At a Directed Put-away and Pick location, registering an ordinary warehouse quantity or physical-inventory adjustment and synchronizing it to inventory are distinct steps. The warehouse registration balances quantity through the adjustment bin. An additional ordinary item-journal increase/decrease is not the same as consuming that pending warehouse adjustment.

## Best Practice

After warehouse registration, `"Calculate Whse. Adjustment"` prepares item-journal lines for the intended item/location and batch; `"Item Jnl.-Post Batch"` posts those lines. The calculation derives the reconciliation by location, variant, units of measure, and tracking, marks the lines `"Warehouse Adjustment"`, and accounts for already prepared unposted adjustments.

Reconciliation is separate from source-document posting: warehouse receipts/shipments use their document workflows. Intentional warehouse-only staging is valid when a separately owned reconciliation step completes the process; registration need not perform both phases in one call.

Bin movements need not change total inventory, and warehouse tracking/expiration reclassification has a standard batch path that can also post item-journal entries. Standard reclassification and basic-location item adjustments are not this ordinary advanced-warehouse quantity-adjustment case.

The samples start after warehouse quantity registration and report whether inventory reconciliation completed. The clean sample calculates and posts into an empty dedicated batch; it is not a complete warehouse physical-count workflow.

See sample: [`reconcile-warehouse-adjustments-with-the-item-ledger.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/scm/reconcile-warehouse-adjustments-with-the-item-ledger.good.al).

To design a feature that carries its own data through this process, see [carry fields to warehouse entries through the warehouse journal line](../warehouse/carry-fields-to-warehouse-entries-through-the-warehouse-journal-line.md).

## Anti Pattern

A manually mirrored ordinary item-journal line does not reconcile a registered advanced-warehouse quantity adjustment. Likewise, a reconciliation function that returns completion after only registration or adjustment calculation leaves any generated adjustment lines unposted. Calculation prepares journal lines; it does not post them.

Invented positive/negative quantities or flipping `"Warehouse Adjustment"` on an arbitrary line does not establish the required relationship to the adjustment-bin balance and tracked quantities. That relationship comes from the calculation step.

See sample: [`reconcile-warehouse-adjustments-with-the-item-ledger.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/scm/reconcile-warehouse-adjustments-with-the-item-ledger.bad.al).

## References

- [Synchronize adjusted warehouse entries with item ledger entries](https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-count-adjust-reclassify#to-synchronize-the-adjusted-warehouse-entries-with-the-related-item-ledger-entries)
- [BaseApp warehouse-adjustment calculation](https://github.com/microsoft/BCApps/blob/8f7a04cb0db8aa96cb97e055c45c61aead49e280/src/Layers/W1/BaseApp/Warehouse/Journal/CalculateWhseAdjustment.Report.al#L298-L384)
- [Warehouse reclassification exception](https://github.com/microsoft/BCApps/blob/8f7a04cb0db8aa96cb97e055c45c61aead49e280/src/Layers/W1/BaseApp/Warehouse/Journal/WhseJnlRegisterBatch.Codeunit.al#L196-L210)

## Examples

- [Good: reconcile-warehouse-adjustments-with-the-item-ledger.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/scm/reconcile-warehouse-adjustments-with-the-item-ledger.good.al)
- [Bad: reconcile-warehouse-adjustments-with-the-item-ledger.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/scm/reconcile-warehouse-adjustments-with-the-item-ledger.bad.al)

## Names

- [report 7315 "Calculate Whse. Adjustment"](../../../../objects/report/7315.md) (possibly related: a code span names it)
- [codeunit 23 "Item Jnl.-Post Batch"](../../../../objects/codeunit/23.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08
- [#192 Add SCM functional knowledge domain](../../../../changes/bcquality/192.md), 2026-09-21
- [#57 Add source-verified Finance knowledge and review domain](../../../../changes/bcquality/57.md), 2026-09-21

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
