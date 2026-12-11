---
id: guideline/microsoft/knowledge/shopify/send-custom-item-data-to-shopify-as-metafields
type: guideline
title: Send custom item data to Shopify as metafields, not as product fields
summary: This example targets BC28 and later. Verify that the target Shopify Connector symbols expose OnBeforeUpdateProductMetafields before using the subscriber; it is absent in BC27.0.
tier: official
language: en
tags:
  - shopify-connector
  - shpfy-product
  - shpfy-metafield
  - onafterfillinshopifyproductfields
  - onbeforeupdateproductmetafields
  - product-export
  - metafields
  - shpfy-product-events
  - graphql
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
  input_hash: bf75b33fd5f70c8b9fe8dd2eab904514f5e954fe
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/send-custom-item-data-to-shopify-as-metafields.md
    title: "microsoft/BCQuality: Send custom item data to Shopify as metafields, not as product fields"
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
    - to: object/codeunit/30178
      title: codeunit 30178 "Shpfy Product Export"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/30129
      title: table 30129 "Shpfy Variant"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/30101
      title: table 30101 "Shpfy Metafield"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30177
      title: codeunit 30177 "Shpfy Product Events"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/30103
      title: codeunit 30103 "Shpfy Communication Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/knowledge/shopify/send-custom-item-data-to-shopify-as-metafields.md
layer: microsoft
kind: rule
domain: shopify
bc_version:
  - 28..
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - OnBeforeUpdateProductMetafields
  - FillInProductFields
  - productUpdate
  - OnAfterFillInShopifyProductFields
  - OnBeforeCreateProductBodyHtml
  - OnAfterCreateProductBodyHtml
  - OnAfterCreateItem
  - OnAfterUpdateItem
---

# Send custom item data to Shopify as metafields, not as product fields

> This example targets BC28 and later. Verify that the target Shopify Connector symbols expose OnBeforeUpdateProductMetafields before using the subscriber; it is absent in BC27.0.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/send-custom-item-data-to-shopify-as-metafields.md) · microsoft layer · shopify · BC 28.. · tier official · derived

## Description

This example targets BC28 and later. Verify that the target Shopify Connector symbols expose `OnBeforeUpdateProductMetafields` before using the subscriber; it is absent in BC27.0.

The Shopify Connector exports items through `Shpfy Product Export`. `FillInProductFields` sets the title, vendor, product type, description HTML and status on the `Shpfy Product` record. Then it raises `OnAfterFillInShopifyProductFields(Item, var ShopifyProduct)`. `Shpfy Product API.UpdateProduct` builds the GraphQL `productUpdate` mutation from a fixed list of fields: title, descriptionHtml, productType, status, tags and vendor. A field that an extension adds to `Shpfy Product` or `Shpfy Variant` is never serialized. Setting it in the event changes only the BC copy, and nothing reaches Shopify.

The connector's own route for extra data is product and variant metafields. During the product update it raises `OnBeforeUpdateProductMetafields(ProductId)`. It then calls the public `Shpfy Metafields.SyncMetafieldsToShopify`, which sends the `Shpfy Metafield` rows for that product. A row is sent when it is new to Shopify, or when its `Last Updated by BC` is later than Shopify's timestamp. Rows with an empty `Value` are skipped. This step runs only when the shop has both `Can Update Shopify Products` and `Product Metafields To Shopify` turned on.

## Best Practice

To publish a custom item value, subscribe to `OnBeforeUpdateProductMetafields`. Find the item through `Shpfy Product."Item SystemId"`. Insert or update one `Shpfy Metafield` row with `Parent Table No.` set to `Database::"Shpfy Product"` and `Owner Id` set to the product id. Give it a fixed `Namespace` and `Name` and a valid `Type`, and set `Value` with `Validate` so the type check runs. Modify the row only when the value changed, so that unchanged rows are not sent again. Use `OnAfterFillInShopifyProductFields` only to change fields the connector already maps, such as `Vendor` or `Title`. Use `OnBeforeCreateProductBodyHtml` and `OnAfterCreateProductBodyHtml` to add text to the description. The design must state that the two shop settings above are required.

In the other direction, data that comes back from Shopify is available in `OnAfterCreateItem` and `OnAfterUpdateItem` on `Shpfy Product Events`. There you can read the stored `Shpfy Metafield` rows for the product.

See sample: [`send-custom-item-data-to-shopify-as-metafields.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/send-custom-item-data-to-shopify-as-metafields.good.al).

## Anti Pattern

Add a field such as `Warranty Months` to `Shpfy Product`, fill it in `OnAfterFillInShopifyProductFields`, and expect it on the Shopify product. The connector compares records to detect changes, but the mutation only names its own fields. Shopify never sees the value, and no error tells you so. Writing your own GraphQL call from the extension is not possible either, because `Shpfy Communication Mgt.` and the API codeunits are internal; see [Shopify connector extension points](extend-the-shopify-connector-through-integration-events-and-public-objects.md).

See sample: [`send-custom-item-data-to-shopify-as-metafields.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/send-custom-item-data-to-shopify-as-metafields.bad.al).

## References

- [Shpfy Product Export, FillInProductFields and UpdateMetafields](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Products/Codeunits/ShpfyProductExport.Codeunit.al).
- [Shpfy Product API, UpdateProduct mutation fields](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Products/Codeunits/ShpfyProductAPI.Codeunit.al).
- [Shpfy Metafields, public sync procedures](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Metafields/Codeunits/ShpfyMetafields.Codeunit.al).
- [Shpfy Metafield table](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Metafields/Tables/ShpfyMetafield.Table.al).
- [Shpfy Product Events](https://github.com/microsoft/BCApps/blob/e98908c676e733b5519c84e3cb2eca62ae7aeb03/src/Apps/W1/Shopify/App/src/Products/Codeunits/ShpfyProductEvents.Codeunit.al).
- [Extend the Shopify Connector](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-extending-shopify).

## Examples

- [Good: send-custom-item-data-to-shopify-as-metafields.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/send-custom-item-data-to-shopify-as-metafields.good.al)
- [Bad: send-custom-item-data-to-shopify-as-metafields.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/shopify/send-custom-item-data-to-shopify-as-metafields.bad.al)

## Names

- [codeunit 30178 "Shpfy Product Export"](../../../../objects/codeunit/30178.md) (possibly related: a code span names it)
- [table 30129 "Shpfy Variant"](../../../../objects/table/30129.md) (possibly related: a code span names it)
- [table 30101 "Shpfy Metafield"](../../../../objects/table/30101.md) (possibly related: a code span names it)
- [codeunit 30177 "Shpfy Product Events"](../../../../objects/codeunit/30177.md) (possibly related: a code span names it)
- [codeunit 30103 "Shpfy Communication Mgt."](../../../../objects/codeunit/30103.md) (possibly related: a code span names it)

## Changed by

- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
