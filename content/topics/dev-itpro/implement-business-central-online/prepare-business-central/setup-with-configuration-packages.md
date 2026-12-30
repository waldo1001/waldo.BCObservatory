---
id: topic/dev-itpro/implement-business-central-online/prepare-business-central/setup-with-configuration-packages
type: topic
title: Setup with configuration packages
summary: "Configuration packages in Business Central: how to set up, apply, design, and troubleshoot them for new company setup and data migration. Answers questions about Excel vs RapidStart files, Apply Package and Apply Data, permissions, related tables, and best practices."
tier: official
language: en
system: administration
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-30T01:10:58.009Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 18ebba2653d955200a8008bc80454a80a2198065a560c4522c730a9476ba65d1
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/apply-company-configuration-packages
    title: Apply Company Configuration Packages
    date: "2026-12-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-best-practices
    title: Configuration Package Best Practices
    date: "2026-12-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-faq
    title: Configuration Package FAQ for Business Central
    date: "2026-12-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/set-up-standard-company-configuration-packages
    title: Set Up Company Configuration Packages
    date: "2026-12-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-troubleshooting
    title: Troubleshoot Business Central Configuration Packages
    date: "2026-12-14"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/apply-company-configuration-packages
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-best-practices
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-faq
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/set-up-standard-company-configuration-packages
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-troubleshooting
  objects:
    - object/page/1340
    - object/page/1799
    - object/page/1800
    - object/page/1807
    - object/page/8610
    - object/page/8613
    - object/page/8614
    - object/page/8615
    - object/page/8620
    - object/page/8632
  features: []
  topics:
    - topic/dev-itpro/implement-business-central-online/prepare-business-central
  localizations: []
  videos:
    - video/3uVf6BEXt1w
    - video/8037fdtrU1o
    - video/bvGdaxC3sq8
  posts:
    - post/miljan-rs/639
    - post/olofsimren-com/3763
    - post/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-46-warning-on-importing-or-applying-a-large-configurat--7ea3f992ed
    - post/thatnavguy-com/https-thatnavguy-com-blog-2026-bc-friday-tips-73-show-all-configuration-package-errors--5649986e9b
    - post/yzhums-com/63762
    - post/yzhums-com/64265
    - post/yzhums-com/76760
    - post/yzhums-com/77109
  guidelines: []
learn_toc_path:
  - Implement Business Central online
  - Prepare Business Central
  - Setup with configuration packages
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/implement-business-central-online/prepare-business-central
children: []
coverage:
  learn: 5
  code: 10
  video: 3
  blog: 8
  guideline: 0
bc_forms:
  - 1340
  - 1799
  - 1800
  - 1807
  - 8610
  - 8613
  - 8614
  - 8615
  - 8620
  - 8632
member_hash: dde6c75be8a1a208844d08478a09d7a7855d6103949ba1e77dcda87935bc8aa3
narrative: generated
---

# Setup with configuration packages

> Configuration packages in Business Central: how to set up, apply, design, and troubleshoot them for new company setup and data migration. Answers questions about Excel vs RapidStart files, Apply Package and Apply Data, permissions, related tables, and best practices.

Path: [Implement Business Central online](../../implement-business-central-online.md) > [Prepare Business Central](../prepare-business-central.md) > Setup with configuration packages · tier official · system administration · narrative **unreviewed** (model text not yet checked)

## Overview

Configuration packages let you reuse tested setup data when creating new Business Central companies. They suit resellers onboarding several customers with similar needs, copying data between companies, and migrating customer data from Excel or RapidStart files. Packages can work with configuration templates, questionnaires, and a configuration worksheet.

The section has five pages. Start with "Set Up Company Configuration Packages" for the concepts, then "Apply Company Configuration Packages" for the steps of importing and applying data. "Configuration Package Best Practices" covers design: small reusable packages, field validation, related table order, and performance. The FAQ answers common questions on file types, permissions, and dependencies. The troubleshooting page helps diagnose problems at each stage, and is meant for use in sandbox environments.

## Key points

- Configuration packages set up new companies with best practices, copy data between companies, and migrate customer data.
- Data can be imported from Excel or RapidStart (.rapidstart) files, with table and field mapping.
- Related tools include configuration templates, questionnaires, and the configuration worksheet.
- Best practices: keep packages small and reusable, validate fields, sequence related tables, use data template defaults, and plan for performance (dimensions as columns, delayed insert).
- Use Get Related Tables to include dependent tables and avoid data issues.
- The FAQ covers Package Data review, Apply Package, Apply Data, Database Data, and Edit in Excel.
- Troubleshooting covers definition, export, workbook editing, import, validation, and apply stages, including Direct Read, Direct Insert, and Direct Modify permissions.
- Troubleshoot in a sandbox to protect business data; guidance applies to version 17.2 and later.

