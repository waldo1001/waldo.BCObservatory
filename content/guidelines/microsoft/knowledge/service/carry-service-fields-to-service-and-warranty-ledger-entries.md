---
id: guideline/microsoft/knowledge/service/carry-service-fields-to-service-and-warranty-ledger-entries
type: guideline
title: Carry fields to service and warranty ledger entries from ordinary service documents
summary: 'Codeunit "ServLedgEntries-Post" builds Service Ledger Entry rows field by field from the service header, service line and service item line. It has several insert paths, each with its own event raised just before the Insert:'
tier: official
language: en
tags:
  - service-ledger-entry
  - warranty-ledger-entry
  - servledgentries-post
  - onbeforeservledgerentryinsert
  - onbeforewarrantyledgerentryinsert
  - servcontractmanagement
  - service-contract
  - onbeforeservheadermodify
  - service-line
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
  input_hash: 75f8247624399852b9e49b967c906a37213ad5e0
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/carry-service-fields-to-service-and-warranty-ledger-entries.md
    title: "microsoft/BCQuality: Carry fields to service and warranty ledger entries from ordinary service documents"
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
    - change/bcquality/294
  related:
    - to: object/codeunit/5912
      title: codeunit 5912 "ServLedgEntries-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5907
      title: table 5907 "Service Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5908
      title: table 5908 "Warranty Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/service/carry-service-fields-to-service-and-warranty-ledger-entries.md
layer: microsoft
kind: rule
domain: service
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
  - ServContractManagement
  - OnBeforeWarrantyLedgerEntryInsert
  - OnBeforeServLedgerEntryInsert
---

# Carry fields to service and warranty ledger entries from ordinary service documents

> Codeunit "ServLedgEntries-Post" builds Service Ledger Entry rows field by field from the service header, service line and service item line. It has several insert paths, each with its own event raised just before the Insert:

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/carry-service-fields-to-service-and-warranty-ledger-entries.md) · microsoft layer · service · BC all · tier official · derived

## Description

Codeunit `"ServLedgEntries-Post"` builds `Service Ledger Entry` rows field by field from the service header, service line and service item line. It has several insert paths, each with its own event raised just before the `Insert`:

- usage on posting: `OnBeforeServLedgerEntryInsert(var ServiceLedgerEntry; ServiceLine; ServiceItemLine; ServiceHeader)`;
- sale on invoicing: `OnBeforeServLedgerEntrySaleInsert(var ServiceLedgerEntry; ServiceLine; ServiceItemLine; ServiceHeader)`;
- credit memo: `OnInsertServLedgEntryCrMemoOnBeforeServLedgEntryInsert(var ServiceLedgerEntry; ServiceHeader; ServiceLine)`;
- credit memo usage: `OnInsertServLedgerEntryCrMUsageOnBeforeServLedgEntryInsert(var ServiceLedgerEntry; ServiceHeader; ServiceLine)`.

`Warranty Ledger Entry` rows are built in the same codeunit and raise `OnBeforeWarrantyLedgerEntryInsert(var WarrantyLedgerEntry; ServiceLine)`. The parameter order differs between the events, so a subscriber written for one does not match another.

These hooks cover ordinary service-document posting. `ServContractManagement` can insert service ledger entries before contract invoicing; invoicing later closes those existing entries, so the four hooks do not populate them. See [service contract invoices are built from contract service ledger entries](service-contract-invoices-are-built-from-contract-service-ledger-entries.md) for contract creation and credit paths.

## Best Practice

Add the field to `Service Ledger Entry` and subscribe to each insert event required by the business scope. The sample covers usage, sale, credit memo and credit memo usage from ordinary service documents. Add the field to `Warranty Ledger Entry` and use `OnBeforeWarrantyLedgerEntryInsert` only when warranty analysis needs it.

See sample: [`carry-service-fields-to-service-and-warranty-ledger-entries.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/carry-service-fields-to-service-and-warranty-ledger-entries.good.al).

## Anti Pattern

Subscribe only to `OnBeforeServLedgerEntryInsert` when sale or credit memo entries also need the value. The same subscriber is sufficient for a usage-only requirement. Do not repair missing coverage by modifying posted entries; see [do not modify or delete posted ledger entries](../finance/do-not-modify-or-delete-posted-ledger-entries.md).

See sample: [`carry-service-fields-to-service-and-warranty-ledger-entries.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/carry-service-fields-to-service-and-warranty-ledger-entries.bad.al).

## References

- [ServLedgEntries-Post, service and warranty ledger inserts](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Service/Posting/ServLedgEntriesPost.Codeunit.al).

## Examples

- [Good: carry-service-fields-to-service-and-warranty-ledger-entries.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/carry-service-fields-to-service-and-warranty-ledger-entries.good.al)
- [Bad: carry-service-fields-to-service-and-warranty-ledger-entries.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/carry-service-fields-to-service-and-warranty-ledger-entries.bad.al)

## Names

- [codeunit 5912 "ServLedgEntries-Post"](../../../../objects/codeunit/5912.md) (possibly related: a code span names it)
- [table 5907 "Service Ledger Entry"](../../../../objects/table/5907.md) (possibly related: a code span names it)
- [table 5908 "Warranty Ledger Entry"](../../../../objects/table/5908.md) (possibly related: a code span names it)

## Changed by

- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
