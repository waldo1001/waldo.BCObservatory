---
id: topic/business-central/business-functionality/design-details/design-details-supply-planning
type: topic
title: "Design details: Supply planning"
summary: "Supply planning design details in Business Central: how the planning system balances supply and demand, applies reordering policies and planning parameters, and uses reservation, order tracking, action messaging, the planning assignment table and transfers. Answers how-it-works questions about planning logic."
tier: official
language: en
system: inventory
review:
  state: reviewed
  by: opus
  at: "2026-10-07T02:21:00.486Z"
  flags: []
generated:
  at: "2027-01-01T00:46:54.303Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 541891c5133e2c3b992b5bd181008292dc9710241bcc012f320e3ee5b8ef3084
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/design-details-balancing-demand-and-supply
    title: Design details - Balancing supply and demand
    date: "2026-03-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/design-details-central-concepts-of-the-planning-system
    title: Design details - central concepts of the planning system
    date: "2026-03-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/design-details-handling-reordering-policies
    title: Design details - Handling reordering policies
    date: "2024-06-12"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/design-details-planning-assignment-table
    title: Design details - Planning assignment table
    date: "2026-03-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/design-details-planning-parameters
    title: Design details - planning parameters
    date: "2025-09-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/design-details-reservation-order-tracking-and-action-messaging
    title: Design details - reservation, order tracking, and action messaging | Microsoft Docs
    date: "2026-03-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/design-details-supply-planning
    title: Design Details - Supply Planning
    date: "2023-02-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/design-details-transfers-in-planning
    title: Design details - Transfers in planning
    date: "2026-03-17"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/design-details-balancing-demand-and-supply
    - https://learn.microsoft.com/dynamics365/business-central/design-details-central-concepts-of-the-planning-system
    - https://learn.microsoft.com/dynamics365/business-central/design-details-handling-reordering-policies
    - https://learn.microsoft.com/dynamics365/business-central/design-details-planning-assignment-table
    - https://learn.microsoft.com/dynamics365/business-central/design-details-planning-parameters
    - https://learn.microsoft.com/dynamics365/business-central/design-details-reservation-order-tracking-and-action-messaging
    - https://learn.microsoft.com/dynamics365/business-central/design-details-supply-planning
    - https://learn.microsoft.com/dynamics365/business-central/design-details-transfers-in-planning
  objects: []
  features: []
  topics:
    - topic/business-central/business-functionality/design-details
  localizations: []
  videos: []
  posts: []
  guidelines: []
  changes:
    - change/bcapps/10166
    - change/bcapps/10213
    - change/bcapps/10225
    - change/bcapps/11222
    - change/bcapps/11411
    - change/bcapps/11476
    - change/bcapps/12188
    - change/bcapps/12469
    - change/bcapps/12760
    - change/bcapps/13439
    - change/bcapps/13551
    - change/bcapps/13562
    - change/bcapps/14020
    - change/bcapps/14505
    - change/bcapps/15234
    - change/bcapps/15408
    - change/bcapps/9522
    - change/bcapps/9523
    - change/bcapps/9705
    - change/bcapps/9788
learn_toc_path:
  - Business functionality
  - Design details
  - "Design details: Supply planning"
toc_file: business-central/TOC.md
parent: topic/business-central/business-functionality/design-details
children: []
coverage:
  learn: 8
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: bcfeaf5dbb15f9c040435588b66114616504378d5d23151346d7aa417b8b0583
narrative: generated
---

# Design details: Supply planning

> Supply planning design details in Business Central: how the planning system balances supply and demand, applies reordering policies and planning parameters, and uses reservation, order tracking, action messaging, the planning assignment table and transfers. Answers how-it-works questions about planning logic.

Path: [Business functionality](../../business-functionality.md) > [Design details](../design-details.md) > Design details: Supply planning · tier official · system inventory · narrative reviewed (checked by Opus)

## Overview

This section explains the logic behind Business Central supply planning. It describes the central concepts (demand-driven planning, planning parameters, dynamic order tracking, sequencing by low-level code, and warnings) and how the system balances supply orders against demand to meet inventory goals.

The pages fit together in layers. The introductory Supply Planning page and the central concepts page give the overview. Planning parameters and reordering policies cover when and how much to reorder. Balancing supply and demand covers how the system prioritizes and matches orders. The planning assignment table, reservation and order tracking, and transfers pages cover the supporting mechanisms.

Start with the Supply Planning page and the central concepts page. Then read planning parameters and reordering policies if you are configuring items. Read the balancing page if you need to understand why the planning system proposes a certain result.

