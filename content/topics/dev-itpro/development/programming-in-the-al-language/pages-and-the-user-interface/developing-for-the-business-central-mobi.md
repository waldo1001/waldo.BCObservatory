---
id: topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/developing-for-the-business-central-mobi
type: topic
title: Developing for the Business Central mobile app
summary: Developing for the Business Central mobile app (tablet and phone) using AL. It answers questions about choosing a mobile strategy, designing pages for small screens, known page limitations, barcode scanning, building a tablet Role Center, and testing the clients in a browser.
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-10T01:08:29.588Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: bf47bfbe6322f88ae7cd33b25d4bf6c06ff5d5b849d6bdb9e59abad946769bc2
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-mobile-app-barcode-scanning
    title: Barcode scanning in mobile app
    date: "2024-03-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-introducing-business-central-mobile-app
    title: Business Central Mobile App Development Overview
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-deciding-on-tablet-and-phone-strategy
    title: Deciding on Your Tablet and Phone Strategy
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-designing-different-screen-sizes-tablet-and-phone
    title: Designing for Different Screen Sizes on Tablet and Phone
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-walkthrough-developing-sales-rep-rolecenter-business-central-tablet-client
    title: Develop a Sales Rep Role Center for the Tablet Client
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-differences-and-limitations-developing-pages-business-central-mobile-app
    title: Differences and Limitations for Mobile App Page Development
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-getting-started-developing-business-central-mobile-app
    title: Get started developing for the Dynamics 365 Business Central mobile app
    date: "2024-03-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-opening-business-central-tablet-or-phone-client-from-browser
    title: Opening the Tablet or Phone Client from a Browser
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-mobile-app-barcode-scanning
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-introducing-business-central-mobile-app
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-deciding-on-tablet-and-phone-strategy
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-designing-different-screen-sizes-tablet-and-phone
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-walkthrough-developing-sales-rep-rolecenter-business-central-tablet-client
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-differences-and-limitations-developing-pages-business-central-mobile-app
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-getting-started-developing-business-central-mobile-app
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-opening-business-central-tablet-or-phone-client-from-browser
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface
  localizations: []
  videos:
    - video/KYsrBoHVA70
    - video/W2yhU8eXT5w
  posts: []
  guidelines: []
learn_toc_path:
  - Development
  - Programming in the AL language
  - Pages and the user interface
  - Developing for the Business Central mobile app
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface
children: []
coverage:
  learn: 8
  code: 0
  video: 2
  blog: 0
  guideline: 0
bc_forms: []
member_hash: 632e6d5a7cdc3332b868f6bf686faacdc1167512a291e4bfb5543bce5acc2c6d
narrative: generated
---

# Developing for the Business Central mobile app

> Developing for the Business Central mobile app (tablet and phone) using AL. It answers questions about choosing a mobile strategy, designing pages for small screens, known page limitations, barcode scanning, building a tablet Role Center, and testing the clients in a browser.

Path: [Development](../../../development.md) > [Programming in the AL language](../../programming-in-the-al-language.md) > [Pages and the user interface](../pages-and-the-user-interface.md) > Developing for the Business Central mobile app · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

Mobile development for Business Central uses the same AL framework as other extensions, with extra care for smaller screens, touch input and focused tasks. The section starts with an overview and a "get started" page, then covers the strategy choice: build on the native tablet and phone clients with AL, use the Power Apps connector, or build custom apps on OData or SOAP web services.

Design pages cover screen-size guidance (layout constraints, element counts per page type, activity tiles, list columns) and a list of differences and limits compared with the web client. Practical pages show how to open the tablet or phone client in a browser for testing, and how to build a sales rep Role Center for the tablet client.

Start with the overview and strategy pages to decide on an approach. Then read the screen-size and limitations pages before designing pages. Use the barcode scanning page when a scenario needs camera or dedicated scanner input.

## Key points

- Three approaches: AL-based native tablet and phone clients, the Power Apps connector, or custom apps over OData/SOAP web services.
- Mobile authentication is planned through Microsoft Entra; the app is installed from the App Store and Google Play.
- Mobile page limits: no multiple selection, no FactBoxes on lists, no advanced filters, restricted action visibility, and no worksheets.
- Screen-size guidance covers layout constraints, element counts per page type, activity tiles and list columns; test with Edge DevTools device emulation.
- The tablet or phone client can be opened in a browser by URL parameters (company, page, report, profile) for design-time testing only, not as a supported production scenario.
- Barcode scanning works via the device camera or dedicated Android scanners, using a UI button or programmatically through control add-in APIs (noted for 2023 release wave 2 and 2024 release wave 1, versions 23.0 and 24).
- The sales rep Role Center walkthrough builds a tablet Role Center from existing page parts and actions, with activities and customer favorites (Business Central 2026 release wave 2, version 29).

## Learn pages

- [Barcode scanning in mobile app](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-mobile-app-barcode-scanning): Learn how to add bar code scanning capability to the Business Central mobile app.
  - In the observatory: [Enum 8761 "BarcodeFailure"](../../../../../objects/enum/8761.md)
- [Business Central Mobile App Development Overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-introducing-business-central-mobile-app): Learn how to design Business Central mobile experiences for phones and tablets, choose suitable tasks, and plan page layouts and authentication.
- [Deciding on Your Tablet and Phone Strategy](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-deciding-on-tablet-and-phone-strategy): Compare the options for delivering a Business Central mobile experience, including extending the tablet and phone clients, Power Apps, and connected apps.
- [Designing for Different Screen Sizes on Tablet and Phone](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-designing-different-screen-sizes-tablet-and-phone): Optimize your Business Central app design for various screen sizes. Learn best practices for tablet and phone clients, and how to test using a browser.
- [Develop a Sales Rep Role Center for the Tablet Client](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-walkthrough-developing-sales-rep-rolecenter-business-central-tablet-client): Build a sales representative's role center for the Business Central tablet client with existing page parts, quote actions, and profile setup.
  - In the observatory: [Page 1310 "O365 Activities"](../../../../../objects/page/1310.md), [Page 1392 "Help And Chart Wrapper"](../../../../../objects/page/1392.md), [Page 1393 "Trial Balance"](../../../../../objects/page/1393.md), [Page 22 "Customer List"](../../../../../objects/page/22.md), [Page 31 "Item List"](../../../../../objects/page/31.md), [Page 41 "Sales Quote"](../../../../../objects/page/41.md)
- [Differences and Limitations for Mobile App Page Development](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-differences-and-limitations-developing-pages-business-central-mobile-app): Learn about the differences and limitations to consider when you develop pages for the Business Central mobile app on tablets and phones.
- [Get started developing for the Dynamics 365 Business Central mobile app](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-getting-started-developing-business-central-mobile-app): Learn how to develop for the Dynamics 365 Business Central Mobile App with this comprehensive guide. Includes design tips, best practices, and deployment steps.
- [Opening the Tablet or Phone Client from a Browser](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-opening-business-central-tablet-or-phone-client-from-browser): Learn how to open the Business Central tablet or phone client in a browser, so that you can test your solution on different form factors during design.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [What's New: Business Central Mobile Apps Featuring Brand New Barcode Scanning Capabilities (2023)](../../../../../videos/KYsrBoHVA70.md) (video): "Business Central Mobile Apps Featuring Brand New Barcode Scanning Capabilities"
- [What's new: Business Central Mobile App and Barcode Scanning (2024 release wave 1)](../../../../../videos/W2yhU8eXT5w.md) (video): "Worksheet pages on mobile phones; Native barcode scanning on SaaS; Camera barcode scanning"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
