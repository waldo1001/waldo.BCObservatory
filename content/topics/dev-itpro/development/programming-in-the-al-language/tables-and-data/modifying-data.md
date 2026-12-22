---
id: topic/dev-itpro/development/programming-in-the-al-language/tables-and-data/modifying-data
type: topic
title: Modifying data
summary: "Modifying data in AL covers the methods and table types used to change and work with records: Insert, Modify, Delete, temporary tables, virtual tables (Date, Integer), filter pages, media on records, Dataverse proxy tables, and keeping test data between publishes. It answers how-to questions about writing and managing data in AL code."
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-22T00:52:55.120Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 484e5f0bac0d497bf82caa09564aaf8c4a2bbc02168950740087c518015c161e
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-filter-pages-for-filtering-tables
    title: Creating filter pages for filtering tables
    date: "2023-03-31"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-date-virtual-table
    title: Date virtual table
    date: "2025-01-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-integrating-dynamics-365-for-sales-extension-development
    title: Enabling Microsoft Dataverse Tables for Extension Development
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-insert-modify-modifyall-delete-and-deleteall-methods
    title: Insert, Modify, ModifyAll, Delete, and DeleteAll Methods
    date: "2025-09-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-integer-virtual-table
    title: Integer virtual table
    date: "2025-01-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-retaining-data-after-publishing
    title: Synchronizing extension test data
    date: "2021-08-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-temporary-tables
    title: Temporary tables
    date: "2026-06-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-virtual-tables
    title: Virtual tables
    date: "2025-01-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-working-with-media-on-records
    title: Working With Media on Records
    date: "2026-12-04"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-filter-pages-for-filtering-tables
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-date-virtual-table
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-integrating-dynamics-365-for-sales-extension-development
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-insert-modify-modifyall-delete-and-deleteall-methods
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-integer-virtual-table
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-retaining-data-after-publishing
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-temporary-tables
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-virtual-tables
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-working-with-media-on-records
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language/tables-and-data
  localizations: []
  videos: []
  posts:
    - post/aardvarklabs-blog/4100
    - post/demiliani-com/12267
    - post/demiliani-com/14031
    - post/duiliotacconi-com/1717
    - post/duiliotacconi-com/1850
    - post/yzhums-com/61561
    - post/yzhums-com/64898
    - post/yzhums-com/67343
    - post/yzhums-com/76252
  guidelines: []
  changes:
    - change/bcapps/10055
    - change/bcapps/10276
    - change/bcapps/10301
    - change/bcapps/10447
    - change/bcapps/10970
    - change/bcapps/11824
    - change/bcapps/14135
    - change/bcapps/14358
    - change/bcapps/9712
    - change/bcapps/9850
    - change/bcquality/133
    - change/bcquality/209
    - change/bcquality/264
    - change/bcquality/290
    - change/bcquality/312
learn_toc_path:
  - Development
  - Programming in the AL language
  - Tables and data
  - Modifying data
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language/tables-and-data
children: []
coverage:
  learn: 9
  code: 0
  video: 0
  blog: 9
  guideline: 0
bc_forms: []
member_hash: 1242a3f477119c1dd5c8b2c5e078f53fa12519072c5f7804aaef3189aae77595
narrative: generated
---

# Modifying data

> Modifying data in AL covers the methods and table types used to change and work with records: Insert, Modify, Delete, temporary tables, virtual tables (Date, Integer), filter pages, media on records, Dataverse proxy tables, and keeping test data between publishes. It answers how-to questions about writing and managing data in AL code.

Path: [Development](../../../development.md) > [Programming in the AL language](../../programming-in-the-al-language.md) > [Tables and data](../tables-and-data.md) > Modifying data · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section groups the AL topics for changing and handling data in tables. The core page documents the Insert, Modify, ModifyAll, Delete, DeleteAll and Truncate methods, including syntax, return values and when Truncate is a better choice for bulk deletion.

Other pages cover special kinds of tables. Temporary tables are in-memory tables that reduce network and database load. Virtual tables are read-only, computed at runtime and not stored in the database. The Date and Integer virtual tables are described in detail. AL proxy tables link extensions to Dataverse tables and columns.

