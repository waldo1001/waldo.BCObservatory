---
id: topic/business-central/business-functionality/finance/invoicing-prepayments
type: topic
title: Invoicing prepayments
summary: Invoicing prepayments in Business Central covers setting up prepayment accounts and number series, creating prepayment invoices on sales and purchase orders, and correcting them with credit memos or extra invoices. It answers setup, posting, and correction questions.
tier: official
language: en
system: finance
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-18T01:07:23.613Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 38a5cb30399a7b269622718790185d6843c69d092780ca7623d336787cce99e0
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/finance-how-to-correct-prepayments
    title: Correct prepayments
    date: "2024-07-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/finance-how-to-create-prepayment-invoices
    title: Create prepayment invoices
    date: "2025-10-13"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/finance-invoice-prepayments
    title: Invoice prepayments
    date: "2024-07-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/finance-set-up-prepayments
    title: Set up prepayments
    date: "2026-12-16"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/finance-how-to-correct-prepayments
    - https://learn.microsoft.com/dynamics365/business-central/finance-how-to-create-prepayment-invoices
    - https://learn.microsoft.com/dynamics365/business-central/finance-invoice-prepayments
    - https://learn.microsoft.com/dynamics365/business-central/finance-set-up-prepayments
  objects:
    - object/page/42
    - object/page/44
    - object/page/48
    - object/page/50
    - object/page/52
    - object/page/314
    - object/page/459
    - object/page/460
    - object/page/664
    - object/page/9305
    - object/page/9307
  features: []
  topics:
    - topic/business-central/business-functionality/finance
  localizations: []
  videos: []
  posts:
    - post/yzhums-com/65768
  guidelines: []
  changes:
    - change/bcapps/10061
    - change/bcapps/10944
    - change/bcapps/9416
    - change/bcapps/9719
learn_toc_path:
  - Business functionality
  - Finance
  - Invoicing prepayments
toc_file: business-central/TOC.md
parent: topic/business-central/business-functionality/finance
children: []
coverage:
  learn: 4
  code: 11
  video: 0
  blog: 1
  guideline: 0
bc_forms:
  - 42
  - 44
  - 48
  - 50
  - 52
  - 314
  - 459
  - 460
  - 664
  - 9305
  - 9307
member_hash: c6e6bf0af791d2bbe323ff44dc0366b69cf69b4bf7ac20637ceb58b2bf1f889b
narrative: generated
---

# Invoicing prepayments

> Invoicing prepayments in Business Central covers setting up prepayment accounts and number series, creating prepayment invoices on sales and purchase orders, and correcting them with credit memos or extra invoices. It answers setup, posting, and correction questions.

Path: [Business functionality](../../business-functionality.md) > [Finance](../finance.md) > Invoicing prepayments · tier official · system finance · narrative **unreviewed** (model text not yet checked)

## Overview

Prepayments let you require customers to pay, or let you pay vendors, a percentage or fixed amount before an order is fulfilled. The section has four pages and no subtopics. They cover setup, creating invoices, the sales-side invoicing process, and corrections.

Start with "Set up prepayments". It covers the posting accounts, number series, and prepayment percentages that everything else depends on. Then read "Create prepayment invoices" for how amounts are calculated from item and customer defaults and how the invoice is posted on sales and purchase orders. "Invoice prepayments" explains the customer-side process, including additional invoices and credit memos. "Correct prepayments" explains how to cancel or adjust an invoiced prepayment.

## Key points

- Setup uses a Sales Prepayments Account and a Purch. Prepayments Account, plus the Invoice Rounding Account.
- Number series are set for posted prepayment invoices (Posted Prepmt. Inv. Nos.) and credit memos (Posted Prepmt. Cr. Memo Nos.).
- Prepayments can be a percentage (Prepayment %) or a fixed Prepayment Amount, with an option to include VAT.
- Prepayment invoices can be created for both sales orders and purchase orders.
- Amounts are calculated automatically from item and customer defaults.
- Compress Prepayment, Prepmt. Payment Terms Code, and the Prepayment Test Report are available on the invoice creation side.
- A prepayment credit memo cancels or adjusts an invoiced prepayment on a sales order.
- Additional prepayment invoices can be posted when more prepayment is needed.

## Learn pages

