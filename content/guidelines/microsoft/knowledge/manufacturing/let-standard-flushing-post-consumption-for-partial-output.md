---
id: guideline/microsoft/knowledge/manufacturing/let-standard-flushing-post-consumption-for-partial-output
type: guideline
title: Let standard flushing post consumption for partial production output
summary: An output posting and a component consumption posting are distinct. For a released production order, a component with Backward flushing and a routing link code is flushed when output for the linked operation is posted; successive partial outputs can each post a share of the consumption.
tier: official
language: en
tags:
  - partial-output
  - backward-flushing
  - routing-link-code
  - production-order-component
  - consumption-journal
  - operation-output
  - onpostflushedconsumponaftercopyprodorderfieldstoitemjnlline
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
  input_hash: f56042bb5c2287a3ae1300e1d4b492869e891532
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/let-standard-flushing-post-consumption-for-partial-output.md
    title: "microsoft/BCQuality: Let standard flushing post consumption for partial production output"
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
    - change/bcquality/297
  related:
    - to: object/table/5407
      title: table 5407 "Prod. Order Component"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/enum/5417
      title: enum 5417 "Flushing Method"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000822
      title: codeunit 99000822 "Mfg. Item Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/83
      title: table 83 "Item Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/manufacturing/let-standard-flushing-post-consumption-for-partial-output.md
layer: microsoft
kind: rule
domain: manufacturing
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
  - OnPostFlushedConsumpOnAfterCopyProdOrderFieldsToItemJnlLine
---

# Let standard flushing post consumption for partial production output

> An output posting and a component consumption posting are distinct. For a released production order, a component with Backward flushing and a routing link code is flushed when output for the linked operation is posted; successive partial outputs can each post a share of the consumption.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/let-standard-flushing-post-consumption-for-partial-output.md) · microsoft layer · manufacturing · BC all · tier official · derived

## Description

An output posting and a component consumption posting are distinct. For a released production order, a component with **Backward** flushing and a routing link code is flushed when output for the linked operation is posted; successive partial outputs can each post a share of the consumption. Without a routing link code, standard backward flushing takes place when the order is changed to **Finished**. Both **Manual** and **Pick + Manual** components need explicit consumption posting; **Pick + Manual** also follows the applicable warehouse picking process.

## Best Practice

When building a shop-floor integration, post output through the standard output journal path and leave standard flushing enabled. If the integration also stages actual manual consumption, select only `Prod. Order Component` lines with `Flushing Method` of `Manual` or `Pick + Manual`. Use the method on the order component, not the current default on the item card. Do not stage a second consumption line for components BC is configured to flush. Link each operation-flushed component to the intended operation; reusing the same routing link code on different operations can cause each operation to flush the component.

To add metadata to the automatic consumption generated during operation output, subscribe to `OnPostFlushedConsumpOnAfterCopyProdOrderFieldsToItemJnlLine` on `Mfg. Item Jnl.-Post Line`. It exposes the generated consumption `Item Journal Line` by `var`, the original output line, and the `Prod. Order Component`, after the standard quantity has been calculated and before tracking is transferred and the consumption is posted. Set extension fields on the generated line; let BC post it. This event is for operation flushing, not a hook for all manual and automatic consumption paths.

See [`let-standard-flushing-post-consumption-for-partial-output.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/let-standard-flushing-post-consumption-for-partial-output.good.al).

## Anti Pattern

Stage manual consumption for every component with a remaining quantity before posting a partial output. A remaining quantity does not mean manual consumption is required: the same output can trigger standard flushing for that component.

See [`let-standard-flushing-post-consumption-for-partial-output.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/let-standard-flushing-post-consumption-for-partial-output.bad.al).

## Verification scenario

Use a released production order for 10 units with one operation and a linked **Backward** component requiring 2 units per output unit, without scrap or tracking. With standard flushing enabled, post outputs of 4 and 6. Verify net consumption of 8 after the first posting and 20 in total after the second, with no manual staging for that component. Also include distinct **Manual** and **Pick + Manual** components in a warehouse setup that supports production picks. Complete the required pick for **Pick + Manual**, verify that both manual methods are selected for explicit consumption, and verify that partial output does not flush either of them.

## References

- [Microsoft Learn: Flush components according to operation output](https://learn.microsoft.com/en-us/dynamics365/business-central/production-how-to-flush-components-according-to-operation-output).
- [Base Application: Mfg. Item Jnl.-Post Line, operation flushing and generated consumption](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Manufacturing/Inventory/Posting/MfgItemJnlPostLine.Codeunit.al#L831).

## Examples

- [Good: let-standard-flushing-post-consumption-for-partial-output.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/let-standard-flushing-post-consumption-for-partial-output.good.al)
- [Bad: let-standard-flushing-post-consumption-for-partial-output.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/let-standard-flushing-post-consumption-for-partial-output.bad.al)

## Names

- [table 5407 "Prod. Order Component"](../../../../objects/table/5407.md) (possibly related: a code span names it)
- [enum 5417 "Flushing Method"](../../../../objects/enum/5417.md) (possibly related: a code span names it)
- [codeunit 99000822 "Mfg. Item Jnl.-Post Line"](../../../../objects/codeunit/99000822.md) (possibly related: a code span names it)
- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)

## Changed by

- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
