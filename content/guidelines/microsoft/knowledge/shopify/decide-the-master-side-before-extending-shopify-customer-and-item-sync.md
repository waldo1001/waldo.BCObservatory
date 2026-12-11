---
id: guideline/microsoft/knowledge/shopify/decide-the-master-side-before-extending-shopify-customer-and-item-sync
type: guideline
title: Decide the master side before extending Shopify customer and item sync
summary: "The Shpfy Shop card decides, per entity, which side owns the data. The two flags of each pair exclude each other: validating one clears the other."
tier: official
language: en
tags:
  - shopify-connector
  - sync-direction
  - shopify-can-update-customer
  - can-update-shopify-products
  - onaftercreatecustomer
  - onafterupdatecustomer
  - ondoupdateitembeforemodify
  - onaftercreateitem
  - onbeforefindmapping
  - shpfy-customer-events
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
  input_hash: 2c4e63be89732baa4e628e7c4f4eb597b9cc010f
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/decide-the-master-side-before-extending-shopify-customer-and-item-sync.md
    title: "microsoft/BCQuality: Decide the master side before extending Shopify customer and item sync"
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
    - to: object/table/30102
      title: table 30102 "Shpfy Shop"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30117
      title: codeunit 30117 "Shpfy Customer Import"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30124
      title: codeunit 30124 "Shpfy Update Customer"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30180
      title: codeunit 30180 "Shpfy Product Import"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30188
      title: codeunit 30188 "Shpfy Update Item"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30115
      title: codeunit 30115 "Shpfy Customer Events"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30177
      title: codeunit 30177 "Shpfy Product Events"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/30105
      title: table 30105 "Shpfy Customer"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/30106
      title: table 30106 "Shpfy Customer Address"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/shopify/decide-the-master-side-before-extending-shopify-customer-and-item-sync.md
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
  - AllCustomers
  - WithOrderImport
  - OnBeforeCreateCustomer
  - OnBeforeUpdateCustomer
  - OnAfterFindMapping
  - OnBeforeFindItemTemplate
  - OnAfterFindItemTemplate
  - OnAfterUpdateItem
  - OnBeforeUpdateItem
  - OnAfterCreateCustomer
  - OnAfterUpdateCustomer
  - OnDoUpdateItemBeforeModify
  - IsModifiedByEvent
  - OnAfterCreateItem
  - OnBeforeSendCreateShopifyCustomer
  - OnBeforeSendUpdateShopifyCustomer
  - OnBeforeFindMapping
  - OnAfterInsertEvent
---

# Decide the master side before extending Shopify customer and item sync

> The Shpfy Shop card decides, per entity, which side owns the data. The two flags of each pair exclude each other: validating one clears the other.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/decide-the-master-side-before-extending-shopify-customer-and-item-sync.md) · microsoft layer · shopify · BC all · tier official · derived

## Description

The `Shpfy Shop` card decides, per entity, which side owns the data. The two flags of each pair exclude each other: validating one clears the other.

- Customers: `Shopify Can Update Customer` lets an import from Shopify update BC customers. `Can Update Shopify Customer` lets BC update Shopify customers. `Customer Import From Shopify` (`AllCustomers` or `WithOrderImport`) chooses which Shopify customers are imported. An unknown customer becomes a BC customer only when `Auto Create Unknown Customers` is on, or when the user creates it explicitly.
- Items: `Sync Item` (`To Shopify` or `From Shopify`) makes `Shpfy Sync Products` export or import. `Shopify Can Update Items` and `Can Update Shopify Products` are the exclusive update pair. Unknown products become items only with `Auto Create Unknown Items`.

So the BC-side update events run only when Shopify is the master. `Shpfy Customer Import` runs `Shpfy Update Customer` only when `Shopify Can Update Customer` is on. `Shpfy Product Import` runs `Shpfy Update Item` only when `Shopify Can Update Items` is on. In a shop where BC is the master, a subscriber to these events never runs.

The integration events on `Shpfy Customer Events` (codeunit 30115) and `Shpfy Product Events` behave like this:

- `OnAfterCreateCustomer(Shop, var ShopifyCustomerAddress, var Customer)`: in the normal path the customer has been saved and the Shopify links have already been stored. The event also runs when a subscriber to `OnBeforeCreateCustomer` handles creation; in that case the handler is responsible for the links.
- `OnAfterUpdateCustomer(Shop, var ShopifyCustomer, var Customer)`: raised after `Customer.Modify`, also when `OnBeforeUpdateCustomer` was handled. The standard update overwrites name, contact, address, country, county, post code, city, phone, e-mail and tax area fields. It never touches extension fields.
- `OnBeforeFindMapping(Direction, var ShopifyCustomer, var Customer, var Handled)`: for the Shopify-to-BC direction, a handled call returns whether `ShopifyCustomer."Customer SystemId"` is filled. The connector does not save that link for you. `OnAfterFindMapping` and the customer template events are `[InternalEvent]`.
- `OnAfterCreateItem(Shop, var ShopifyProduct, ShopifyVariant, var Item)`: the item was inserted from the item template and modified. `OnBeforeFindItemTemplate` and `OnAfterFindItemTemplate` are integration events, unlike the customer template events.
- `OnDoUpdateItemBeforeModify(var ShopifyShop, var ShopifyProduct, var Item, var IsModifiedByEvent)`: raised inside the item update, before the connector decides whether to modify. `OnAfterUpdateItem` is raised only when the update really modified the item, and not when `OnBeforeUpdateItem` was handled.
- `OnBeforeFindProductMapping(Direction, var ShopifyProduct, var ShopifyVariant, var Item, var ItemVariant, var Handled)`: when handled with an item set, the connector stores the link itself.

