---
id: topic/business-central/business-functionality/local-functionality/belgium/vat
type: topic
title: VAT
summary: Belgian VAT and Intrastat functionality in Business Central covers VAT declarations, annual listings, VIES and EC sales reports, non-deductible VAT, manual VAT corrections, and Intrastat setup, verification and export. It answers setup and reporting questions for the Belgian version.
tier: official
language: en
system: finance
review:
  state: reviewed
  by: opus
  at: "2026-10-24T00:55:10.145Z"
  flags: []
generated:
  at: "2026-12-20T00:41:26.908Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 6719832b7f46d07f463114d5292d0864ec29bd59611dc33271f4b9473050eded
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/belgian-intrastat-reporting
    title: Belgian Intrastat Reporting
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/belgian-vat
    title: Belgian VAT
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-export-intrastat-third-party-declararations
    title: Export intrastat third-party declarations [BE]
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-make-manual-corrections-to-vat
    title: How to Make Manual Corrections to VAT [BE]
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-print-periodic-vat-reports
    title: How to print periodic VAT reports [BE]
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-set-up-intrastat-establishment-numbers
    title: How to Set Up Intrastat Establishment Numbers [BE]
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-set-up-non-deductible-vat
    title: How to set up Non-Deductible VAT [BE]
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-set-up-belgian-tariff-numbers
    title: Set Up Belgian Tariff Numbers [BE]
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-set-up-declaration-types
    title: Set up declaration types [BE]
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-print-the-intrastat-form-report
    title: Verify the Intrastat Report Before Export [BE]
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/belgian-intrastat-reporting
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/belgian-vat
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-export-intrastat-third-party-declararations
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-make-manual-corrections-to-vat
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-print-periodic-vat-reports
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-set-up-intrastat-establishment-numbers
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-set-up-non-deductible-vat
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-set-up-belgian-tariff-numbers
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-set-up-declaration-types
    - https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-print-the-intrastat-form-report
  objects:
    - object/page/310
  features: []
  topics:
    - topic/business-central/business-functionality/local-functionality/belgium
  localizations: []
  videos: []
  posts: []
  guidelines: []
  changes:
    - change/bcapps/12635
    - change/bcapps/13315
    - change/bcapps/13481
    - change/bcapps/13484
learn_toc_path:
  - Business functionality
  - Local functionality
  - Belgium
  - VAT
toc_file: business-central/TOC.md
parent: topic/business-central/business-functionality/local-functionality/belgium
children: []
coverage:
  learn: 10
  code: 1
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 310
  - 11300
  - 11301
  - 11303
  - 11306
  - 11307
  - 11308
member_hash: 3a1a928a59a8dd75ec8bdbcb5bbf65cd69941fc4be033b29862d7509e4ad17e7
narrative: generated
---

# VAT

> Belgian VAT and Intrastat functionality in Business Central covers VAT declarations, annual listings, VIES and EC sales reports, non-deductible VAT, manual VAT corrections, and Intrastat setup, verification and export. It answers setup and reporting questions for the Belgian version.

Path: [Business functionality](../../../business-functionality.md) > [Local functionality](../../local-functionality.md) > [Belgium](../belgium.md) > VAT · tier official · system finance · narrative reviewed (checked by Opus)

## Overview

This section covers the Belgian localization for VAT and Intrastat. The VAT side includes the overview of Belgian VAT (monthly or quarterly declarations, annual listing, EC sales list, multiple VAT registration numbers), printing periodic VAT reports, setting up non-deductible VAT, and making manual VAT corrections that do not affect general ledger entries.

The Intrastat side starts with the Belgian Intrastat Reporting overview (simplified or extended declarations, VIES, export to the OneGate portal). Setup pages cover declaration types, establishment numbers and tariff numbers. Then you verify the Intrastat Report with the Checklist Report action and export it, including third-party declarations.

Start with Belgian VAT or Belgian Intrastat Reporting for the overview, then use the "How to" and setup pages for the specific task.

## Key points

- Belgian VAT supports monthly/quarterly VAT declarations, VAT annual listing, EC sales list report and multiple VAT registration numbers.
- Periodic VAT reports are printed with the Form/Intervat Declaration and related reports, including VAT-VIES listing, prepayment handling and correction declarations.
- Non-deductible VAT is set up with the % Non deductible VAT field on general ledger accounts to calculate partial VAT deduction.
- Manual VAT corrections adjust posted VAT entries without changing general ledger entries, for example to fix vendor invoice calculation errors.
- Intrastat declaration type (simplified or extended) is chosen in General Ledger Setup based on goods shipment amounts.
- The Intrastat Establishment No. is entered on the Company Information page and printed on declarations.
- Belgian tariff numbers are eight digits and involve conversion factor, unit of measure and weight mandatory settings.
- Before export, the Intrastat Report's Checklist Report action and Error Messages FactBox reveal missing information; third-party declarations are exported with Create File and Export Parameters.

