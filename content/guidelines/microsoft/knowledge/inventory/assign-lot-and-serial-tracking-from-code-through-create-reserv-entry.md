---
id: guideline/microsoft/knowledge/inventory/assign-lot-and-serial-tracking-from-code-through-create-reserv-entry
type: guideline
title: Assign lot and serial tracking from code through Create Reserv. Entry
summary: Lot and serial numbers on an unposted source line are not fields of the line. They are Reservation Entry rows that point to the line through Source Type, Source Subtype, Source ID, Source Batch Name, Source Prod. Order Line and Source Ref. No..
tier: official
language: en
tags:
  - item-tracking
  - lot-no
  - serial-no
  - reservation-entry
  - create-reserv-entry
  - createreserventryfor
  - createentry
  - tracking-specification
  - item-journal-line
  - prospect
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
  input_hash: eca9f713992a4e6cb8a3e0e5af68314a9b7d1895
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/assign-lot-and-serial-tracking-from-code-through-create-reserv-entry.md
    title: "microsoft/BCQuality: Assign lot and serial tracking from code through Create Reserv. Entry"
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
    - to: object/table/337
      title: table 337 "Reservation Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/22
      title: codeunit 22 "Item Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/99000830
      title: codeunit 99000830 "Create Reserv. Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/inventory/assign-lot-and-serial-tracking-from-code-through-create-reserv-entry.md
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
  - CreateReservEntryFor
  - SetDates
  - CreateEntry
  - SignFactor
---

# Assign lot and serial tracking from code through Create Reserv. Entry

> Lot and serial numbers on an unposted source line are not fields of the line. They are Reservation Entry rows that point to the line through Source Type, Source Subtype, Source ID, Source Batch Name, Source Prod. Order Line and Source Ref. No..

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/assign-lot-and-serial-tracking-from-code-through-create-reserv-entry.md) · microsoft layer · inventory · BC all · tier official · derived

## Description

Lot and serial numbers on an unposted source line are not fields of the line. They are `Reservation Entry` rows that point to the line through `Source Type`, `Source Subtype`, `Source ID`, `Source Batch Name`, `Source Prod. Order Line` and `Source Ref. No.`. When an item journal line posts, `Item Jnl.-Post Line` reads those entries through `"Item Tracking Management".RetrieveItemTracking`, sums them per lot and serial, and splits the line into one item ledger entry per tracking combination.

The Item Tracking Lines page creates these entries with codeunit `"Create Reserv. Entry"`: `CreateReservEntryFor` sets the source, quantities and tracking, `SetDates` sets warranty and expiration dates, and `CreateEntry` inserts the row with a reservation status. `CreateReservEntryFor` applies `SignFactor` to the input quantities; that factor derives from the source type and subtype, not the actual journal quantity. The page uses status `Surplus` for order-network sources such as sales and purchase order lines, and `Prospect` for other sources such as journal lines; `"Item Tracking Management".IsOrderNetworkEntity` makes that decision.

## Best Practice

A feature that assigns lots or serials from code, for example from a scanner or an import, follows the same calls as the page:

1. Put the tracking values on a `Reservation Entry` variable with its tracking fields, such as `"Lot No."`.
2. Call `CreateReservEntryFor` with the source identity, quantity per unit of measure, and source-relative tracking quantities. Do not remove the sign from a negative journal quantity: for example, a negative Positive Adjmt. needs a negative input before the subtype factor is applied. The sample only supports positive journal quantities and rejects zero or negative quantities explicitly.
3. Call `SetDates` when the item tracking code needs expiration or warranty dates.
4. Call `CreateEntry` with item, variant, location and description from the line, and the status the page would use for that source.

Validate that the tracking quantity's magnitude does not exceed the source line's quantity, and keep the source-relative sign when supporting negative quantities. Moving existing tracking between two document lines is a different operation; see [transfer item tracking through source reservation codeunits](../scm/transfer-item-tracking-through-source-reservation-codeunits.md).

See sample: [`assign-lot-and-serial-tracking-from-code-through-create-reserv-entry.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/assign-lot-and-serial-tracking-from-code-through-create-reserv-entry.good.al).

## Anti Pattern

Insert `Reservation Entry` rows directly with a computed `Entry No.` and hand-filled source and quantity fields. The insert bypasses the sign handling, the status choice and the other fields `Create Reserv. Entry` maintains, so posting can reject the tracking or split the line on the wrong quantities. Deleting or rewriting reservation entries later has the same problem; see [cancel reservations through reservation management](../scm/cancel-reservations-through-reservation-management.md).

See sample: [`assign-lot-and-serial-tracking-from-code-through-create-reserv-entry.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/assign-lot-and-serial-tracking-from-code-through-create-reserv-entry.bad.al).

## References

- [Create Reserv. Entry](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/CreateReservEntry.Codeunit.al).
- [Item Tracking Lines page, RegisterChange insert path](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/ItemTrackingLines.Page.al).
- [Item Tracking Management, RetrieveItemTracking and IsOrderNetworkEntity](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Inventory/Tracking/ItemTrackingManagement.Codeunit.al).
- [Design details: Item Tracking Lines window](https://learn.microsoft.com/en-us/dynamics365/business-central/design-details-item-tracking-lines-window).

## Examples

- [Good: assign-lot-and-serial-tracking-from-code-through-create-reserv-entry.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/assign-lot-and-serial-tracking-from-code-through-create-reserv-entry.good.al)
- [Bad: assign-lot-and-serial-tracking-from-code-through-create-reserv-entry.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/inventory/assign-lot-and-serial-tracking-from-code-through-create-reserv-entry.bad.al)

## Names

- [table 337 "Reservation Entry"](../../../../objects/table/337.md) (possibly related: a code span names it)
- [codeunit 22 "Item Jnl.-Post Line"](../../../../objects/codeunit/22.md) (possibly related: a code span names it)
- [codeunit 99000830 "Create Reserv. Entry"](../../../../objects/codeunit/99000830.md) (possibly related: a code span names it)

## Changed by

- [#295 Add AL review guidance for inventory and warehouse flows](../../../../changes/bcquality/295.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
