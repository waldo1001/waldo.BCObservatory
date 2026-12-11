---
id: guideline/microsoft/knowledge/shopify/extend-the-shopify-connector-through-integration-events-and-public-objects
type: guideline
title: Extend the Shopify Connector through integration events and public objects
summary: "A design that extends Shopify needs a dependency on the Shopify Connector app: id ec255f57-31d0-4ca2-b751-f2fa7c745abb, publisher Microsoft. Most of the connector's code cannot be called from another app."
tier: official
language: en
tags:
  - shopify-connector
  - internalevent
  - access-internal
  - shpfy-order-events
  - shpfy-product-events
  - shpfy-customer-events
  - onbeforemapcustomer
  - onafterimportshopifyorderheader
  - allow-background-syncs
  - app-json-dependency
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
  input_hash: a4abe3cb8dc48babc8f58fb0f1c0005a2259f019
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/extend-the-shopify-connector-through-integration-events-and-public-objects.md
    title: "microsoft/BCQuality: Extend the Shopify Connector through integration events and public objects"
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
    - to: object/codeunit/30166
      title: codeunit 30166 "Shpfy Process Order"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30167
      title: codeunit 30167 "Shpfy Process Orders"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30161
      title: codeunit 30161 "Shpfy Import Order"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30163
      title: codeunit 30163 "Shpfy Order Mapping"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30178
      title: codeunit 30178 "Shpfy Product Export"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30162
      title: codeunit 30162 "Shpfy Order Events"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30177
      title: codeunit 30177 "Shpfy Product Events"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30115
      title: codeunit 30115 "Shpfy Customer Events"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/report/30104
      title: report 30104 "Shpfy Sync Orders from Shopify"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/shopify/extend-the-shopify-connector-through-integration-events-and-public-objects.md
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
  - OnBeforeMapCustomer
  - OnBeforeMapCompany
  - OnAfterSetProductTitle
  - OnBeforeFindCustomerTemplate
  - OnAfterFindCustomerTemplate
  - OnAfterFindMapping
  - OnAfterImportShopifyOrderHeader
  - OnAfterMapCustomer
  - AddItemToShopify
---

# Extend the Shopify Connector through integration events and public objects

> A design that extends Shopify needs a dependency on the Shopify Connector app: id ec255f57-31d0-4ca2-b751-f2fa7c745abb, publisher Microsoft. Most of the connector's code cannot be called from another app.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/extend-the-shopify-connector-through-integration-events-and-public-objects.md) · microsoft layer · shopify · BC all · tier official · derived

## Description

A design that extends Shopify needs a dependency on the `Shopify Connector` app: id `ec255f57-31d0-4ca2-b751-f2fa7c745abb`, publisher `Microsoft`. Most of the connector's code cannot be called from another app. `Shpfy Process Order`, `Shpfy Process Orders`, `Shpfy Import Order`, `Shpfy Order Mapping` and `Shpfy Product Export` all have `Access = Internal`. A per-tenant extension also cannot change the GraphQL calls the connector sends.

The extension points are the event codeunits `Shpfy Order Events`, `Shpfy Product Events` and `Shpfy Customer Events`. Most of their publishers are `[IntegrationEvent]`. The procedures are declared `internal`, but that does not block subscribers. Some publishers are `[InternalEvent]`, and those can only be subscribed to from inside the connector. They include `OnBeforeMapCustomer`, `OnBeforeMapCompany` and the `OnBeforeConvertTo...` status events on `Shpfy Order Events`. They also include `OnAfterSetProductTitle` on `Shpfy Product Events`, and `OnBeforeFindCustomerTemplate`, `OnAfterFindCustomerTemplate` and `OnAfterFindMapping` on `Shpfy Customer Events`. A subscriber to one of these does not compile. The connector's own extensibility notes describe some of them as override points, but that does not make them reachable.

Shopify syncs often run in the background. When the shop has `Allow Background Syncs` turned on, the connector queues the sync report, for example `Shpfy Sync Orders from Shopify`, as a job queue entry. Order import and sales-document creation run each order through `Codeunit.Run`. An error marks that order with `Has Error` and the next order continues.