## Learn pages

- [Belgian Intrastat Reporting](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/belgian-intrastat-reporting): Companies in the European Union (EU) must report trade within the EU via Intrastat reporting or VAT Information Exchange System.
- [Belgian VAT](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/belgian-vat): Belgian enhancements of the VAT reporting feature enable you to easily print VAT transaction details.
- [Export intrastat third-party declarations [BE]](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-export-intrastat-third-party-declararations): In Belgium, an external person or company must fill out the Intrastat declaration.
  - In the observatory: [Page 4811 "Intrastat Report List"](../../../../../objects/page/4811.md), [Page 4812 "Intrastat Report"](../../../../../objects/page/4812.md)
- [How to Make Manual Corrections to VAT [BE]](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-make-manual-corrections-to-vat): You can make corrections to posted VAT entries without posting the correction into the VAT or general ledger entries.
  - In the observatory: [Page 11303 "Manual VAT Correction List (BE)"](../../../../../objects/page/11303-be.md), [Page 474 "VAT Statement Preview"](../../../../../objects/page/474.md), [Report 11311 "VAT Statement Summary (BE)"](../../../../../objects/report/11311-be.md), [Report 12 "VAT Statement"](../../../../../objects/report/12.md)
- [How to print periodic VAT reports [BE]](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-print-periodic-vat-reports): The VAT reporting feature lets you print VAT transaction details. You must send three VAT reports to the Belgian tax authorities.
- [How to Set Up Intrastat Establishment Numbers [BE]](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-set-up-intrastat-establishment-numbers): Learn how to set up the Intrastat establishment number, a company identification number used in the Intrastat declaration.
  - In the observatory: [Page 1 "Company Information"](../../../../../objects/page/1.md)
- [How to set up Non-Deductible VAT [BE]](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-set-up-non-deductible-vat): Learn how to calculate VAT amounts for specific expense types that can be partially declared as VAT.
  - In the observatory: [Page 16 "Chart of Accounts"](../../../../../objects/page/16.md), [Page 17 "G/L Account Card"](../../../../../objects/page/17.md)
- [Set Up Belgian Tariff Numbers [BE]](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-set-up-belgian-tariff-numbers): Learn how to set up eight-digit Belgian tariff numbers for compliance with customs and tax regulations.
- [Set up declaration types [BE]](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-set-up-declaration-types): Learn how to set up simplified and extended declaration types in the Belgian version of Business Central.
  - In the observatory: [Table 98 "General Ledger Setup"](../../../../../objects/table/98.md)
- [Verify the Intrastat Report Before Export [BE]](https://learn.microsoft.com/dynamics365/business-central/LocalFunctionality/Belgium/how-to-print-the-intrastat-form-report): Learn how to verify the Belgian Intrastat report with the Checklist Report action before you export and submit your monthly declaration.
  - In the observatory: [Page 4811 "Intrastat Report List"](../../../../../objects/page/4811.md), [Page 4812 "Intrastat Report"](../../../../../objects/page/4812.md)

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#12635 Retire XML DOM Management from BE INTERVAT VAT reports](../../../../../changes/bcapps/12635.md) (code change): "Belgian INTERVAT VAT reports migrate from DotNet XML to native AL"
- [#13315 [Main]Incorrect Country/Region Code in VAT Entry after applying Alternative Customer VAT Registration on a Sales Invoice in the Belgian version.](../../../../../changes/bcapps/13315.md) (code change): "VAT Entry country/region code is now correctly assigned when applying alternative customer VAT registration on Belgian sales invoices"
- [#13481 [Master]-[BE] Intervat XML Report 11307 Does Not Include Non-Deductible VAT Amount Reflected in VAT Statement Preview](../../../../../changes/bcapps/13481.md) (code change): "Intervat XML report now correctly includes non-deductible VAT amounts"
- [#13484 [29.X]-[BE] Intervat XML Report 11307 Does Not Include Non-Deductible VAT Amount Reflected in VAT Statement Preview](../../../../../changes/bcapps/13484.md) (code change): "Intervat XML Report 11307 now correctly includes non-deductible VAT amounts"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 310 "Tariff Numbers"](../../../../../objects/page/310.md) · on [Table 260 "Tariff Number"](../../../../../objects/table/260.md)

Learn also names 6 objects with no object page: page/11300, page/11301, page/11303, page/11306, page/11307, page/11308.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