- [Correct prepayments](https://learn.microsoft.com/dynamics365/business-central/finance-how-to-correct-prepayments): You can make a correction to an order after you have posted a prepayment invoice for the order and add new lines to an order after issuing a prepayment.
- [Create prepayment invoices](https://learn.microsoft.com/dynamics365/business-central/finance-how-to-create-prepayment-invoices): Handle situations where you or your vendor require prepayment. Use the default percentages for each sales or purchase line or adjust the amount as necessary.
  - In the observatory: [Page 402 "Sales Order Statistics"](../../../../objects/page/402.md)
- [Invoice prepayments](https://learn.microsoft.com/dynamics365/business-central/finance-invoice-prepayments): Learn how to use prepayments to invoice and collect deposits from customers and remit deposits to vendors in Business Central.
- [Set up prepayments](https://learn.microsoft.com/dynamics365/business-central/finance-set-up-prepayments): Learn how to configure Business Central so that you can use prepayments to invoice and collect deposits from customers and remit deposits to vendors.
  - In the observatory: [Page 110 "Customer Posting Groups"](../../../../objects/page/110.md), [Page 18 "G/L Account List"](../../../../objects/page/18.md), [Page 36954 "Customers"](../../../../objects/page/36954.md), [Page 672 "Job Queue Entries"](../../../../objects/page/672.md)

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10061 [Master]-Payment Reference from Purchase Order Prepayment Invoice is not Transferred to Vendor Ledger Entries.](../../../../changes/bcapps/10061.md) (code change): "Payment reference from purchase order prepayment invoices is now transferred to vendor ledger entries"
- [#10944 [main] bug 643971 - Enhance vendor and customer checks in advance letters and update blocked status validation](../../../../changes/bcapps/10944.md) (code change): "Advance letter creation now validates blocked customer and vendor status"
- [#9416 [ALAppExtensions #30313]codeunit 441 "Prepayment Mgt." OnBeforeReleaseSalesDocument](../../../../changes/bcapps/9416.md) (code change): "OnBeforeUpdatePendingPrepaymentSales and OnAfterUpdatePendingPrepaymentSales events"
- [#9719 [main] bug 643971 - Implement checks for blocked customers and vendors in advance letters](../../../../changes/bcapps/9719.md) (code change): "validate that customers and vendors are not blocked or privacy-blocked, preventing creation and posting"
- [Dynamics 365 Business Central: A simple Date Formula testing tool](../../../../posts/yzhums-com/65768.md) (community post): "Date Formula testing tool for Dynamics 365 Business Central helps developers test due date calculation"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 42 "Sales Order"](../../../../objects/page/42.md) · on [Table 36 "Sales Header"](../../../../objects/table/36.md)
- [Page 44 "Sales Credit Memo"](../../../../objects/page/44.md) · on [Table 36 "Sales Header"](../../../../objects/table/36.md)
- [Page 48 "Sales Orders"](../../../../objects/page/48.md) · on [Table 37 "Sales Line"](../../../../objects/table/37.md)
- [Page 50 "Purchase Order"](../../../../objects/page/50.md) · on [Table 38 "Purchase Header"](../../../../objects/table/38.md)
- [Page 52 "Purchase Credit Memo"](../../../../objects/page/52.md) · on [Table 38 "Purchase Header"](../../../../objects/table/38.md)
- [Page 314 "General Posting Setup"](../../../../objects/page/314.md) · on [Table 252 "General Posting Setup"](../../../../objects/table/252.md)
- [Page 459 "Sales & Receivables Setup"](../../../../objects/page/459.md) · on [Table 311 "Sales & Receivables Setup"](../../../../objects/table/311.md)
- [Page 460 "Purchases & Payables Setup"](../../../../objects/page/460.md) · on [Table 312 "Purchases & Payables Setup"](../../../../objects/table/312.md)
- [Page 664 "Sales Prepayment Percentages"](../../../../objects/page/664.md) · on [Table 459 "Sales Prepayment %"](../../../../objects/table/459.md)
- [Page 9305 "Sales Order List"](../../../../objects/page/9305.md) · captioned "Sales Orders" · on [Table 36 "Sales Header"](../../../../objects/table/36.md)
- [Page 9307 "Purchase Order List"](../../../../objects/page/9307.md) · captioned "Purchase Orders" · on [Table 38 "Purchase Header"](../../../../objects/table/38.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
