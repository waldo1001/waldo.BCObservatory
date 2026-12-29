---
id: topic/dev-itpro/integration/integrating-with-shopify
type: topic
title: Integrating with Shopify
summary: "Shopify integration with Business Central through the Shopify Connector: setup and authentication, day-to-day use for products, inventory, customers, orders and B2B, technical details such as API versioning and extensibility, and troubleshooting of sync problems."
tier: official
language: en
system: integration
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-29T01:10:26.683Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 2c020e6324303c3b351f5dd5f50652c2b2da321c65014fa6d9f9a341dfb36d13
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/shopify/shopify-faq
    title: FAQ for technical details
    date: "2026-09-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/shopify/get-started
    title: Get started with the Shopify Connector
    date: "2026-09-22"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/shopify/walkthrough-setting-up-and-using-shopify
    title: Set up and use the Shopify Connector
    date: "2025-07-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/shopify/troubleshoot
    title: Troubleshooting the Shopify and Business Central synchronization
    date: "2026-12-18"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/shopify/shopify-faq
    - https://learn.microsoft.com/dynamics365/business-central/shopify/get-started
    - https://learn.microsoft.com/dynamics365/business-central/shopify/walkthrough-setting-up-and-using-shopify
    - https://learn.microsoft.com/dynamics365/business-central/shopify/troubleshoot
  objects:
    - object/page/30100
    - object/page/30101
    - object/page/30102
    - object/page/30103
    - object/page/30104
    - object/page/30106
    - object/page/30107
    - object/page/30113
    - object/page/30115
    - object/page/30118
    - object/page/30119
    - object/page/30120
    - object/page/30126
    - object/page/30135
    - object/page/30156
    - object/page/30157
  features: []
  topics:
    - topic/dev-itpro/integration
  localizations: []
  videos:
    - video/5Qfc7r618OM
    - video/6vHJQggN4F4
    - video/AR2FiD64wbw
    - video/ayXdXFyFEjY
    - video/B-pxLlb-UN0
    - video/cuez5kIanKo
    - video/e5Dr3jzCLM8
    - video/gy_6QnFpiEw
    - video/h5PQI4I4b7c
    - video/inuqqx12yJ8
    - video/lClKXB8xXIE
    - video/NMO822Jf_4E
    - video/p-pwG6f5srY
    - video/StIVhsnOHWY
    - video/VjYMhjjc3uw
    - video/YSDfDjrMUb0
  posts:
    - post/gerardorenteria-blog/11616
  guidelines: []
  changes:
    - change/bcapps/10034
    - change/bcapps/10092
    - change/bcapps/10256
    - change/bcapps/10307
    - change/bcapps/10407
    - change/bcapps/10408
    - change/bcapps/10417
    - change/bcapps/10462
    - change/bcapps/10466
    - change/bcapps/10467
    - change/bcapps/10619
    - change/bcapps/10741
    - change/bcapps/10775
    - change/bcapps/11096
    - change/bcapps/11373
    - change/bcapps/11407
    - change/bcapps/11560
    - change/bcapps/11603
    - change/bcapps/11604
    - change/bcapps/11611
    - change/bcapps/11658
    - change/bcapps/11660
    - change/bcapps/11722
    - change/bcapps/11815
    - change/bcapps/11854
    - change/bcapps/11866
    - change/bcapps/11899
    - change/bcapps/12139
    - change/bcapps/12214
    - change/bcapps/12215
    - change/bcapps/12260
    - change/bcapps/12691
    - change/bcapps/13678
    - change/bcapps/13737
    - change/bcapps/13794
    - change/bcapps/13883
    - change/bcapps/13899
    - change/bcapps/14060
    - change/bcapps/14123
    - change/bcapps/14282
    - change/bcapps/14390
    - change/bcapps/14699
    - change/bcapps/14789
    - change/bcapps/15240
    - change/bcapps/15733
    - change/bcapps/8554
    - change/bcapps/8577
    - change/bcapps/8587
    - change/bcapps/8679
    - change/bcapps/8713
    - change/bcapps/8871
    - change/bcapps/9109
    - change/bcapps/9112
    - change/bcapps/9126
    - change/bcapps/9138
    - change/bcapps/9146
    - change/bcapps/9188
    - change/bcapps/9211
    - change/bcapps/9221
    - change/bcapps/9253
    - change/bcapps/9327
    - change/bcapps/9404
    - change/bcapps/9525
    - change/bcapps/9537
    - change/bcapps/9697
    - change/bcapps/9702
    - change/bcapps/9711
    - change/bcapps/9737
    - change/bcapps/9751
    - change/bcapps/9772
    - change/bcapps/9860
    - change/bcapps/9952