## Key points

- Central concepts include demand-driven planning, planning parameters, dynamic order tracking, sequencing by low-level code, and emergency and exception warnings.
- Four reordering policies are documented: Fixed Reorder Qty., Maximum Qty., Order, and Lot-for-Lot, monitored against reorder points.
- Planning parameters cover reorder point, safety stock, time bucket, safety lead time, and rescheduling period.
- Balancing supply and demand uses inventory profiles, demand prioritization, time buckets, and order tracking links.
- The Planning Assignment table monitors demand and supply events to flag items that need recalculation for MPS or MRP.
- Reservation, order tracking, and action messaging are interrelated systems that link demand and supply to keep the order network balanced.
- Transfer orders act as dependent demand and supply across locations and are processed in sequence by transfer level code.
- The central concepts page covers dynamic and optimized low-level code calculation, planning flexibility, and finite loading.

## Learn pages

- [Design details - Balancing supply and demand](https://learn.microsoft.com/dynamics365/business-central/design-details-balancing-demand-and-supply): This article describes how to prioritized goals by balancing supply with demand.
- [Design details - central concepts of the planning system](https://learn.microsoft.com/dynamics365/business-central/design-details-central-concepts-of-the-planning-system): Planning suggests actions for the user to take based on the demand/supply situation and the items' planning parameters.
  - In the observatory: [Page 5430 "Planning Error Log"](../../../../objects/page/5430.md), [Page 5522 "Order Planning"](../../../../objects/page/5522.md), [Page 6512 "Item Tracking Code Card"](../../../../objects/page/6512.md), [Page 99000768 "Manufacturing Setup"](../../../../objects/page/99000768.md), [Page 99000852 "Planning Worksheet"](../../../../objects/page/99000852.md), [Page 99000855 "Untracked Planning Elements"](../../../../objects/page/99000855.md)
- [Design details - Handling reordering policies](https://learn.microsoft.com/dynamics365/business-central/design-details-handling-reordering-policies): This article gives an overview of the reordering policies you can use in supply planning.
  - In the observatory: [Page 1 "Company Information"](../../../../objects/page/1.md), [Page 30 "Item Card"](../../../../objects/page/30.md), [Page 5703 "Location Card"](../../../../objects/page/5703.md)
- [Design details - Planning assignment table](https://learn.microsoft.com/dynamics365/business-central/design-details-planning-assignment-table): This topic provides insight into what happens when a change in the demand or supply patterns requires that you calculate how you plan for an item.
  - In the observatory: [Table 99000850 "Planning Assignment"](../../../../objects/table/99000850.md)
- [Design details - planning parameters](https://learn.microsoft.com/dynamics365/business-central/design-details-planning-parameters): This article describes the different planning parameters that you can use and how they affect the planning system.
  - In the observatory: [Page 1 "Company Information"](../../../../objects/page/1.md), [Page 30 "Item Card"](../../../../objects/page/30.md), [Page 461 "Inventory Setup"](../../../../objects/page/461.md), [Page 5522 "Order Planning"](../../../../objects/page/5522.md), [Page 5703 "Location Card"](../../../../objects/page/5703.md), [Page 99000768 "Manufacturing Setup"](../../../../objects/page/99000768.md)
- [Design details - reservation, order tracking, and action messaging \| Microsoft Docs](https://learn.microsoft.com/dynamics365/business-central/design-details-reservation-order-tracking-and-action-messaging): The reservation system is comprehensive and includes the interrelated and parallel features of Order Tracking and Action Messaging.
  - In the observatory: [Page 497 "Reservation Entries"](../../../../objects/page/497.md), [Page 498 "Reservation"](../../../../objects/page/498.md), [Page 99000855 "Untracked Planning Elements"](../../../../objects/page/99000855.md), [Table 337 "Reservation Entry"](../../../../objects/table/337.md)
- [Design Details - Supply Planning](https://learn.microsoft.com/dynamics365/business-central/design-details-supply-planning): This article describes the concepts and principles in the supply planning features in Business Central.
  - In the observatory: [Table 99000850 "Planning Assignment"](../../../../objects/table/99000850.md)
- [Design details - Transfers in planning](https://learn.microsoft.com/dynamics365/business-central/design-details-transfers-in-planning): Learn how to use transfer orders as a source of supply when planning inventory levels.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10166 [Extensibility Request] issue 29643: enable split transfer demand profiles](../../../../changes/bcapps/10166.md) (code change): "Transfer demand profile handling now supports an event that allows extensions"
- [#10213 Bug 8845 Old Prices Calculated in Req. Worksheet](../../../../changes/bcapps/10213.md) (code change): "Validating other Requisition Line fields no longer sets Order Date earlier than the work date"
- [#10225 [Master]-When we run the Order Planning Worksheet by Project, a supply suggestion is created for items that are already received but not invoiced in Purchase Orders, but only after updating Order and Posting Dates on Purchase Order.](../../../../changes/bcapps/10225.md) (code change): "Order Planning Worksheet run by project creating supply suggestions for items already received"
- [#11222 Improve Low-Level Code Calculator performance](../../../../changes/bcapps/11222.md) (code change): "Low-Level Code Calculator performance improved by filtering out items without"
- [#11411 [Master]-Item Availability by BOM Level Produces Inconsistent Able-to-Make Results When G-TOP-BOM-02 Replenishment Changes from Assembly to Purchase - 2606050050002529](../../../../changes/bcapps/11411.md) (code change): "Fixed inconsistent able-to-make calculations in BOM analysis when a component's"
- [#11476 [29.X]-Item Availability by BOM Level Produces Inconsistent Able-to-Make Results When G-TOP-BOM-02 Replenishment Changes from Assembly to Purchase - 2606050050002529- #11411](../../../../changes/bcapps/11476.md) (code change): "Fixed inconsistent able-to-make results in Item Availability by BOM Level"
- [#12188 [Master]-Reserved quantities do not match the expected quantities after planning - regression due to correction](../../../../changes/bcapps/12188.md) (code change): "Reserved quantities do not match the expected quantities after planning"
- [#12469 [main] carry out overwrites changed req wksh direct unit cost](../../../../changes/bcapps/12469.md) (code change): "Manual Direct Unit Cost values are now kept when requisition lines are converted"
- [#12760 [29.X]-Order Planning Calculate Plan Stops on Blocked Item and Does Not Process Remaining Valid Demand.](../../../../changes/bcapps/12760.md) (code change): "Order Planning feature now correctly processes remaining valid demand"
- [#13439 Validate negative Reorder Quantity for Fixed Reorder Qty. planning](../../../../changes/bcapps/13439.md) (code change): "Item, Item Template, and Stockkeeping Unit now reject negative Reorder Quantities"
- [#13551 [29.X]-Reserved quantities do not match the expected quantities after planning](../../../../changes/bcapps/13551.md) (code change): "reserved quantities match the expected quantities after planning"
- [#13562 [29.X]-Production Order Fails to Finish Due to Quantity Rounding Difference Between Component Consumption and Item Tracking Quantity - Copy](../../../../changes/bcapps/13562.md) (code change): "production order can now be finished when the component consumption and the item tracking quantity differ only by rounding"
- [#14020 Bug 650215: Direct Transfer route does not populate configured In-Transit Code on transfer order](../../../../changes/bcapps/14020.md) (code change): "Transfer orders using routes now correctly apply the configured In-Transit Code"
- [#14505 [main] Bug 649010: Transfer Route bypasses Direct Transfer validation and creates orders that fail during posting](../../../../changes/bcapps/14505.md) (code change): "Transfer Route bypasses Direct Transfer validation and creates orders"
- [#15234 Inventory: Issue order tracking action messages once per item tracking change](../../../../changes/bcapps/15234.md) (code change): "order tracking action messages once per item tracking change"
- [#15408 Bug 659694: Prevent Order Planning batch collisions and line number overflow](../../../../changes/bcapps/15408.md) (code change): "Order Planning now prevents batch collisions from sorting issues"
- [#9522 Issue #9473 OnAfterIncreaseQty](../../../../changes/bcapps/9522.md) (code change): "Extensions can hook in after a quantity increase during planning"
- [#9523 Issue #9474 OnBeforeDecreaseQtyForMaxQty](../../../../changes/bcapps/9523.md) (code change): "Raised before the quantity is decreased for the maximum quantity"
- [#9705 [master] Transfer Order header deletion blocked by reserved quantity — inconsistent with line deletion and all other document types](../../../../changes/bcapps/9705.md) (code change): "Transfer order header deletion is now allowed when reserved quantities exist"
- [#9788 [Master]-Incorrect Reservation Split Generated After Replanning a Replenishment Production Order Created by MRP Planning Run](../../../../changes/bcapps/9788.md) (code change): "replanning production orders with multiple component lines using the same"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
