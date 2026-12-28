---
id: app/payablesagentdevelopmenttools
type: app
title: PayablesAgentDevelopmentTools
summary: "PayablesAgentDevelopmentTools (Microsoft.Agent): 74 objects in BC30 (36 codeunits, 10 interfaces, 9 enums, 8 table extensions, 6 pages, ...); no Learn hub documents its objects yet."
tier: official
language: en
tags:
  - first-party app
  - copilot
system: copilot
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-28T00:57:57.109Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: d09f6272abad2c2da7947a3050d19f0502e4135ace28560baeefd9df42bbb56e
evidence:
  - kind: code
    url: https://github.com/microsoft/BCApps/tree/37d70ff7fcd5cb420af4847fde981b3b84c10fcf/src/Apps/W1/PayablesAgentDevelopmentTools/app
    title: src/Apps/W1/PayablesAgentDevelopmentTools/app (main)
    date: null
    commit: 37d70ff7fcd5cb420af4847fde981b3b84c10fcf
    t: null
    quote: null
links:
  learn: []
  objects:
    - object/table/133300
    - object/table/133301
    - object/table/133302
    - object/table/133303
    - object/tableextension/133300
    - object/tableextension/133301
    - object/tableextension/133302
    - object/tableextension/133303
    - object/tableextension/133304
    - object/tableextension/133305
    - object/tableextension/133306
    - object/tableextension/133307
    - object/page/133300
    - object/page/133301
    - object/page/133302
    - object/page/133303
    - object/page/133304
    - object/page/133305
    - object/report/133300
    - object/codeunit/133300
    - object/codeunit/133301
    - object/codeunit/133302
    - object/codeunit/133303
    - object/codeunit/133306
    - object/codeunit/133307
    - object/codeunit/133309
    - object/codeunit/133310
    - object/codeunit/133311
    - object/codeunit/133312
    - object/codeunit/133313
    - object/codeunit/133314
    - object/codeunit/133315
    - object/codeunit/133316
    - object/codeunit/133317
    - object/codeunit/133318
    - object/codeunit/133319
    - object/codeunit/133320
    - object/codeunit/133330
    - object/codeunit/133331
    - object/codeunit/133332
    - object/codeunit/133340
    - object/codeunit/133341
    - object/codeunit/133342
    - object/codeunit/133350
    - object/codeunit/133351
    - object/codeunit/133352
    - object/codeunit/133360
    - object/codeunit/133361
    - object/codeunit/133362
    - object/codeunit/133370
    - object/codeunit/133371
    - object/codeunit/133372
    - object/codeunit/133380
    - object/codeunit/133381
    - object/codeunit/133382
    - object/enum/133300
    - object/enum/133301
    - object/enum/133302
    - object/enum/133330
    - object/enum/133340
    - object/enum/133350
    - object/enum/133360
    - object/enum/133370
    - object/enum/133380
    - object/interface/padev-controlled-fixture
    - object/interface/padev-credit-memo-variant
    - object/interface/padev-fixture-kind
    - object/interface/padev-invoice-no-order-variant
    - object/interface/padev-new-vendor-variant
    - object/interface/padev-order-match-variant
    - object/interface/padev-run-side-effect
    - object/interface/padev-scenario
    - object/interface/padev-service-history-variant
    - object/interface/padev-utility-bill-variant
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
app: PayablesAgentDevelopmentTools
namespace_root: Microsoft.Agent
present_in:
  - "30"
counts:
  objects: 74
  by_type:
    codeunit: 36
    interface: 10
    enum: 9
    tableextension: 8
    page: 6
    table: 4
    report: 1
  hubs: 0
  videos: 0
  posts: 0
---

# PayablesAgentDevelopmentTools

> PayablesAgentDevelopmentTools (Microsoft.Agent): 74 objects in BC30 (36 codeunits, 10 interfaces, 9 enums, 8 table extensions, 6 pages, ...); no Learn hub documents its objects yet.

