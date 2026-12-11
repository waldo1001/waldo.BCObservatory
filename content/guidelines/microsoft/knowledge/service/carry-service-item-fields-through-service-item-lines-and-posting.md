---
id: guideline/microsoft/knowledge/service/carry-service-item-fields-through-service-item-lines-and-posting
type: guideline
title: Carry service item fields through service item lines and service posting
summary: A service order has two kinds of lines. Service Item Line (table 5901) says which Service Item (table 5940) is being serviced. Service Line (table 5902) holds the items, resources, costs and G/L accounts used or charged, and points to its item line through Service Item Line No..
tier: official
language: en
tags:
  - service-item
  - service-item-line
  - service-line
  - onaftersetserviteminfo
  - setserviteminfo
  - service-item-line-no
  - serv-posting-journals-mgt
  - onaftercopytoitemjnlline
  - onaftercopytoresjournalline
  - service-post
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
  input_hash: 5574f6f167ef2c5da6373344fdc47495548bfa29
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/carry-service-item-fields-through-service-item-lines-and-posting.md
    title: "microsoft/BCQuality: Carry service item fields through service item lines and service posting"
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
    - to: object/table/5901
      title: table 5901 "Service Item Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5940
      title: table 5940 "Service Item"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5902
      title: table 5902 "Service Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5987
      title: codeunit 5987 "Serv-Posting Journals Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5900
      title: table 5900 "Service Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/22
      title: codeunit 22 "Item Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/212
      title: codeunit 212 "Res. Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/817
      title: codeunit 817 "Service Post Invoice"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/12
      title: codeunit 12 "Gen. Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5907
      title: table 5907 "Service Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/83
      title: table 83 "Item Journal Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/203
      title: table 203 "Res. Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/32
      title: table 32 "Item Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/service/carry-service-item-fields-through-service-item-lines-and-posting.md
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
  - SetServItemInfo
  - CopyToItemJnlLine
  - OnAfterCopyToItemJnlLine
  - CopyToResJournalLine
  - OnAfterCopyToResJournalLine
  - PostLedgerEntry
  - CopyToGenJournalLine
  - OnAfterCopyToGenJnlLine
  - OnAfterSetServItemInfo
  - OnValidateServiceItemLineNoOnBeforeValidateContractNo
  - OnAfterInitItemLedgEntry
  - OnAfterCopyFromResJnlLine
  - TransferFields
---

# Carry service item fields through service item lines and service posting

> A service order has two kinds of lines. Service Item Line (table 5901) says which Service Item (table 5940) is being serviced. Service Line (table 5902) holds the items, resources, costs and G/L accounts used or charged, and points to its item line through Service Item Line No..

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/carry-service-item-fields-through-service-item-lines-and-posting.md) · microsoft layer · service · BC all · tier official · derived

## Description

A service order has two kinds of lines. `Service Item Line` (table 5901) says which `Service Item` (table 5940) is being serviced. `Service Line` (table 5902) holds the items, resources, costs and G/L accounts used or charged, and points to its item line through `Service Item Line No.`. Each hop is a field-by-field copy with its own event:

| Hop | Where | Event |
| --- | --- | --- |
| Service item to service item line | `Service Item Line`.`SetServItemInfo`, called when `Service Item No.` is validated | `OnAfterSetServItemInfo(var ServiceItemLine; xServiceItemLine; ServiceItem)` |
| Service item line to service line | `Service Line`, validation of `Service Item Line No.` | `OnValidateServiceItemLineNoOnBeforeValidateContractNo(var ServiceLine; ServItemLine)` |

On orders, validating `Service Item No.` on a service line finds the item line and validates `Service Item Line No.`, so the second event covers both fields. On service invoices and credit memos there is no item line step: the `Service Item No.` validation on the service line returns before any item line lookup.

At posting, `Serv-Posting Journals Mgt.` splits each service line by type, and each ledger gets its own journal line:

- items: `Service Header`.`CopyToItemJnlLine` and `Service Line`.`CopyToItemJnlLine` (event `OnAfterCopyToItemJnlLine` on each table), then `Item Jnl.-Post Line`;
- resources: `CopyToResJournalLine` on both tables (event `OnAfterCopyToResJournalLine`), then `Res. Jnl.-Post Line`. Shipping and consuming post a `Usage` entry, invoicing posts a `Sale` entry;
- customer: `Service Post Invoice`.`PostLedgerEntry` builds the customer line with `Service Header`.`CopyToGenJournalLine` (event `OnAfterCopyToGenJnlLine`), then `Gen. Jnl.-Post Line`.