## Best Practice

Write the master side into the design for customers and for items, and name the shop settings it requires. Then hook only the events of that direction.

- Shopify is the master: set your fields in `OnAfterCreateCustomer` and `OnAfterUpdateCustomer`, and call `Customer.Modify`, because the record is already saved. For items, set fields in `OnDoUpdateItemBeforeModify` and set `IsModifiedByEvent` to true. The connector then modifies the item even when no standard field changed. In `OnAfterCreateItem`, assign and call `Item.Modify`.
- BC is the master: adjust the standard `Shpfy Customer` and `Shpfy Customer Address` values in `OnBeforeSendCreateShopifyCustomer` and `OnBeforeSendUpdateShopifyCustomer`, just before the connector sends them. For products, see [send custom item data as metafields](send-custom-item-data-to-shopify-as-metafields.md).
- Custom matching of Shopify customers: use `OnBeforeFindMapping`, set `"Customer SystemId"` and save the Shopify customer yourself.

Both directions can run in a job queue session, so subscribers must not need UI; see [Shopify connector extension points](extend-the-shopify-connector-through-integration-events-and-public-objects.md).

See sample: [`decide-the-master-side-before-extending-shopify-customer-and-item-sync.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/decide-the-master-side-before-extending-shopify-customer-and-item-sync.good.al).

## Anti Pattern

Fill an item field in `OnAfterUpdateItem` without `Modify`, and expect it on every sync. The event fires only when a standard field changed, and the item is already saved. Detecting Shopify-created customers in `Customer` `OnAfterInsertEvent` fails as well: the template insert happens before any Shopify link exists. A design that wants "BC owns the credit data, Shopify owns the address" cannot be set up with the flags, because they exclude each other. It needs its own rule in the update events.

See sample: [`decide-the-master-side-before-extending-shopify-customer-and-item-sync.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/decide-the-master-side-before-extending-shopify-customer-and-item-sync.bad.al).

## References

- [Shpfy Shop, sync direction fields](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Base/Tables/ShpfyShop.Table.al).
- [Shpfy Customer Events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Customers/Codeunits/ShpfyCustomerEvents.Codeunit.al) and [Shpfy Product Events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Products/Codeunits/ShpfyProductEvents.Codeunit.al).
- [Shpfy Customer Import, update only when Shopify can update customers](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Customers/Codeunits/ShpfyCustomerImport.Codeunit.al).
- [Shpfy Create Customer](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Customers/Codeunits/ShpfyCreateCustomer.Codeunit.al) and [Shpfy Customer Mapping](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Customers/Codeunits/ShpfyCustomerMapping.Codeunit.al).
- [Shpfy Update Item, OnDoUpdateItemBeforeModify](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Products/Codeunits/ShpfyUpdateItem.Codeunit.al) and [Shpfy Product Import](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Products/Codeunits/ShpfyProductImport.Codeunit.al).
- [Extend the Shopify Connector](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-extending-shopify).

## Examples

- [Good: decide-the-master-side-before-extending-shopify-customer-and-item-sync.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/decide-the-master-side-before-extending-shopify-customer-and-item-sync.good.al)
- [Bad: decide-the-master-side-before-extending-shopify-customer-and-item-sync.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/decide-the-master-side-before-extending-shopify-customer-and-item-sync.bad.al)

## Names

- [table 30102 "Shpfy Shop"](../../../../objects/table/30102.md) (possibly related: a code span names it)
- [codeunit 30117 "Shpfy Customer Import"](../../../../objects/codeunit/30117.md) (possibly related: a code span names it)
- [codeunit 30124 "Shpfy Update Customer"](../../../../objects/codeunit/30124.md) (possibly related: a code span names it)
- [codeunit 30180 "Shpfy Product Import"](../../../../objects/codeunit/30180.md) (possibly related: a code span names it)
- [codeunit 30188 "Shpfy Update Item"](../../../../objects/codeunit/30188.md) (possibly related: a code span names it)
- [codeunit 30115 "Shpfy Customer Events"](../../../../objects/codeunit/30115.md) (possibly related: a code span names it)
- [codeunit 30177 "Shpfy Product Events"](../../../../objects/codeunit/30177.md) (possibly related: a code span names it)
- [table 30105 "Shpfy Customer"](../../../../objects/table/30105.md) (possibly related: a code span names it)
- [table 30106 "Shpfy Customer Address"](../../../../objects/table/30106.md) (possibly related: a code span names it)

## Changed by

- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
