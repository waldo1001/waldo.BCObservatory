---
id: topic/business-central/business-functionality/local-functionality/denmark/auditing
type: topic
title: Auditing
summary: "Danish auditing in Business Central: exporting accounting data for audits and tax reporting. Covers Regnskab Basis CSV export, SAF-T export in DK 1.0 or DK 2.1, and the Danish standard chart of accounts mapping that both exports rely on."
tier: official
language: en
system: localization
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-17T01:07:50.929Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: d860adb86f9d2a9c808082c56c92ddf661c86e75dc82c82696375832693fda8e
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Denmark/how-to-use-regnskabbasis-export
    title: Export accounting data to Regnskab Basis in Denmark
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Denmark/how-to-use-saft-audit-files-export
    title: Export files in the SAF-T audit file format in Denmark
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Denmark/how-to-set-up-standard-coa
    title: Standard chart of accounts in Denmark
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Denmark/how-to-use-regnskabbasis-export
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Denmark/how-to-use-saft-audit-files-export
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Denmark/how-to-set-up-standard-coa
  objects:
    - object/page/5260
    - object/page/5264
    - object/page/5266
    - object/page/5267
    - object/page/5270
  features: []
  topics:
    - topic/business-central/business-functionality/local-functionality/denmark
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Business functionality
  - Local functionality
  - Denmark
  - Auditing
toc_file: business-central/TOC.md
parent: topic/business-central/business-functionality/local-functionality/denmark
children: []
coverage:
  learn: 3
  code: 5
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 5260
  - 5264
  - 5266
  - 5267
  - 5270
member_hash: e3b2f6415de9f540ec4f186d3b8cb524c136770e8537953b58824e68f4e1b4f5
narrative: generated
---

# Auditing

> Danish auditing in Business Central: exporting accounting data for audits and tax reporting. Covers Regnskab Basis CSV export, SAF-T export in DK 1.0 or DK 2.1, and the Danish standard chart of accounts mapping that both exports rely on.

Path: [Business functionality](../../../business-functionality.md) > [Local functionality](../../local-functionality.md) > [Denmark](../denmark.md) > Auditing · tier official · system localization · narrative **unreviewed** (model text not yet checked)

## Overview

This section describes the Danish local functionality for handing accounting data to auditors and tax authorities. There are two export routes: Regnskab Basis CSV files, produced with the Audit File Export app, and the Standard Audit File for Tax (SAF-T) in versions DK 1.0 or DK 2.1.

Both exports depend on the Danish standard chart of accounts. G/L accounts must be mapped to it, and the SAF-T export also needs VAT posting setup mapped to tax codes. Start with the standard chart of accounts page, then move to the export page for the format you need.

The SAF-T export runs data validation checks before export, covering VAT posting, G/L accounts, source codes and bank account information. The Regnskab Basis export works by period and calculates the income statement and balance sheet.

## Key points

- Regnskab Basis export produces CSV files that follow Danish bookkeeping requirements, using the Audit File Export app.
- Regnskab Basis export is period-based and includes income statement and balance sheet calculation.
- SAF-T export is available in versions DK 1.0 and DK 2.1.
- SAF-T export validates VAT posting, G/L accounts, source codes and bank account information.
- SAF-T export covers CVR number export and tax code mapping.
- The Danish standard chart of accounts (Standard Account 2025) is required, and G/L accounts are mapped to it.
- VAT posting setup for SAF-T is described on the standard chart of accounts page.

## Learn pages

- [Export accounting data to Regnskab Basis in Denmark](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Denmark/how-to-use-regnskabbasis-export): This article describes how to upload a comma-separated values (CSV) file that contains accounting data to Regnskab Basis in Denmark.
  - In the observatory: [Page 13687 "RB Accounting File"](../../../../../objects/page/13687.md)
- [Export files in the SAF-T audit file format in Denmark](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Denmark/how-to-use-saft-audit-files-export): This article explains how to export all required data according to the SAF-T format in Denmark.
  - In the observatory: [Page 472 "VAT Posting Setup"](../../../../../objects/page/472.md)
- [Standard chart of accounts in Denmark](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Denmark/how-to-set-up-standard-coa): This article explains how to set up a standard chart of accounts in Denmark.
  - In the observatory: [Page 16 "Chart of Accounts"](../../../../../objects/page/16.md)

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 5260 "G/L Account Mapping"](../../../../../objects/page/5260.md) · on [Table 5260 "G/L Account Mapping Header"](../../../../../objects/table/5260.md)
- [Page 5264 "Audit File Export Setup"](../../../../../objects/page/5264.md) · on [Table 5264 "Audit File Export Setup"](../../../../../objects/table/5264.md)
- [Page 5266 "Audit File Export Documents"](../../../../../objects/page/5266.md) · on [Table 5265 "Audit File Export Header"](../../../../../objects/table/5265.md)
- [Page 5267 "Audit File Export Doc. Card"](../../../../../objects/page/5267.md) · captioned "Audit File Export Document" · on [Table 5265 "Audit File Export Header"](../../../../../objects/table/5265.md)
- [Page 5270 "Audit File Export Format Setup"](../../../../../objects/page/5270.md) · on [Table 5268 "Audit File Export Format Setup"](../../../../../objects/table/5268.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
