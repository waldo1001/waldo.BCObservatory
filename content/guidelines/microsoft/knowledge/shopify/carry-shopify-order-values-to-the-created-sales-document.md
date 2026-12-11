---
id: guideline/microsoft/knowledge/shopify/carry-shopify-order-values-to-the-created-sales-document
type: guideline
title: Carry Shopify order values to the created sales document
summary: The Shopify Connector (app Shopify Connector, publisher Microsoft, id ec255f57-31d0-4ca2-b751-f2fa7c745abb) works in two steps. First, Shpfy Import Order reads the order from Shopify. It stores the order in Shpfy Order Header and Shpfy Order Line.
tier: official
language: en
tags:
  - shopify-connector
  - shpfy-order-header
  - shpfy-order-attribute
  - shpfy-order-line-attribute
  - onaftercreatesalesheader
  - onaftercreateitemsalesline
  - shpfy-order-events
  - sales-header
  - sales-line
  - custom-attributes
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
  input_hash: cfe47f51ef1e7e0d47e6a63e7c0fbbac726838dc
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/carry-shopify-order-values-to-the-created-sales-document.md
    title: "microsoft/BCQuality: Carry Shopify order values to the created sales document"
    date: "2026-12-08"
    commit: f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7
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
    - change/bcquality/294
  related:
    - to: object/codeunit/30161
      title: codeunit 30161 "Shpfy Import Order"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/30118
      title: table 30118 "Shpfy Order Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/30119
      title: table 30119 "Shpfy Order Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/30116
      title: table 30116 "Shpfy Order Attribute"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/30149
      title: table 30149 "Shpfy Order Line Attribute"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30166
      title: codeunit 30166 "Shpfy Process Order"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30162
      title: codeunit 30162 "Shpfy Order Events"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/shopify/carry-shopify-order-values-to-the-created-sales-document.md
layer: microsoft
kind: rule
domain: shopify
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
  - SystemId
  - TransferFields
  - OnBeforeCreateSalesHeader
  - OnAfterCreateSalesHeader
  - OnAfterCreateItemSalesLine
  - OnAfterCreateShippingCostSalesLine
  - OnAfterInsertEvent
  - OnAfterImportShopifyOrderHeader
---

# Carry Shopify order values to the created sales document

> The Shopify Connector (app Shopify Connector, publisher Microsoft, id ec255f57-31d0-4ca2-b751-f2fa7c745abb) works in two steps. First, Shpfy Import Order reads the order from Shopify. It stores the order in Shpfy Order Header and Shpfy Order Line.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/carry-shopify-order-values-to-the-created-sales-document.md) · microsoft layer · shopify · BC all · tier official · derived

## Description

The Shopify Connector (app `Shopify Connector`, publisher `Microsoft`, id `ec255f57-31d0-4ca2-b751-f2fa7c745abb`) works in two steps. First, `Shpfy Import Order` reads the order from Shopify. It stores the order in `Shpfy Order Header` and `Shpfy Order Line`. It stores the order's custom attributes (note attributes) in `Shpfy Order Attribute`, keyed by `Order Id` and `Key`, with the text in `Attribute Value`. Line custom attributes go to `Shpfy Order Line Attribute`, keyed by `Order Id`, `Order Line Id` (the order line's `SystemId`) and `Key`. Then `Shpfy Process Order` builds the `Sales Header` and `Sales Line` records field by field. It does not use `TransferFields`, so a custom field on the Shopify tables never reaches the sales document without your code.

`Shpfy Order Events` (codeunit 30162) raises `OnAfterCreateSalesHeader(OrderHeader, var SalesHeader)` once the header is inserted and filled. This event fires even when a subscriber to `OnBeforeCreateSalesHeader` handled the creation. For each item, tip or gift-card line it raises `OnAfterCreateItemSalesLine(ShopifyOrderHeader, ShopifyOrderLine, SalesHeader, var SalesLine)`. At that point the sales line is already inserted. Your extension cannot add fields to the GraphQL order query, so read values the connector has already stored. Do not try to fetch the order again.