Further pages cover user and developer tasks: building runtime filter pages with FilterPageBuilder, storing images with BLOB, Media or MediaSet types, and retaining sample data between extension publishes with schemaUpdateMode. Start with the data methods page, then pick the page that fits your scenario.

## Key points

- Insert, Modify, ModifyAll, Delete, DeleteAll and Truncate maintain data; Truncate is for high-performance bulk deletion versus DeleteAll.
- Temporary tables can be set up with the TableType property, temporary record variables, or the SourceTableTemporary page property.
- Virtual tables are read-only and computed at runtime; they give access to integers, dates, OS files, disk drives and database storage information.
- The Date virtual table (ID 2000000007) has Period Type, Period Start, Period End, Period No. and Period Name fields for getting date ranges.
- The Integer virtual table (ID 2000000026) covers -1,000,000,000 to 1,000,000,000 and is used to control loops in reports.
- FilterPageBuilder creates runtime filter pages in a modal dialog for multiple tables, using the addtable and addrecord methods.
- Media on records uses BLOB, Media or MediaSet data types, with display in tile layout list pages, card pages and reports (2021 release wave 1).
- AL proxy tables for Dataverse use properties such as TableType, ExternalName, ExternalAccess, ExternalType, OptionMembers and OptionOrdinalValues.

## Learn pages

- [Creating filter pages for filtering tables](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-filter-pages-for-filtering-tables): Using the FilterPageBuilder data type to create a filter page in AL for Business Central.
- [Date virtual table](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-date-virtual-table): The date virtual table in AL for Dynamics 365 Business Central
- [Enabling Microsoft Dataverse Tables for Extension Development](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-integrating-dynamics-365-for-sales-extension-development): Learn how to map Microsoft Dataverse tables and columns to AL proxy tables, set external field properties, and distinguish access from synchronization.
- [Insert, Modify, ModifyAll, Delete, and DeleteAll Methods](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-insert-modify-modifyall-delete-and-deleteall-methods): Describes how to use the Insert, Modify, ModifyAll, Delete, and DeleteAll methods in Business Central
- [Integer virtual table](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-integer-virtual-table): The integer virtual table in AL for Dynamics 365 Business Central
- [Synchronizing extension test data](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-retaining-data-after-publishing): Retaining table data after publishing an extension
- [Temporary tables](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-temporary-tables): Learn about temporary tables in AL for Business Central.
  - In the observatory: [Table 27 "Item"](../../../../../objects/table/27.md), [Table 49 "Invoice Post. Buffer"](../../../../../objects/table/49.md)