First-party app · folder `src/Apps/W1/PayablesAgentDevelopmentTools/app` · namespace `Microsoft.Agent` · BC30 · system copilot · facts from the code pillar and the joins, nothing machine-written

## Objects

74 objects, by type.

### Tables (4)

| Id | Name | Caption |
|---|---|---|
| 133300 | [PADev Scenario Variant](../objects/table/133300.md) | Development Scenario Variant |
| 133301 | [PADev Scenario Component](../objects/table/133301.md) | Development Scenario Component |
| 133302 | [PADev Purch. Line Spec](../objects/table/133302.md) | Development Purchase Line Spec |
| 133303 | [PADev Scenario Run](../objects/table/133303.md) | Development Scenario Run |

### Table extensions (8)

| Id | Name | Caption |
|---|---|---|
| 133300 | [PADev Vendor](../objects/tableextension/133300.md) |  |
| 133301 | [PADev Item](../objects/tableextension/133301.md) |  |
| 133302 | [PADev G/L Account](../objects/tableextension/133302.md) |  |
| 133303 | [PADev Purchase Header](../objects/tableextension/133303.md) |  |
| 133304 | [PADev Purch. Rcpt. Header](../objects/tableextension/133304.md) |  |
| 133305 | [PADev Purch. Inv. Header](../objects/tableextension/133305.md) |  |
| 133306 | [PADev Purch. Cr. Memo Hdr.](../objects/tableextension/133306.md) |  |
| 133307 | [PADev Return Shipment Header](../objects/tableextension/133307.md) |  |

### Pages (6)

| Id | Name | Caption |
|---|---|---|
| 133300 | [PADev Scenarios](../objects/page/133300.md) | Payables Agent Development Scenarios |
| 133301 | [PADev Scenario Card](../objects/page/133301.md) | Payables Agent Development Scenario |
| 133302 | [PADev Scenario Components](../objects/page/133302.md) | Composition |
| 133303 | [PADev Variant FactBox](../objects/page/133303.md) | Scenario |
| 133304 | [PADev Scenario Worksheet](../objects/page/133304.md) | Payables Agent Development Worksheet |
| 133305 | [PADev Scenario Runs](../objects/page/133305.md) | Development Scenario Runs |

### Reports (1)

| Id | Name | Caption |
|---|---|---|
| 133300 | [PADev Bulk Create Tasks](../objects/report/133300.md) | Payables Agent Bulk Create Tasks (Development) |

### Codeunits (36)