## Learn pages

- [Apply Company Configuration Packages](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/apply-company-configuration-packages): Apply configuration packages to set up a new Business Central company, validate imported customer data, resolve errors, and verify the resulting business records.
  - Apply configuration packages to empty companies to set up according to best practices and customer requirements.
  - Set up new companies first in a sandbox so users can practice before production use.
  - Copy commonly used values between companies in the same tenant using the Configuration Worksheet.
  - Import data from Excel workbooks exported from Configuration Packages or from .rapidstart files.
  - Importing loads records into staging data; applying writes the data to destination business tables.
  - Limit: Do not use configuration packages for companies already in production; use XMLports instead for large data imports.
  - Step: Validate Package and check the No. of Package Errors field before applying data.
  - Step: Verify imported records on their normal application pages after apply to check dimensions, defaults, and dependent records.
  - In the observatory: [Page 8611 "Config. Question Area"](../../../../objects/page/8611.md), [Page 8626 "Config. Package Records"](../../../../objects/page/8626.md)
- [Configuration Package Best Practices](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-best-practices): Choose configuration package settings, plan table dependencies, and test imports to configure new Business Central companies reliably and manage performance.
  - Create separate packages for functional areas or migration phases to make them easier to test and reuse.
  - Include only primary key fields and fields normally entered manually; excluding unnecessary fields reduces data preparation.
  - Process fields in sequence required by their validation logic; validation can populate or change other fields.
  - Load prerequisite data like posting groups and payment terms before records that refer to them.
  - Split larger loads by functional area while preserving dependencies to manage performance.
  - Limit: Configuration packages are for first-time setup only; large imports can impact performance and block other users.
  - Status: Configuration-package telemetry available from version 17.2 onward when Application Insights enabled.
  - In the observatory: [Page 8624 "Config. Package Fields"](../../../../objects/page/8624.md)
- [Configuration Package FAQ for Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-faq): Find answers about configuration package imports, validation, permissions, dependencies, Excel workbooks, and performance when you set up a new company.
  - Importing loads records into package staging data; applying writes staged data to business tables.
  - Start with an Excel workbook exported from the target package and preserve its mapped columns.
  - Include Default Dimension and Dimension Value tables before selecting Dimensions as Columns option.
  - Permissions: Exporting user needs Direct Read permissions; importing user needs Direct Insert and Direct Modify permissions for tables.
  - Limit: Do not import posted customer, vendor, or item ledger entries; use journal lines instead.
  - Get Related Tables action does not add conditionally related or filtered tables; add required tables manually.
  - Status: Starting with version 25.3, predefined setup and evaluation packages replaced by Contoso Coffee demo data app.
  - In the observatory: [Table 349 "Dimension Value"](../../../../objects/table/349.md), [Table 352 "Default Dimension"](../../../../objects/table/352.md)
- [Set Up Company Configuration Packages](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/set-up-standard-company-configuration-packages): Streamline your implementation process by turning a set of company types you use with most customers into company configuration packages available for reuse.
  - Create configuration packages containing setup data from a configured company for reuse with new companies.
  - Use configuration templates to set default values automatically for imported master data like customers and vendors.
  - Limit: Cannot import data to tables containing posted entries like customer, vendor, and item ledger entries.
  - Permissions: Users exporting packages need Direct Read permissions; users importing need Direct Insert and Direct Modify permissions.
  - Both source and target databases must have the same schema with identical table structure, primary keys, and field data types.
  - BLOB fields use base64 encoding by default; convert text to base64 before Excel export if editing is needed.
  - Status: Starting version 25.3, Create New Company uses Contoso Coffee demo data app instead of predefined packages.
  - In the observatory: [Page 8611 "Config. Question Area"](../../../../objects/page/8611.md), [Page 8624 "Config. Package Fields"](../../../../objects/page/8624.md), [Table 252 "General Posting Setup"](../../../../objects/table/252.md), [Table 308 "No. Series"](../../../../objects/table/308.md), [Table 309 "No. Series Line"](../../../../objects/table/309.md), [Table 313 "Inventory Setup"](../../../../objects/table/313.md)
