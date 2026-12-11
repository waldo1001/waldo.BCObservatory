---
id: guideline/microsoft/knowledge/sales-purchase/link-sales-returns-to-the-original-item-entry
type: guideline
title: Link a sales return to the original item entry for exact cost reversal
summary: 'When a customer returns an item, exact cost reversal values the returned inventory at the cost of the original sale. The link is a fixed application to the outbound Item Ledger Entry: for an untracked item on a sales return line, this is Sales Line."Appl.-from Item Entry".'
tier: official
language: en
tags:
  - sales-return-order
  - exact-cost-reversing
  - appl-from-item-entry
  - item-application
  - posted-sales-shipment
  - get-posted-document-lines-to-reverse
  - copy-document-mgt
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
  input_hash: 43fef66b88b6f62114ad5284ba64d35c49dcad6c
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/link-sales-returns-to-the-original-item-entry.md
    title: "microsoft/BCQuality: Link a sales return to the original item entry for exact cost reversal"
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
    - change/bcquality/296
  related:
    - to: object/codeunit/6620
      title: codeunit 6620 "Copy Document Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/sales-purchase/link-sales-returns-to-the-original-item-entry.md
layer: microsoft
kind: rule
domain: sales-purchase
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
  - OnAfterCopySalesLineFromSalesShptLineBuffer
  - CopySalesShptLinesToDoc
---

# Link a sales return to the original item entry for exact cost reversal

> When a customer returns an item, exact cost reversal values the returned inventory at the cost of the original sale. The link is a fixed application to the outbound Item Ledger Entry: for an untracked item on a sales return line, this is Sales Line."Appl.-from Item Entry".

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/link-sales-returns-to-the-original-item-entry.md) · microsoft layer · sales-purchase · BC all · tier official · derived

## Description

When a customer returns an item, exact cost reversal values the returned inventory at the cost of the original sale. The link is a fixed application to the **outbound Item Ledger Entry**: for an untracked item on a sales return line, this is `Sales Line."Appl.-from Item Entry"`. A reference to the posted invoice, a customer ledger application, or a copied unit cost does not establish that inventory link.

## Best Practice

- **Extend the standard return flow.** Start from **Get Posted Document Lines to Reverse** on the sales return order. For a posted shipment, `Copy Document Mgt.` resolves the item ledger entries behind the selected shipment line and can split the copy by entry and carry item tracking. If you need to carry your own metadata, use `OnAfterCopySalesLineFromSalesShptLineBuffer` on that codeunit. It runs after a destination line has been copied and, when applicable, after standard item tracking has been copied. Treat it as a per-destination-line hook, not once per shipment line, and preserve the standard application and tracking.
- **Create a return line from an integration.** For an untracked item returned against one known outbound entry, validate the item, variant and quantity on the return line first, then validate `Appl.-from Item Entry` with the original entry number. Field validation checks the entry and the return quantity and derives `Unit Cost (LCY)`. When the source spans entries or uses lot or serial tracking, reuse the standard return-copy and tracking flow rather than choosing a single entry by item number.

Enable **Exact Cost Reversing Mandatory** in **Sales & Receivables Setup** when policy requires the link; keep the standard posting check enabled.

See [`link-sales-returns-to-the-original-item-entry.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/link-sales-returns-to-the-original-item-entry.good.al).

## Anti Pattern

Copy only `Unit Cost (LCY)` from the original sale and expect posting to reverse its inventory cost. The line still has no fixed application: posting can reject it when exact cost reversal is mandatory, or use normal costing when it is not.

See [`link-sales-returns-to-the-original-item-entry.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/link-sales-returns-to-the-original-item-entry.bad.al).

## Verification scenario

With FIFO and no item tracking, receive two units of the same item at different costs and ship and invoice them on two separate orders. Return one unit from the second sale. Verify that the new inbound item ledger entry is applied to the second sale's outbound entry, not the first, and compare their costs after cost adjustment. With exact cost reversal mandatory, verify that the same return without the application link is rejected rather than accepted because the line shows a copied cost.

## References

- [Microsoft Learn: Process sales return orders](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-process-sales-returns-cancellations).
- [Base Application: Copy Document Mgt., `CopySalesShptLinesToDoc`](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Utilities/CopyDocumentMgt.Codeunit.al#L2960).
- [Base Application: `Appl.-from Item Entry` field validation on Sales Line](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Layers/W1/BaseApp/Sales/Document/SalesLine.Table.al#L3951).

## Examples

- [Good: link-sales-returns-to-the-original-item-entry.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/link-sales-returns-to-the-original-item-entry.good.al)
- [Bad: link-sales-returns-to-the-original-item-entry.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/sales-purchase/link-sales-returns-to-the-original-item-entry.bad.al)

## Names

- [codeunit 6620 "Copy Document Mgt."](../../../../objects/codeunit/6620.md) (possibly related: a code span names it)

## Changed by

- [#296 Add AL review guidance for sales, purchasing, and pricing](../../../../changes/bcquality/296.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