learn_toc_path:
  - Integration
  - Integrating with Shopify
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/integration
children: []
coverage:
  learn: 4
  code: 16
  video: 16
  blog: 1
  guideline: 0
bc_forms:
  - 30100
  - 30101
  - 30102
  - 30103
  - 30104
  - 30106
  - 30107
  - 30113
  - 30115
  - 30118
  - 30119
  - 30120
  - 30126
  - 30135
  - 30156
  - 30157
member_hash: 32c6ff0c0bbb23b78f5724724a4ddd5f8f0a1fb37c166784fdcea3a3a85d51af
narrative: generated
---

# Integrating with Shopify

> Shopify integration with Business Central through the Shopify Connector: setup and authentication, day-to-day use for products, inventory, customers, orders and B2B, technical details such as API versioning and extensibility, and troubleshooting of sync problems.

Path: [Integration](../integration.md) > Integrating with Shopify · tier official · system integration · narrative **unreviewed** (model text not yet checked)

## Overview

The Shopify Connector links Shopify online stores to Business Central so that items, prices, inventory, customers and orders can be synchronized. The section has four pages and no subtopics.

Start with "Get started with the Shopify Connector". It covers prerequisites, installation, OAuth authentication and testing strategies, plus options such as automatically creating unknown items, customers and sales documents. Then use "Set up and use the Shopify Connector" for the working flows: product and inventory sync, customer import, order sync, price management, discounts, B2B and data import from Shopify.

The "FAQ for technical details" page is for developers and architects. It covers the Shopify GraphQL Admin API, how API versions are updated, and the extension points. When syncs fail or records are skipped, "Troubleshooting the Shopify and Business Central synchronization" explains logging, data capture, resets and access token handling.

## Key points

- Setup covers prerequisites, installing the Shopify Connector app, OAuth authentication with offline access tokens, and testing strategies.
- Optional settings include auto create unknown items, auto create unknown customers, auto create sales documents, and allowing Shopify to update items.
- Synchronization covers items, prices, inventory, customers and orders, with discount configuration and B2B flows.
- The connector uses the Shopify GraphQL Admin API, and the FAQ describes quarterly API version updates.
- Extensibility includes public façade codeunits, integration events and extensible enums. Open source contributions are mentioned.
- The FAQ references 2026 release wave 1 and 2026 release wave 2.
- Troubleshooting covers running syncs in background, logging mode, log entry retention, skipped records tracking, data capture and sync reset.
- The troubleshooting page also covers access token management and specific sync problems.

## Learn pages