- [Virtual tables](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-virtual-tables): Virtual tables are system tables in AL for Dynamics 365 Business Central
- [Working With Media on Records](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-working-with-media-on-records): Learn how to upload media, such as an image, to the database for displaying with records in the client.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10055 Fix: migrating a document attachment deletes shared Tenant Media](../../../../../changes/bcapps/10055.md) (code change): "Adds guard to prevent deletion of Tenant Media when other attachments"
- [#10276 [master] Renewal Term field on the Create Contract Renewal Quote page does not accept the entered value such as 12M](../../../../../changes/bcapps/10276.md) (code change): "Prevents overwriting of just-entered values with persistent record data"
- [#10301 [Master]-Bug 646962: Withholding Tax Posting Setup](../../../../../changes/bcapps/10301.md) (code change): "Restricts Calculation Base = Net to employee-only withholding taxes"
- [#10447 [Bug][Subscription Billing] Price Update Template filters on Subscription Lines are overwritten by the proposal's own default filters](../../../../../changes/bcapps/10447.md) (code change): "Price Update Template filters on Subscription Lines are now correctly preserved"
- [#10970 [Master] -SubBilling BillingLine doesn't consider entries for usage date ranges crossing periods](../../../../../changes/bcapps/10970.md) (code change): "Fixed subscription billing to correctly include usage data entries whose charge periods span"
- [#11824 [29.x][Subscription Billing] Sales-Explode BOM fails for foreign-currency customers](../../../../../changes/bcapps/11824.md) (code change): "Sales Subscription Line creation now correctly handles cached Sales Line data"
- [#14135 [Job Queue] Don't cancel the executed task when scheduling the next run](../../../../../changes/bcapps/14135.md) (code change): "System Task ID is still cleared, and other task IDs are still cancelled"
- [#14358 [29.x]- Edit in Excel insert fails on Price List Lines (Page 7001) — Unit of Measure Code validated before Product No. is set causing NavTestFieldException on Price Asset (Table 7003)](../../../../../changes/bcapps/14358.md) (code change): "Inserting price list lines through Edit in Excel no longer fails with a Product No. error"
- [#9712 [master] - Changing the contact of a Customer Subscription Contract doesn't update the email of the contract.](../../../../../changes/bcapps/9712.md) (code change): "Fixed missing email and phone number update when 'Sell-to Contact No.' is validated"
- [#9850 Fix VariantCode lost during Contract Price Update proposal](../../../../../changes/bcapps/9850.md) (code change): "Variant code from subscription header service object is now correctly passed"
- [#133 Add TransferFields SkipFieldsNotMatchingType guidance](../../../../../changes/bcquality/133.md) (code change): "TransferFields only errors on type mismatches within the same extension"
- [#209 3 AL/BC patterns: Insert/Delete trigger defaults on master data and declined Confirm in OnValidate](../../../../../changes/bcquality/209.md) (code change): "Record.Insert() and Delete() skip OnInsert and OnDelete by default"
- [#264 knowledge(upgrade): clarify DataTransfer defaults and bypass safety](../../../../../changes/bcquality/264.md) (code change): "DataTransfer is preferred for equivalent field initialization and copies at any record count"
- [#290 Attachment cleanup by document type](../../../../../changes/bcquality/290.md) (code change): "filtering by only table ID and number can inadvertently delete"
- [#312 knowledge(sales-purchase): posting checks must accept credit documents the system creates](../../../../../changes/bcquality/312.md) (code change): "posting checks that must accept credit memos created by Correct Posted"
- [Business Central 29: The New IsDirty() Flag — Finally a Smarter Way to Detect Record Changes](../../../../../posts/aardvarklabs-blog/4100.md) (community post): "IsDirty() returns true if a record has changed since being loaded"
- [Dynamics 365 Business Central: finally we’ll have TRUNCATE table in SaaS.](../../../../../posts/demiliani-com/12267.md) (community post): "Rec.Truncate AL method to enable efficient bulk deletion of table rows"
- [Dynamics 365 Business Central: AL transaction isolation levels and cache usage.](../../../../../posts/demiliani-com/14031.md) (community post): "Record.ReadIsolation sets the isolation level for reads on a specific record instance"
- [LockTimeoutDuration in AL](../../../../../posts/duiliotacconi-com/1717.md) (community post): "AL code can call Database.LockTimeoutDuration to raise or lower the lock timeout"
- [Rec.Truncate in AL](../../../../../posts/duiliotacconi-com/1850.md) (community post): "Rec.Truncate is a new AL method based on SQL Server TRUNCATE TABLE"
- [Dynamics 365 Business Central: How to calculate the total (sum) of a column in a table (Four ways)](../../../../../posts/yzhums-com/61561.md) (community post): "CalcSums totals a field using current filters, is fastest with matching SumIndexFields keys"
- [Dynamics 365 Business Central: How to insert a record with a specified SystemId in AL](../../../../../posts/yzhums-com/64898.md) (community post): "insert a record with a specified SystemId in AL using the Insert method"
- [Business Central 2025 wave 2 (BC27): Truncating table data with new AL method (procedure Truncate)](../../../../../posts/yzhums-com/67343.md) (community post): "new Rec.Truncate AL method for efficiently deleting large volumes of table data"
- [Business Central 2026 release wave 2 (BC29): Check records for uncommitted changes (Added the IsDirty property to the Record API)](../../../../../posts/yzhums-com/76252.md) (community post): "IsDirty property to the Record API allowing developers to check whether a record instance has uncommitted changes"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