- [Troubleshoot Business Central Configuration Packages](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/configuration-packages-troubleshooting): Diagnose configuration package errors by stage, fix workbook and validation issues, and use telemetry to investigate slow imports and apply operations.
  - Check package definition and export for missing related tables, missing fields in target environment, and permission errors.
  - Do not move, change, or delete mapped columns in Excel workbooks; export a fresh workbook from the target package.
  - Open Package Data to inspect staged records; import success does not mean business records appear.
  - Compare source values with Excel cell types and regional settings to verify dates, decimals, and identifiers.
  - Limit: Delete Table Records Before Processing removes existing table records before package data; not for selective deletion.
  - Status: Configuration-package telemetry events available version 17.2 and later for export, import, and apply stages.

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Understanding the Contoso Demo Data Tool in Business Central](../../../../posts/miljan-rs/639.md) (community post): "Microsoft transitioned from RapidStart Configuration Packages to the Contoso Demo Data Tool"
- [ERP JumpStart: A Better Way to Get Started with Business Central](../../../../posts/olofsimren-com/3763.md) (community post): "step-by-step tasks grouped in work packages, and integrated learning content to enable companies to set up"
- [BC Friday Tips #46 Warning on Importing or Applying a Large Configuration Package](../../../../posts/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-46-warning-on-importing-or-applying-a-large-configurat--7ea3f992ed.md) (community post): "Import warnings trigger at files over 3MB, and apply warnings trigger"
- [BC Friday Tips #73 Show All Configuration Package Errors](../../../../posts/thatnavguy-com/https-thatnavguy-com-blog-2026-bc-friday-tips-73-show-all-configuration-package-errors--5649986e9b.md) (community post): "Configuration Package errors can be displayed all together on one page"
- [Dynamics 365 Business Central Blog Series: Import and Export data](../../../../posts/yzhums-com/63762.md) (community post): "Configuration packages and XMLports provide standard approaches for bulk data import/export operations"
- [Dynamics 365 Business Central: How to restrict certain tables from importing data through Configuration Package](../../../../posts/yzhums-com/64265.md) (community post): "Configuration Packages can import data into Business Central"
- [Dynamics 365 Business Central: How to import Change Log Setup (Table/Field) using Configuration Packages](../../../../posts/yzhums-com/76760.md) (community post): "import Change Log Setup configuration using Configuration Packages"
- [Dynamics 365 Business Central Blog Series: Configuration Packages](../../../../posts/yzhums-com/77109.md) (community post): "Configuration Packages. This is an index page that links to yzhums articles on Business Central Configuration Packages"
- [Why Onboarding Experiences are Important](../../../../videos/3uVf6BEXt1w.md) (video): "Template-based setup approach; In-product learning and intuitive guidance"
- [What's New: Contoso Demo Tool (2025 release wave 1)](../../../../videos/8037fdtrU1o.md) (video): "Code-based demo data definition Translation support in demo data"
- [Introducing: Contoso Demo Tool (2023 release wave 2)](../../../../videos/bvGdaxC3sq8.md) (video): "Demo modules; rapid start package; module dependencies; data layers"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 1340 "Config Templates"](../../../../objects/page/1340.md) · captioned "Templates" · on [Table 8618 "Config. Template Header"](../../../../objects/table/8618.md)
- [Page 1799 "Data Migration Overview"](../../../../objects/page/1799.md) · on [Table 1799 "Data Migration Status"](../../../../objects/table/1799.md)
- [Page 1800 "Configuration Package Files"](../../../../objects/page/1800.md)
- [Page 1807 "Data Migration Settings"](../../../../objects/page/1807.md) · on [Table 1806 "Data Migration Setup"](../../../../objects/table/1806.md)
- [Page 8610 "Config. Questionnaire"](../../../../objects/page/8610.md) · captioned "Configuration Questionnaire" · on [Table 8610 "Config. Questionnaire"](../../../../objects/table/8610.md)
- [Page 8613 "Config. Question Areas"](../../../../objects/page/8613.md) · on [Table 8611 "Config. Question Area"](../../../../objects/table/8611.md)
- [Page 8614 "Config. Package Card"](../../../../objects/page/8614.md) · on [Table 8623 "Config. Package"](../../../../objects/table/8623.md)
- [Page 8615 "Config. Packages"](../../../../objects/page/8615.md) · captioned "Configuration Packages" · on [Table 8623 "Config. Package"](../../../../objects/table/8623.md)
- [Page 8620 "Config. Template List"](../../../../objects/page/8620.md) · captioned "Configuration Templates" · on [Table 8618 "Config. Template Header"](../../../../objects/table/8618.md)
- [Page 8632 "Config. Worksheet"](../../../../objects/page/8632.md) · captioned "Configuration Worksheet" · on [Table 8622 "Config. Line"](../../../../objects/table/8622.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
