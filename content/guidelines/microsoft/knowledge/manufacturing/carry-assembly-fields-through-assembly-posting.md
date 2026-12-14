---
id: guideline/microsoft/knowledge/manufacturing/carry-assembly-fields-through-assembly-posting
type: guideline
title: Carry assembly fields through assembly posting
summary: '"Assembly-Post" uses two different mechanisms. It creates Posted Assembly Header with TransferFields(AssemblyHeader) and each Posted Assembly Line with TransferFields(AssemblyLine), so fields with the same number and type are copied. The undo of a posted assembly copies back the same way.'
tier: official
language: en
tags:
  - assembly-header
  - assembly-line
  - posted-assembly-header
  - posted-assembly-line
  - assembly-post
  - transferfields
  - item-journal-line
  - onbeforepostitemconsumption
  - onaftercreateitemjnllinefromassemblyheader
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-14T00:16:23.065Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 81935287fd4e9667d27cb4831407b580c8edfd54
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-assembly-fields-through-assembly-posting.md
    title: "microsoft/BCQuality: Carry assembly fields through assembly posting"
    date: "2026-12-10"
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
    - change/bcquality/314
    - change/bcquality/297
  related:
    - to: object/codeunit/900
      title: codeunit 900 "Assembly-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/910
      title: table 910 "Posted Assembly Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/911
      title: table 911 "Posted Assembly Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/900
      title: table 900 "Assembly Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/901
      title: table 901 "Assembly Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/83
      title: table 83 "Item Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/32
      title: table 32 "Item Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/manufacturing/carry-assembly-fields-through-assembly-posting.md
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
  - PostResourceConsumption
  - OnAfterInitItemLedgEntry
  - OnBeforePostItemConsumption
  - OnAfterCreateItemJnlLineFromAssemblyLine
---

# Carry assembly fields through assembly posting

> "Assembly-Post" uses two different mechanisms. It creates Posted Assembly Header with TransferFields(AssemblyHeader) and each Posted Assembly Line with TransferFields(AssemblyLine), so fields with the same number and type are copied. The undo of a posted assembly copies back the same way.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-assembly-fields-through-assembly-posting.md) · microsoft layer · manufacturing · BC all · tier official · derived

## Description

`"Assembly-Post"` uses two different mechanisms. It creates `Posted Assembly Header` with `TransferFields(AssemblyHeader)` and each `Posted Assembly Line` with `TransferFields(AssemblyLine)`, so fields with the same number and type are copied. The undo of a posted assembly copies back the same way.

The item journal lines it posts are built field by field, with a separate event per kind of line:

- **Output of the assembled item:** `OnAfterCreateItemJnlLineFromAssemblyHeader(var ItemJournalLine; AssemblyHeader)`.
- **Item components:** `OnBeforePostItemConsumption(var AssemblyHeader; var AssemblyLine; var ItemJournalLine)`, raised just before the line is posted.
- **Resource lines:** `OnAfterCreateItemJnlLineFromAssemblyLine(var ItemJournalLine; AssemblyLine)`. Despite its name, this event is raised only in `PostResourceConsumption`, for lines of type Resource; item component lines never reach it.

## Best Practice

For posted assembly documents, give the field the same number, type and length on `Assembly Header` and `Posted Assembly Header`, or on `Assembly Line` and `Posted Assembly Line`, as for sales and purchase documents; see mirror sales fields on every TransferFields target.

For item ledger entries, add the field to `Item Journal Line` and copy it in the event of the line kind that must carry it, then from the journal line to the entry with `OnAfterInitItemLedgEntry`, as in carry sales line fields to the item ledger. Use `OnBeforePostItemConsumption` for component items.

This rule is the choice of event per line kind. Copying from the journal line to the entry is the separate rule in carry sales line fields to the item ledger. A change that copies the value to `Item Journal Line` in the right event complies with this article even when the `Item Ledger Entry` hop is not part of the reviewed code; do not report it under this article.

See sample: [`carry-assembly-fields-through-assembly-posting.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-assembly-fields-through-assembly-posting.good.al).

## Anti Pattern

Subscribe to `OnAfterCreateItemJnlLineFromAssemblyLine` to carry a field from each component line to its consumption entry. Item components never raise it, so the consumption entries stay empty, and only resource lines get the value.

See sample: [`carry-assembly-fields-through-assembly-posting.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-assembly-fields-through-assembly-posting.bad.al).

## References

- [Assembly-Post, posted documents with TransferFields and the item journal line events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Assembly/Posting/AssemblyPost.Codeunit.al).

## Examples

- [Good: carry-assembly-fields-through-assembly-posting.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-assembly-fields-through-assembly-posting.good.al)
- [Bad: carry-assembly-fields-through-assembly-posting.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/manufacturing/carry-assembly-fields-through-assembly-posting.bad.al)

## Names

- [codeunit 900 "Assembly-Post"](../../../../objects/codeunit/900.md) (possibly related: a code span names it)
- [table 910 "Posted Assembly Header"](../../../../objects/table/910.md) (possibly related: a code span names it)
- [table 911 "Posted Assembly Line"](../../../../objects/table/911.md) (possibly related: a code span names it)
- [table 900 "Assembly Header"](../../../../objects/table/900.md) (possibly related: a code span names it)
- [table 901 "Assembly Line"](../../../../objects/table/901.md) (possibly related: a code span names it)
- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)
- [table 32 "Item Ledger Entry"](../../../../objects/table/32.md) (possibly related: a code span names it)

## Changed by

- [#314 Measure and improve how agents discover knowledge (ADO 663696)](../../../../changes/bcquality/314.md), 2026-12-10
- [#297 Add AL review guidance for manufacturing and projects](../../../../changes/bcquality/297.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