## Best Practice

Before you design, check that each event exists and is an `[IntegrationEvent]`. To choose the customer for an order, fill `Sell-to Customer No.` and `Bill-to Customer No.` on the Shopify order header in `OnAfterImportShopifyOrderHeader`. Built-in customer mapping runs only while `Bill-to Customer No.` is blank. To adjust the result of the built-in mapping, use `OnAfterMapCustomer` instead. To add an item to Shopify from code, call the public facade codeunit `Shpfy Product` (`AddItemToShopify`), not the internal export codeunits. Subscribers must not need UI and must not `Commit`; see [job queue handlers must not require UI](../performance/job-queue-handlers-must-not-require-ui.md). If an event you need is missing, ask for it in the BCApps repository. Do not copy connector code.

See sample: [`extend-the-shopify-connector-through-integration-events-and-public-objects.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/extend-the-shopify-connector-through-integration-events-and-public-objects.good.al).

## Anti Pattern

A plan that subscribes to `OnBeforeMapCustomer` with `Handled := true`, or calls `Shpfy Process Order` to rebuild a sales document. Neither compiles in a separate app. Asking the user with `Confirm` inside an order event fails when the sync runs as a job queue entry. The difference between an `internal` procedure and an `[InternalEvent]` is explained in [treat local and internal events as subscriber contracts](../events/treat-local-and-internal-events-as-subscriber-contracts.md).

See sample: [`extend-the-shopify-connector-through-integration-events-and-public-objects.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/extend-the-shopify-connector-through-integration-events-and-public-objects.bad.al).

## References

- [Shopify Connector app.json](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/app.json).
- [Shpfy Order Events, integration and internal events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Order%20handling/Codeunits/ShpfyOrderEvents.Codeunit.al).
- [Shpfy Order Mapping, customer mapping only when Bill-to is blank](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Order%20handling/Codeunits/ShpfyOrderMapping.Codeunit.al).
- [Shpfy Customer Events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Customers/Codeunits/ShpfyCustomerEvents.Codeunit.al).
- [Shpfy Product, public facade](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Products/Codeunits/ShpfyProduct.Codeunit.al).
- [Shpfy Background Syncs, job queue entries per shop](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Base/Codeunits/ShpfyBackgroundSyncs.Codeunit.al).
- [Extend the Shopify Connector](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-extending-shopify).

## Examples

- [Good: extend-the-shopify-connector-through-integration-events-and-public-objects.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/extend-the-shopify-connector-through-integration-events-and-public-objects.good.al)
- [Bad: extend-the-shopify-connector-through-integration-events-and-public-objects.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/extend-the-shopify-connector-through-integration-events-and-public-objects.bad.al)

## Names

- [codeunit 30166 "Shpfy Process Order"](../../../../objects/codeunit/30166.md) (possibly related: a code span names it)
- [codeunit 30167 "Shpfy Process Orders"](../../../../objects/codeunit/30167.md) (possibly related: a code span names it)
- [codeunit 30161 "Shpfy Import Order"](../../../../objects/codeunit/30161.md) (possibly related: a code span names it)
- [codeunit 30163 "Shpfy Order Mapping"](../../../../objects/codeunit/30163.md) (possibly related: a code span names it)
- [codeunit 30178 "Shpfy Product Export"](../../../../objects/codeunit/30178.md) (possibly related: a code span names it)
- [codeunit 30162 "Shpfy Order Events"](../../../../objects/codeunit/30162.md) (possibly related: a code span names it)
- [codeunit 30177 "Shpfy Product Events"](../../../../objects/codeunit/30177.md) (possibly related: a code span names it)
- [codeunit 30115 "Shpfy Customer Events"](../../../../objects/codeunit/30115.md) (possibly related: a code span names it)
- [report 30104 "Shpfy Sync Orders from Shopify"](../../../../objects/report/30104.md) (possibly related: a code span names it)

## Changed by

- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