- [FAQ for technical details](https://learn.microsoft.com/dynamics365/business-central/shopify/shopify-faq): Implementation details related to the Shopify connector.
  - In the observatory: [Codeunit 30234 "Shpfy Product"](../../../objects/codeunit/30234.md), [Codeunit 30409 "Shpfy Orders"](../../../objects/codeunit/30409.md), [Codeunit 30418 "Shpfy Metafields"](../../../objects/codeunit/30418.md)
- [Get started with the Shopify Connector](https://learn.microsoft.com/dynamics365/business-central/shopify/get-started): Learn how to connect one or more Shopify online stores to Business Central, including prerequisites, installation options, and testing strategies.
- [Set up and use the Shopify Connector](https://learn.microsoft.com/dynamics365/business-central/shopify/walkthrough-setting-up-and-using-shopify): Various integration scenarios for demonstrating workflow between Shopify and Business Central
  - In the observatory: [Page 36954 "Customers"](../../../objects/page/36954.md), [Page 42 "Sales Order"](../../../objects/page/42.md)
- [Troubleshooting the Shopify and Business Central synchronization](https://learn.microsoft.com/dynamics365/business-central/shopify/troubleshoot): Learn what to do if something goes wrong when you synchronize data between Shopify and Business Central.
  - In the observatory: [Table 5107 "Sales Header Archive"](../../../objects/table/5107.md), [Table 5108 "Sales Line Archive"](../../../objects/table/5108.md)

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10034 [Shopify] Don't block Shops page when user lacks extension permissions](../../../changes/bcapps/10034.md) (code change): "The Shopify Shops page no longer fails to open on Belgian environments"
- [#10092 [Shopify] Add cues for Skipped Records and API Errors on Activities page](../../../changes/bcapps/10092.md) (code change): "Two new cues on the Shopify Activities page display counts of skipped sync records"
- [#10256 [Shopify] Fix customer matching when phone numbers contain spaces](../../../changes/bcapps/10256.md) (code change): "When exporting customers to Shopify, the connector now strips phone numbers"
- [#10307 [Shopify] Fix Order Totals factbox opening an unrelated sales order for a linked posted invoice](../../../changes/bcapps/10307.md) (code change): "The Shopify Order Totals factbox now correctly resolves and displays totals"
- [#10407 Shopify connector: persist order Tax Area Code, Tax Liable, and Tax Exempt (stack 1/3)](../../../changes/bcapps/10407.md) (code change): "Shopify connector now captures and persists tax area code"
- [#10408 Shopify Copilot Tax Matching Agent: matching engine and data model (stack 2/3)](../../../changes/bcapps/10408.md) (code change): "match Shopify tax-line titles to Business Central Tax Jurisdictions"
- [#10417 [Shopify] Pace raw-text GraphQL calls to prevent excessive throttling](../../../changes/bcapps/10417.md) (code change): "The Shopify connector now paces GraphQL requests issued through the raw-text"
- [#10462 [Shopify] Fix order edit retaining discount allocation for removed quantity](../../../changes/bcapps/10462.md) (code change): "The Shopify connector now correctly adjusts line-level discount amounts"
- [#10466 Resolve purchase lines to items on exact description match](../../../changes/bcapps/10466.md) (code change): "Inbound purchase invoice lines now resolve to items when the description exactly matches"
- [#10467 [Shopify] Fix more-expensive exchange refund: no balancing G/L line, no false processed-order warning](../../../changes/bcapps/10467.md) (code change): "Fixed Shopify exchange refund handling when the replacement item"
- [#10619 [Shopify] Index Has Order State Error to fix slow Shopify Activities cue](../../../changes/bcapps/10619.md) (code change): "database index is added to the Shopify Order Header table"
- [#10741 [Shopify] Fix exchange refund order links, totals, and refund page layout](../../../changes/bcapps/10741.md) (code change): "Exchange credit memos and moved invoices now stamped with Shopify order identifiers"
- [#10775 [Shopify] Optimize unmapped cue counts](../../../changes/bcapps/10775.md) (code change): "The Shopify Activities cues for unmapped customers, products and companies now count records"
- [#11096 PEPPOL FR improvements](../../../changes/bcapps/11096.md) (code change): "French PEPPOL exports now correctly handle billing profiles, identifiers, regulatory comments, and delivery information"
- [#11373 [Shopify] Improve shop navigation and background sync guidance](../../../changes/bcapps/11373.md) (code change): "Payment Transactions and Payouts actions added to Shop Card Related menu"
- [#11407 [Shopify] Keep exchange shipments eligible for synchronization](../../../changes/bcapps/11407.md) (code change): "Exchange-refund Shopify orders now sync their shipments correctly"
- [#11560 [E-Documents Core] [Peppol] - Enabling EDI capabilities with E-Documents. Send path (Self-Billed Purchase Invoice/Credit Memo → E-Document)](../../../changes/bcapps/11560.md) (code change): "Enabling EDI capabilities with E-Documents. Send path (Self-Billed Purchase Invoice/Credit Memo → E-Document)"
- [#11603 [Shopify] Show configured product status in Add to Shopify confirmation](../../../changes/bcapps/11603.md) (code change): "Shopify connector now displays the configured product status (Active, Draft, or Unlisted)"
- [#11604 fix: capture Shopify fulfillment deliveredAt timestamp](../../../changes/bcapps/11604.md) (code change): "Shopify connector now captures and displays the fulfillment delivery timestamp from Shopify"
- [#11611 [Shopify] Add GraphQL type to request telemetry](../../../changes/bcapps/11611.md) (code change): "Shopify request telemetry now includes a GraphQL Type custom dimension"
- [#11658 [Shopify] Limit webhook subscription payload fields](../../../changes/bcapps/11658.md) (code change): "Shopify webhook subscriptions now request only the required fields"
- [#11660 Fix #11377: Prevent invalid FatturaPA CAP values](../../../changes/bcapps/11660.md) (code change): "Validates company and domestic customer post codes before FatturaPA document generation"
- [#11722 [Shopify] Rename tax matching and add configurable processing limit](../../../changes/bcapps/11722.md) (code change): "configurable processing limit is configured through the ShopifyTaxMatchingProcessingLimit"
- [#11815 Improvements to E-Documents PO matching (E2E findings)](../../../changes/bcapps/11815.md) (code change): "E-Documents PO matching now correctly handles draft page warnings"
- [#11854 [Shopify] Make refund currency codes read-only](../../../changes/bcapps/11854.md) (code change): "Currency Code fields on the Shopify Refund Header table are now read-only"
- [#11866 [Shopify] Disable Sync Shipments To Shopify when no Shopify orders exist](../../../changes/bcapps/11866.md) (code change): "Sync Shipments To Shopify action on the Shopify Orders page is now disabled"
- [#11899 [Shopify] Tax matching fixes for country, Canadian HST, and zero-rate lines](../../../changes/bcapps/11899.md) (code change): "Tax matching now runs only for US and Canadian orders"
- [#12139 [Shopify] Disable Create Sales Documents for empty order views](../../../changes/bcapps/12139.md) (code change): "Create Sales Documents action on the Shopify Orders page"
- [#12214 [Shopify] Store currency handling for auto-created orders](../../../changes/bcapps/12214.md) (code change): "currency handling mode used during order processing to the Shopify order"
- [#12215 [Shopify] Link grouped invoice to all originating orders](../../../changes/bcapps/12215.md) (code change): "Invoice document linking to Shopify orders now correctly associates"
- [#12260 [Shopify] Fix shop card transaction navigation](../../../changes/bcapps/12260.md) (code change): "Shopify Shop Card payment transaction navigation now opens the correct"
- [#12691 Support customer registration number as e-document party identifier for DE](../../../changes/bcapps/12691.md) (code change): "German customers can now use their registration number as the buyer identifier"
- [#13678 [Shopify] Set the shop before looking up payment terms for a customer created from a company](../../../changes/bcapps/13678.md) (code change): "Shopify customer creation from companies now correctly applies payment terms"
- [#13737 Bug 658069: [29.x] ICM 21000000019532: Original invoice reference (BT-25) missing from XRechnung and ZUGFeRD credit memo exports](../../../changes/bcapps/13737.md) (code change): "original invoice reference (BT-25) missing from XRechnung and ZUGFeRD credit memo exports"
- [#13794 Fix buyer VAT country handling in electronic document exports](../../../changes/bcapps/13794.md) (code change): "Electronic document exports now correctly handle buyer VAT country information"
- [#13883 [Shopify] Initialize return processing for existing shops on upgrade](../../../changes/bcapps/13883.md) (code change): "Initialize return processing for existing shops on upgrade"
- [#13899 Bugfix/issue 13425 shopify wrong curr amount refund](../../../changes/bcapps/13899.md) (code change): "Fixed Shopify refund sales line creation to use the correct amount"
- [#14060 [Shopify] Automatically move negative exchange lines](../../../changes/bcapps/14060.md) (code change): "Automatically move negative exchange lines from return orders into separate sales"
- [#14123 [Shopify] Keep gift cards from unverified POS returns on the sales invoice](../../../changes/bcapps/14123.md) (code change): "Shopify gift card handling on POS unverified returns so they remain on sales invoices"
- [#14282 [Shopify] Check staff access independently of plan detection](../../../changes/bcapps/14282.md) (code change): "Shopify connector now checks staff member access independently through API queries"
- [#14390 [main] [E-Documents][PEPPOL] V1 import fails for UBL invoices using alternate cac/cbc namespace prefixes](../../../changes/bcapps/14390.md) (code change): "PEPPOL import for UBL invoices now handles alternate"
- [#14699 [main] XML InvoicePA file name should only contain 5-digit sequential number in the Italian version.](../../../changes/bcapps/14699.md) (code change): "Italian FatturaPA XML invoice filename now uses a 5-digit sequential number"
- [#14789 [Shopify] Import restocking and return-shipping fees](../../../changes/bcapps/14789.md) (code change): "Shopify return refunds now import restocking and return-shipping fees"
- [#15240 [Shopify] Preserve credit for returns before payment capture](../../../changes/bcapps/15240.md) (code change): "Credit memos for Shopify returns before payment capture now preserve"
- [#15733 [Shopify] Prevent Role Center delays from shipment cues](../../../changes/bcapps/15733.md) (code change): "Secondary key on Sales Shipment Header with Shopify fulfillment and order IDs enables efficient shipment counting"
- [#8554 [Shopify] Fix incorrect G/L line on credit memo for refund with exchange item](../../../changes/bcapps/8554.md) (code change): "Shopify connector now correctly handles credit memos for refunds"
- [#8577 [Shopify] Fix #7724: Resolve Option 1 Name from existing Shopify Variant records](../../../changes/bcapps/8577.md) (code change): "Fix #7724: Resolve Option 1 Name from existing Shopify Variant records"
- [#8587 [Shopify] Make codeunit 30272 "Shpfy Update Price Source" public](../../../changes/bcapps/8587.md) (code change): "Make codeunit 30272 "Shpfy Update Price Source" public. Codeunit 30272"
- [#8679 [Shopify] Fix missing shop currency mapping on order transactions](../../../changes/bcapps/8679.md) (code change): "Fix missing shop currency mapping on order transactions. Shop currency"
- [#8713 [Shopify] Expose Product facade procedures for Add to Shopify parity](../../../changes/bcapps/8713.md) (code change): "Expose Product facade procedures for Add to Shopify parity"
- [#8871 Issue#7867: Removed the access restriction for procedures in the confirmation window.](../../../changes/bcapps/8871.md) (code change): "Shopify Add Item Confirm page now allows unrestricted access"
- [#9109 [Shopify] Add Transactions navigation action to Shopify Refund page](../../../changes/bcapps/9109.md) (code change): "Shopify Refund page now includes a Transactions navigation"
- [#9112 [Shopify] Skip refund credit memo while transaction is pending](../../../changes/bcapps/9112.md) (code change): "Shopify refund processing now skips credit memo creation"
- [#9126 [Shopify] Base price-sync bulk threshold on changed price count](../../../changes/bcapps/9126.md) (code change): "Product price synchronization with Shopify now triggers bulk operations"
- [#9138 [Shopify] Add Belgium localization for company tax id mapping (Enterprise No.)](../../../changes/bcapps/9138.md) (code change): "enables mapping customer tax IDs to the Enterprise No. field"
- [#9146 [Shopify] Fix GraphQL rate limiter under-waiting after elapsed time](../../../changes/bcapps/9146.md) (code change): "The Shopify connector's GraphQL rate limiter was waiting incorrectly"
- [#9188 [Shopify] Create BC customer on order import when Shopify customer has no default address](../../../changes/bcapps/9188.md) (code change): "The Shopify connector now handles customer sync when no default address is set"
- [#9211 [Shopify] Surface skipped records and sent JSONL for bulk price sync](../../../changes/bcapps/9211.md) (code change): "bulk price sync now logs a Shopify Skipped Record with the Shopify error message"
- [#9221 [Shopify] Uptake Admin GraphQL API to version 2026-07](../../../changes/bcapps/9221.md) (code change): "Shopify connector now supports the Admin GraphQL API version 2026-07"
- [#9253 [Shopify] Disambiguate Shopify timestamp field captions and tooltips](../../../changes/bcapps/9253.md) (code change): "timestamp field captions and tooltips are now clearly marked with a (Shopify) suffix"
- [#9327 [Shopify] Migrate Shopify Connector to Expiring Offline Access Tokens](../../../changes/bcapps/9327.md) (code change): "Shopify Connector now supports Shopify's expiring offline access tokens"
- [#9404 [Shopify] Fix Sync Prices using stale WorkDate from SingleInstance cache](../../../changes/bcapps/9404.md) (code change): "Shopify product price calculator to rebuild its cached temporary sales header"
- [#9525 [Shopify] Automatic Transaction Posting](../../../changes/bcapps/9525.md) (code change): "Shopify payment transactions can now be automatically posted as general journal lines"
- [#9537 [Shopify] Store tax lines linked to order shipping charges](../../../changes/bcapps/9537.md) (code change): "Shopify order imports now persist tax lines linked to shipping charges"
- [#9697 Features/494919 master mx cfdi rounding e invoice docs](../../../changes/bcapps/9697.md) (code change): "Mexican CFDI stamp requests now recalculate SubTotal as the sum of line amounts"
- [#9702 Default new E-Document services to import v2 and let users select the draft format](../../../changes/bcapps/9702.md) (code change): "New E-Document services now default to the v2 import pipeline"
- [#9711 Fix E-Document purchase draft header Sub Total overwrite; notify on mismatch](../../../changes/bcapps/9711.md) (code change): "E-Document purchase draft no longer silently overwrites the header Sub Total"
- [#9737 [E-Document] Move Data Exchange definitions from labels to app resource files](../../../changes/bcapps/9737.md) (code change): "E-Document installation moved eight PEPPOL Data Exchange Definition XMLs from translatable AL labels"
- [#9751 Extract invoice date into Invoice Date field and recover due date fro…](../../../changes/bcapps/9751.md) (code change): "Invoice Date on the purchase draft is now filled from the extracted invoice date"
- [#9772 [PA][Pioneer]: Numeric line fields mis-extracted (discount, quantity, unit of measure)](../../../changes/bcapps/9772.md) (code change): "E-Document importer now preserves zero quantities instead of forcing them to 1"
- [#9860 [Bug]: [DE] XRechnung/ZUGFeRD - Item Charge lines exported without a valid unit of measure code (BR-CL-23 / BR-23 on BT-130)](../../../changes/bcapps/9860.md) (code change): "Item charge lines are now correctly exported as allowances or charges in XRechnung and ZUGFeRD"
- [#9952 Show address lines 1-3 in address lookup display text](../../../changes/bcapps/9952.md) (code change): "address lookup modal for Ideal Postcodes now displays address lines"
- [What’s new and planned Business Central 2025 Wave 2 – v27🔔](../../../posts/gerardorenteria-blog/11616.md) (community post): "Shopify and Dynamics 365 Field Service integrations are strengthened"
- [What's New in Shopify Connector: Troubleshoot export issues -skipped records page (2025)](../../../videos/5Qfc7r618OM.md) (video): "Shopify skipped records page; Logging mode field for Shopify connector; Show record functionality in skipped records page"
- [What's New: Product Information Management in Shopify Connector (2026 release wave 1)](../../../videos/6vHJQggN4F4.md) (video): "Item Variant Image Export to Shopify; Item Attributes for Shopify Options; Custom Product Collections"
- [What's New: Shopify Connector (2024 release wave 2) in 2 minutes](../../../videos/AR2FiD64wbw.md) (video): "Meta Fields Import/Export; Language Translation Synchronization; Company Catalogs Pricing Sync"
- [Drive Sales with AI-Generated Product Descriptions in Business Central (2024 release wave 1)](../../../videos/ayXdXFyFEjY.md) (video): "Shopify integration; e-commerce"
- [What's New: Shopify Connector - Overview (2026 release wave 1)](../../../videos/B-pxLlb-UN0.md) (video): "Item variant images and attributes support; Shopify collections import and mapping; Item import from Shopify with product details"
- [What's New in Shopify Connector: Activate Sales Channels (2025 release wave 1)](../../../videos/cuez5kIanKo.md) (video): "Shopify connector; sales channels; product export; channel activation"
- [Introducing: Shopify and Dynamics 365 Business Central (2023)](../../../videos/e5Dr3jzCLM8.md) (video): "Shopify integration with Business Central; Automatic inventory synchronization"
- [What's New in Shopify Connector: Prices for Markets (2025 release wave 2)](../../../videos/gy_6QnFpiEw.md) (video): "shopify connector; market pricing; multi-currency; price catalogs"
- [What's New in Shopify Connector: Metafields (2025 release wave 1)](../../../videos/h5PQI4I4b7c.md) (video): "shopify connector; metafields; synchronization; extensibility"
- [What's New in Shopify Connector: Point of Sale (2025 release wave 2)](../../../videos/inuqqx12yJ8.md) (video): "shopify pos; point of sale; shopify connector; order synchronization"
- [What's New: Troubleshooting Shopify Integration (2023 release wave 2)](../../../videos/lClKXB8xXIE.md) (video): "shopify integration; logging; troubleshooting; order synchronization; fulfillment"
- [What's New: Processing of Presentment Currencies in Shopify (2026 release wave 1)](../../../videos/NMO822Jf_4E.md) (video): "Presentment currency support in Shopify order processing"
- [What's New: Shopify Connector (2024 release wave 2)](../../../videos/p-pwG6f5srY.md) (video): "shopify connector; custom fields; meta fields; product synchronization; translations"
- [What's New in Shopify Connector: Troubleshoot Synchronization (2025 release wave 2)](../../../videos/StIVhsnOHWY.md) (video): "Shopify connector; troubleshooting; synchronization; job queue; logging"
- [What's New in Shopify Connector: Shopify B2B Companies and Company Locations (2025 release wave 2)](../../../videos/VjYMhjjc3uw.md) (video): "Shopify B2B Companies with Multiple Locations; Shopify Orders Import"
- [What's new in Shopify Connector: Overview (2026 release wave 2)](../../../videos/YSDfDjrMUb0.md) (video): "shopify connector; product synchronization; tariff codes; b2b; company synchronization"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 30100 "Shpfy Activities"](../../../objects/page/30100.md) · captioned "Shopify Activities" · on [Table 30100 "Shpfy Cue"](../../../objects/table/30100.md)
- [Page 30101 "Shpfy Shop Card"](../../../objects/page/30101.md) · captioned "Shopify Shop Card" · on [Table 30102 "Shpfy Shop"](../../../objects/table/30102.md)
- [Page 30102 "Shpfy Shops"](../../../objects/page/30102.md) · captioned "Shopify Shops" · on [Table 30102 "Shpfy Shop"](../../../objects/table/30102.md)
- [Page 30103 "Shpfy Tag Factbox"](../../../objects/page/30103.md) · captioned "Shopify Tags" · on [Table 30104 "Shpfy Tag"](../../../objects/table/30104.md)
- [Page 30104 "Shpfy Tags"](../../../objects/page/30104.md) · captioned "Shopify Tags" · on [Table 30104 "Shpfy Tag"](../../../objects/table/30104.md)
- [Page 30106 "Shpfy Customer Card"](../../../objects/page/30106.md) · captioned "Shopify Customer Card" · on [Table 30105 "Shpfy Customer"](../../../objects/table/30105.md)
- [Page 30107 "Shpfy Customers"](../../../objects/page/30107.md) · captioned "Shopify Customers" · on [Table 30105 "Shpfy Customer"](../../../objects/table/30105.md)
- [Page 30113 "Shpfy Order"](../../../objects/page/30113.md) · captioned "Shopify Order" · on [Table 30118 "Shpfy Order Header"](../../../objects/table/30118.md)
- [Page 30115 "Shpfy Orders"](../../../objects/page/30115.md) · captioned "Shopify Orders" · on [Table 30118 "Shpfy Order Header"](../../../objects/table/30118.md)
- [Page 30118 "Shpfy Data Capture List"](../../../objects/page/30118.md) · captioned "Shopify Data Capture List" · on [Table 30114 "Shpfy Data Capture"](../../../objects/table/30114.md)
- [Page 30119 "Shpfy Log Entries"](../../../objects/page/30119.md) · captioned "Shopify Log Entries" · on [Table 30115 "Shpfy Log Entry"](../../../objects/table/30115.md)
- [Page 30120 "Shpfy Log Entry Card"](../../../objects/page/30120.md) · captioned "Shopify Log Entry" · on [Table 30115 "Shpfy Log Entry"](../../../objects/table/30115.md)
- [Page 30126 "Shpfy Products"](../../../objects/page/30126.md) · captioned "Shopify Products" · on [Table 30127 "Shpfy Product"](../../../objects/table/30127.md)
- [Page 30135 "Shpfy Authentication"](../../../objects/page/30135.md) · captioned "Waiting for a response - do not close this page"
- [Page 30156 "Shpfy Companies"](../../../objects/page/30156.md) · captioned "Shopify Companies" · on [Table 30150 "Shpfy Company"](../../../objects/table/30150.md)
- [Page 30157 "Shpfy Company Card"](../../../objects/page/30157.md) · captioned "Shopify Company Card" · on [Table 30150 "Shpfy Company"](../../../objects/table/30150.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