None of these copies sets the service item number. Only `Service Ledger Entry` records which service item was serviced; see [carry service fields to service and warranty ledger entries](carry-service-fields-to-service-and-warranty-ledger-entries.md).

## Best Practice

Decide which records must show the service item value, then extend each hop on that path. Add the field to `Service Item Line` and copy it in `OnAfterSetServItemInfo`. Add it to `Service Line` and copy it in `OnValidateServiceItemLineNoOnBeforeValidateContractNo`. For invoices and credit memos without item lines, copy from `Service Item` when `Service Line`.`Service Item No.` is validated.

From the service line, follow the ledger the plan names. For item ledger entries, copy to `Item Journal Line` in `OnAfterCopyToItemJnlLine` on `Service Line`, then to the entry in `OnAfterInitItemLedgEntry`; see carry sales line fields to the item ledger. For resource ledger entries, copy in `OnAfterCopyToResJournalLine` on `Service Line`, then in `OnAfterCopyFromResJnlLine` on `Res. Ledger Entry`. Posted service documents take the value by `TransferFields`; see [mirror service fields on posted service documents](mirror-service-fields-and-follow-up-after-service-posting.md).

See sample: [`carry-service-item-fields-through-service-item-lines-and-posting.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/carry-service-item-fields-through-service-item-lines-and-posting.good.al).

## Anti Pattern

Add the field to `Service Item` and `Item Ledger Entry` with the same number and expect posting to fill it. No step copies the service item to the journal lines, so the entry stays empty. Or read the service item again in `OnAfterInitItemLedgEntry`: the item journal line has no service item number, and one service order can service several items.

See sample: [`carry-service-item-fields-through-service-item-lines-and-posting.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/carry-service-item-fields-through-service-item-lines-and-posting.bad.al).

## References

- [Service Item Line, Service Item No. validation and SetServItemInfo](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Service/Document/ServiceItemLine.Table.al).
- [Service Line, Service Item Line No. validation, CopyToItemJnlLine and CopyToResJournalLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Service/Document/ServiceLine.Table.al).
- [Serv-Posting Journals Mgt., item and resource journal lines](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Service/Posting/ServPostingJournalsMgt.Codeunit.al).
- [Service Post Invoice, PostLedgerEntry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Service/Posting/ServicePostInvoice.Codeunit.al).
- [Service Header, CopyToGenJournalLine](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Service/Document/ServiceHeader.Table.al).

## Examples

- [Good: carry-service-item-fields-through-service-item-lines-and-posting.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/carry-service-item-fields-through-service-item-lines-and-posting.good.al)
- [Bad: carry-service-item-fields-through-service-item-lines-and-posting.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/service/carry-service-item-fields-through-service-item-lines-and-posting.bad.al)

## Names

- [table 5901 "Service Item Line"](../../../../objects/table/5901.md) (possibly related: a code span names it)
- [table 5940 "Service Item"](../../../../objects/table/5940.md) (possibly related: a code span names it)
- [table 5902 "Service Line"](../../../../objects/table/5902.md) (possibly related: a code span names it)
- [codeunit 5987 "Serv-Posting Journals Mgt."](../../../../objects/codeunit/5987.md) (possibly related: a code span names it)
- [table 5900 "Service Header"](../../../../objects/table/5900.md) (possibly related: a code span names it)
- [codeunit 22 "Item Jnl.-Post Line"](../../../../objects/codeunit/22.md) (possibly related: a code span names it)
- [codeunit 212 "Res. Jnl.-Post Line"](../../../../objects/codeunit/212.md) (possibly related: a code span names it)
- [codeunit 817 "Service Post Invoice"](../../../../objects/codeunit/817.md) (possibly related: a code span names it)
- [codeunit 12 "Gen. Jnl.-Post Line"](../../../../objects/codeunit/12.md) (possibly related: a code span names it)
- [table 5907 "Service Ledger Entry"](../../../../objects/table/5907.md) (possibly related: a code span names it)
- [table 83 "Item Journal Line"](../../../../objects/table/83.md) (possibly related: a code span names it)
- [table 203 "Res. Ledger Entry"](../../../../objects/table/203.md) (possibly related: a code span names it)
- [table 32 "Item Ledger Entry"](../../../../objects/table/32.md) (possibly related: a code span names it)

## Changed by

- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
