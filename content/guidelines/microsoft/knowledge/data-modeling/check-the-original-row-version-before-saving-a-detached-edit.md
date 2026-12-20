---
id: guideline/microsoft/knowledge/data-modeling/check-the-original-row-version-before-saving-a-detached-edit
type: guideline
title: Check the original row version before saving a detached edit
summary: An AL page can collect edits in a temporary buffer and later use a fresh Get to update the persistent record. A competing edit committed before that lookup is already in the fresh record.
tier: official
language: en
tags:
  - systemrowversion
  - systemid
  - systemmodifiedat
  - temporary-table
  - readisolation
  - updlock
  - concurrency
  - modify
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-20T00:11:39.830Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 200b0954a5c9bd5063b5a7ddafca51c8cfa0621b
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/check-the-original-row-version-before-saving-a-detached-edit.md
    title: "microsoft/BCQuality: Check the original row version before saving a detached edit"
    date: "2026-12-18"
    commit: 1fee36f98688c11fd9067b00fcb597804ae8023e
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/errorinfo/errorinfo-systemid-method
  objects: []
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
  changes:
    - change/bcquality/324
repo_path: microsoft/knowledge/data-modeling/check-the-original-row-version-before-saving-a-detached-edit.md
layer: microsoft
kind: rule
domain: data-modeling
bc_version:
  - 22..
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - SystemId
  - SystemRowVersion
  - ReadIsolation
---

# Check the original row version before saving a detached edit

> An AL page can collect edits in a temporary buffer and later use a fresh Get to update the persistent record. A competing edit committed before that lookup is already in the fresh record.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/check-the-original-row-version-before-saving-a-detached-edit.md) · microsoft layer · data-modeling · BC 22.. · tier official · derived

## Description

An AL page can collect edits in a temporary buffer and later use a fresh `Get` to update the persistent record. A competing edit committed before that lookup is already in the fresh record. Checking only that the row still exists, or comparing two values from that fresh read, loses the version the user actually edited. Taking an update lock at save time alone cannot reveal an earlier change.

## Best Practice

When the contract requires rejecting stale edits, retain the original persistent row's company, key, `SystemId` and `SystemRowVersion` in trusted session state when populating the buffer. At save, resolve and authorize the intended company and row again. In a short write transaction, read the persistent row for update, reject missing, replaced or changed rows, then validate and apply only permitted edits. Keep the comparison and write together without an intervening commit. Handle conflicts by reloading the current values.

The sample uses instance-level `ReadIsolation` on a current-company record. Other strategies that enforce the same version precondition are valid. Do not prescribe an additional lock for every bound page or treat a temporary row's system fields as proof of the persistent version. A merge policy that deliberately accepts intervening changes needs different checks.

See sample: [`check-the-original-row-version-before-saving-a-detached-edit.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/check-the-original-row-version-before-saving-a-detached-edit.good.al).

## Anti Pattern

Read a fresh record on save, check only its identity, and overwrite an intervening edit with an older buffered value. The same row can have the same `SystemId` throughout both edits.

See sample: [`check-the-original-row-version-before-saving-a-detached-edit.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/check-the-original-row-version-before-saving-a-detached-edit.bad.al).

## References

- [Table system fields, identity and SQL row version](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-table-system-fields)
- [Record instance isolation and read-before-write](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-read-isolation)
- [Record.ReadIsolation runtime availability](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/methods-auto/record/record-readisolation-method)

## Examples

- [Good: check-the-original-row-version-before-saving-a-detached-edit.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/check-the-original-row-version-before-saving-a-detached-edit.good.al)
- [Bad: check-the-original-row-version-before-saving-a-detached-edit.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/data-modeling/check-the-original-row-version-before-saving-a-detached-edit.bad.al)

## Names

- [ErrorInfo.SystemId(\[Guid\]) Method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/errorinfo/errorinfo-systemid-method) (names SystemId)

## Changed by

- [#324 Check the original row version when saving a detached AL edit](../../../../changes/bcquality/324.md), 2026-12-18

---

From microsoft/BCQuality at 1fee36f, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