| Id | Name | Caption |
|---|---|---|
| 133300 | [PADev Scenario Runner](../objects/codeunit/133300.md) |  |
| 133301 | [PADev Scenario Preparation](../objects/codeunit/133301.md) |  |
| 133302 | [PADev Scenario Declarations](../objects/codeunit/133302.md) |  |
| 133303 | [PADev Fixture Key](../objects/codeunit/133303.md) |  |
| 133306 | [PADev Vendor Fixture](../objects/codeunit/133306.md) |  |
| 133307 | [PADev Item Fixture](../objects/codeunit/133307.md) |  |
| 133309 | [PADev Purch. Doc. Side Effect](../objects/codeunit/133309.md) |  |
| 133310 | [PADev Fixture Library](../objects/codeunit/133310.md) |  |
| 133311 | [PADev Scenario Composition](../objects/codeunit/133311.md) |  |
| 133312 | [PADev Scenario Actions](../objects/codeunit/133312.md) |  |
| 133313 | [PADev G/L Account Fixture](../objects/codeunit/133313.md) |  |
| 133314 | [PADev Purch. Order Fixture](../objects/codeunit/133314.md) |  |
| 133315 | [PADev Posted Invoice Fixture](../objects/codeunit/133315.md) |  |
| 133316 | [PADev Purchase Documents](../objects/codeunit/133316.md) |  |
| 133317 | [PADev New Vendor Side Effect](../objects/codeunit/133317.md) |  |
| 133318 | [PADev Agent Version](../objects/codeunit/133318.md) |  |
| 133319 | [PADev Agent Viewer](../objects/codeunit/133319.md) |  |
| 133320 | [PADev Batch Submission](../objects/codeunit/133320.md) |  |
| 133330 | [PADev Invoice No Order](../objects/codeunit/133330.md) |  |
| 133331 | [PADev InvNoOrder Base](../objects/codeunit/133331.md) |  |
| 133332 | [PADev InvNoOrder Other Vendor](../objects/codeunit/133332.md) |  |
| 133340 | [PADev Invoice Service History](../objects/codeunit/133340.md) |  |
| 133341 | [PADev SvcHistory Base](../objects/codeunit/133341.md) |  |
| 133342 | [PADev SvcHistory Reworded](../objects/codeunit/133342.md) |  |
| 133350 | [PADev Invoice New Vendor](../objects/codeunit/133350.md) |  |
| 133351 | [PADev NewVendor Base](../objects/codeunit/133351.md) |  |
| 133352 | [PADev NewVendor Other Vendor](../objects/codeunit/133352.md) |  |
| 133360 | [PADev Invoice Order Match](../objects/codeunit/133360.md) |  |
| 133361 | [PADev OrderMatch Base](../objects/codeunit/133361.md) |  |
| 133362 | [PADev OrderMatch No Reference](../objects/codeunit/133362.md) |  |
| 133370 | [PADev Invoice Utility Bill](../objects/codeunit/133370.md) |  |
| 133371 | [PADev UtilityBill Base](../objects/codeunit/133371.md) |  |
| 133372 | [PADev UtilityBill Telecom](../objects/codeunit/133372.md) |  |
| 133380 | [PADev Credit Memo Applied](../objects/codeunit/133380.md) |  |
| 133381 | [PADev CreditMemo Base](../objects/codeunit/133381.md) |  |
| 133382 | [PADev CreditMemo Price Adj.](../objects/codeunit/133382.md) |  |

### Enums (9)

| Id | Name | Caption |
|---|---|---|
| 133300 | [PADev Scenario](../objects/enum/133300.md) |  |
| 133301 | [PADev Fixture Kind](../objects/enum/133301.md) |  |
| 133302 | [PADev Review Policy](../objects/enum/133302.md) |  |
| 133330 | [PADev Invoice No Order Variant](../objects/enum/133330.md) |  |
| 133340 | [PADev Service History Variant](../objects/enum/133340.md) |  |
| 133350 | [PADev New Vendor Variant](../objects/enum/133350.md) |  |
| 133360 | [PADev Order Match Variant](../objects/enum/133360.md) |  |
| 133370 | [PADev Utility Bill Variant](../objects/enum/133370.md) |  |
| 133380 | [PADev Credit Memo Variant](../objects/enum/133380.md) |  |

### Interfaces (10)

| Id | Name | Caption |
|---|---|---|
|  | [PADev Controlled Fixture](../objects/interface/padev-controlled-fixture.md) |  |
|  | [PADev Credit Memo Variant](../objects/interface/padev-credit-memo-variant.md) |  |
|  | [PADev Fixture Kind](../objects/interface/padev-fixture-kind.md) |  |
|  | [PADev Invoice No Order Variant](../objects/interface/padev-invoice-no-order-variant.md) |  |
|  | [PADev New Vendor Variant](../objects/interface/padev-new-vendor-variant.md) |  |
|  | [PADev Order Match Variant](../objects/interface/padev-order-match-variant.md) |  |
|  | [PADev Run Side Effect](../objects/interface/padev-run-side-effect.md) |  |
|  | [PADev Scenario](../objects/interface/padev-scenario.md) |  |
|  | [PADev Service History Variant](../objects/interface/padev-service-history-variant.md) |  |
|  | [PADev Utility Bill Variant](../objects/interface/padev-utility-bill-variant.md) |  |

Source: [src/Apps/W1/PayablesAgentDevelopmentTools/app](https://github.com/microsoft/BCApps/tree/37d70ff7fcd5cb420af4847fde981b3b84c10fcf/src/Apps/W1/PayablesAgentDevelopmentTools/app); objects from data/code/, hubs from data/index/docs-objects.json through the object pages.