## Best Practice

Add the field to `Sales Header` (or `Sales Line`). Subscribe to `OnAfterCreateSalesHeader` and read the value from the Shopify order header or from `Shpfy Order Attribute` by the order id and key. Assign it to the sales header and call `Modify`, because the record already exists. For line values, subscribe to `OnAfterCreateItemSalesLine`. Read `Shpfy Order Line Attribute` with `ShopifyOrderLine.SystemId` and call `Modify` on the sales line. Shipping-cost lines have their own event, `OnAfterCreateShippingCostSalesLine`.

Values that come from the Shopify tables themselves can also be shown with a FlowField that looks up `Shpfy Order Header` through `Sales Header."Shpfy Order Id"`. That needs no subscriber, but the value is not stored and is not copied when the document is posted. A stored field reaches the posted documents through the standard `TransferFields`. See mirror sales fields on every TransferFields target.

The connector runs `Shpfy Process Order` with `Codeunit.Run`. If your subscriber raises an error, the order gets `Has Error` and the error text, and the sales document already created is deleted. So an error in a subscriber blocks the order but leaves no half-filled document. Do not `Commit` in the subscriber. Processing often runs in a job queue session, so do not use `Confirm` or pages; see [Shopify connector extension points](extend-the-shopify-connector-through-integration-events-and-public-objects.md).

See sample: [`carry-shopify-order-values-to-the-created-sales-document.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/carry-shopify-order-values-to-the-created-sales-document.good.al).

## Anti Pattern

Subscribe to `Sales Header` `OnAfterInsertEvent` and look up the Shopify order through `"Shpfy Order Id"`. The connector inserts the header before it sets `Shpfy Order Id`, so the lookup finds nothing and the field stays blank. Writing the value from `OnAfterImportShopifyOrderHeader` is also wrong: no sales document exists yet at import time.

See sample: [`carry-shopify-order-values-to-the-created-sales-document.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/carry-shopify-order-values-to-the-created-sales-document.bad.al).

## References

- [Shpfy Order Events, the order and sales-document events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Order%20handling/Codeunits/ShpfyOrderEvents.Codeunit.al).
- [Shpfy Process Order, sales header and lines built field by field](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Order%20handling/Codeunits/ShpfyProcessOrder.Codeunit.al).
- [Shpfy Import Order, custom attributes stored per order and line](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Order%20handling/Codeunits/ShpfyImportOrder.Codeunit.al).
- [Shpfy Order Attribute table](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Order%20handling/Tables/ShpfyOrderAttribute.Table.al).
- [Extend the Shopify Connector](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-extending-shopify).

## Examples

- [Good: carry-shopify-order-values-to-the-created-sales-document.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/carry-shopify-order-values-to-the-created-sales-document.good.al)
- [Bad: carry-shopify-order-values-to-the-created-sales-document.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/carry-shopify-order-values-to-the-created-sales-document.bad.al)

## Names

- [ErrorInfo.SystemId(\[Guid\]) Method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/errorinfo/errorinfo-systemid-method) (names SystemId)
- [codeunit 30161 "Shpfy Import Order"](../../../../objects/codeunit/30161.md) (possibly related: a code span names it)
- [table 30118 "Shpfy Order Header"](../../../../objects/table/30118.md) (possibly related: a code span names it)
- [table 30119 "Shpfy Order Line"](../../../../objects/table/30119.md) (possibly related: a code span names it)
- [table 30116 "Shpfy Order Attribute"](../../../../objects/table/30116.md) (possibly related: a code span names it)
- [table 30149 "Shpfy Order Line Attribute"](../../../../objects/table/30149.md) (possibly related: a code span names it)
- [codeunit 30166 "Shpfy Process Order"](../../../../objects/codeunit/30166.md) (possibly related: a code span names it)
- [codeunit 30162 "Shpfy Order Events"](../../../../objects/codeunit/30162.md) (possibly related: a code span names it)

## Changed by

- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
