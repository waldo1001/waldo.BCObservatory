---
id: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online/migrate-from-quickbooks-to-business-cent
type: topic
title: Migrate from QuickBooks to Business Central
summary: "Migration from QuickBooks to Business Central online: the QuickBooks Desktop and QuickBooks Online data migration extensions, plus the QuickBooks Payroll file import extension. Answers questions about which data can be imported, what each extension requires, and where to start."
tier: official
language: en
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-19T01:06:39.737Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 51deb1574c3e34f3aac554aac93eb7cd4232aaa0e5d5b3bb3608ea49365c7255
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-extensions-quickbooks-data-migration
    title: QuickBooks Data Migration Extension
    date: "2021-06-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-extensions-quickbooks-online-data-migration
    title: QuickBooks Online Data Migration Extension
    date: "2021-06-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/across-quickbooks-to-business-edition
    title: Transfer data from a QuickBooks app
    date: "2025-10-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ui-extensions-quickbooks-payroll
    title: Using the QuickBooks Payroll file import extension | Microsoft Docs
    date: "2023-12-07"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/ui-extensions-quickbooks-data-migration
    - https://learn.microsoft.com/dynamics365/business-central/ui-extensions-quickbooks-online-data-migration
    - https://learn.microsoft.com/dynamics365/business-central/across-quickbooks-to-business-edition
    - https://learn.microsoft.com/dynamics365/business-central/ui-extensions-quickbooks-payroll
  objects:
    - object/page/1808
    - object/page/1830
    - object/page/1911
    - object/page/1912
    - object/page/1913
    - object/page/1914
    - object/page/1915
    - object/page/1916
    - object/page/1918
    - object/page/1919
  features: []
  topics:
    - topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Implement Business Central online
  - Migrate to Business Central online
  - Migrate from QuickBooks to Business Central
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online/migrate-to-business-central-online
children: []
coverage:
  learn: 4
  code: 10
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 1808
  - 1830
  - 1911
  - 1912
  - 1913
  - 1914
  - 1915
  - 1916
  - 1918
  - 1919
member_hash: 5fe665b775d1187bf1aaef74d30f64f25e522cd35bc17fe9764dc69b082be680
narrative: generated
---

# Migrate from QuickBooks to Business Central

> Migration from QuickBooks to Business Central online: the QuickBooks Desktop and QuickBooks Online data migration extensions, plus the QuickBooks Payroll file import extension. Answers questions about which data can be imported, what each extension requires, and where to start.

Path: [Implement Business Central online](../../implement-business-central-online.md) > [Migrate to Business Central online](../migrate-to-business-central-online.md) > Migrate from QuickBooks to Business Central · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers moving business data from QuickBooks into Business Central using built-in extensions. There are separate extensions for QuickBooks Desktop and QuickBooks Online, and a third extension for importing payroll transactions. Each has its own page, and a general page, "Transfer data from a QuickBooks app", introduces the overall approach.

Start with the "Transfer data from a QuickBooks app" page to decide which extension fits your source system. Then read the page for that extension. The Desktop extension needs the Microsoft Data Exporter Tool and works with QuickBooks 2017 and 2018. The Online extension runs through the Data Migration assisted setup guide.

If you move from QuickBooks or outsource payroll, the Payroll file import extension brings payroll transactions into general ledger accounts. It uses .IIF files, account mapping and the general journal.

## Key points

- QuickBooks Data Migration (Desktop) imports customers, vendors, items, chart of accounts and beginning balance transactions.
- The Desktop extension requires the Microsoft Data Exporter Tool and works with QuickBooks 2017 and 2018.
- QuickBooks Online Data Migration imports customers, vendors, items, chart of accounts and open transactions.
- The Online extension runs from the Data Migration assisted setup guide and migrates full transaction amounts and on-hand inventory quantities.
- The Desktop extension also covers open document migration and general ledger import.
- QuickBooks Payroll File Import brings payroll transactions from .IIF files into general ledger accounts.
- The payroll import uses account mapping and the general journal, and suits teams that outsource payroll but still track it internally.
- The overview page 'Transfer data from a QuickBooks app' is the entry point for both Desktop and Online migration.

## Learn pages

- [QuickBooks Data Migration Extension](https://learn.microsoft.com/dynamics365/business-central/ui-extensions-quickbooks-data-migration): Describes how to use the extension to import customers, vendors, items, and accounts from QuickBooks Desktop to Business Central.
- [QuickBooks Online Data Migration Extension](https://learn.microsoft.com/dynamics365/business-central/ui-extensions-quickbooks-online-data-migration): Describes how to use the extension to migrate customers, vendors, items, and accounts from QuickBooks Online to Business Central.
- [Transfer data from a QuickBooks app](https://learn.microsoft.com/dynamics365/business-central/across-quickbooks-to-business-edition): Migrate your customers, vendors, inventory items, and general ledger accounts from QuickBooks Desktop or Online to Dynamics 365 Business Central.
- [Using the QuickBooks Payroll file import extension \| Microsoft Docs](https://learn.microsoft.com/dynamics365/business-central/ui-extensions-quickbooks-payroll): This article describes how to use the extension to import salary and wage transactions from QuickBooks.

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 1808 "Data Migration Wizard"](../../../../objects/page/1808.md) · captioned "Data Migration" · on [Table 1800 "Data Migrator Registration"](../../../../objects/table/1800.md)
- [Page 1830 "MS - QBO Data Migration"](../../../../objects/page/1830.md) · captioned "QuickBooks Online Migration Setup"
- [Page 1911 "MigrationQB AccountTable"](../../../../objects/page/1911.md) · captioned "Account Table" · on [Table 1911 "MigrationQB Account"](../../../../objects/table/1911.md)
- [Page 1912 "MigrationQB CustomerTable"](../../../../objects/page/1912.md) · captioned "Customer Table" · on [Table 1912 "MigrationQB Customer"](../../../../objects/table/1912.md)
- [Page 1913 "MigrationQB CustomerTrans"](../../../../objects/page/1913.md) · captioned "Customer Transactions" · on [Table 1913 "MigrationQB CustomerTrans"](../../../../objects/table/1913.md)
- [Page 1914 "MigrationQB VendorTable"](../../../../objects/page/1914.md) · captioned "Vendor Table" · on [Table 1914 "MigrationQB Vendor"](../../../../objects/table/1914.md)
- [Page 1915 "MigrationQB VendorTrans"](../../../../objects/page/1915.md) · captioned "Vendor Transactions" · on [Table 1915 "MigrationQB VendorTrans"](../../../../objects/table/1915.md)
- [Page 1916 "MigrationQB ItemTable"](../../../../objects/page/1916.md) · captioned "Item Table" · on [Table 1916 "MigrationQB Item"](../../../../objects/table/1916.md)
- [Page 1918 "MigrationQB Posting Accounts"](../../../../objects/page/1918.md) · captioned "Posting Accounts" · on [Table 1918 "MigrationQB Account Setup"](../../../../objects/table/1918.md)
- [Page 1919 "MigrationQB Default Accounts"](../../../../objects/page/1919.md) · captioned "QuickBooks Migration Setup"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
