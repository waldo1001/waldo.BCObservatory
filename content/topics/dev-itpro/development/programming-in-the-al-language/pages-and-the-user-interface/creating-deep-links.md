---
id: topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/creating-deep-links
type: topic
title: Creating deep links
summary: "Deep links in Business Central: how to build web client URLs and ms-businesscentral mobile app links that open specific pages, reports, tables, queries, or records. It answers questions about URL structure and query parameters such as company, profile, mode, and filters."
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
  input_hash: e096c60eedaef92db84385936d770b9ab0052e87470af4459f4af2522ab63277
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-link-to-mobile-app
    title: Link to the Business Central Mobile App
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-web-client-urls
    title: Web client URL
    date: "2024-06-24"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-link-to-mobile-app
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-web-client-urls
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Development
  - Programming in the AL language
  - Pages and the user interface
  - Creating deep links
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface
children: []
coverage:
  learn: 2
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: 4cd62a747b179066bcc501044051abb774612f6514eed7c2961fd92d9a592767
narrative: generated
---

# Creating deep links

> Deep links in Business Central: how to build web client URLs and ms-businesscentral mobile app links that open specific pages, reports, tables, queries, or records. It answers questions about URL structure and query parameters such as company, profile, mode, and filters.

Path: [Development](../../../development.md) > [Programming in the AL language](../../programming-in-the-al-language.md) > [Pages and the user interface](../pages-and-the-user-interface.md) > Creating deep links · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

Deep links let you send users straight to a specific place in Business Central, either in the web client or in the mobile app on a phone or tablet. The section has two pages, one for each target.

The Web client URL page explains how to build URLs that open pages, reports, tables, and queries, with parameters for company, mode, profile, filters, and display options. The mobile app page explains how to build links with the ms-businesscentral scheme, including the hostname, page context, records, filters, profiles, and companies.

Start with the Web client URL page if your users work in a browser. Use the mobile app page if you need to open the app. The two pages use similar ideas (company, page, profile, filters), so what you learn on one carries over to the other.

## Key points

- The web client URL can open pages, reports, tables, and queries.
- Web client URL parameters include company, page, report, table, mode, profile, filters, and display options.
- The mode parameter takes View, Edit, or Create.
- Mobile app links use the ms-businesscentral URI scheme to open the app on phones or tablets.
- Mobile links can specify the hostname, page context, profile, and company.
- Mobile links can identify a record with a bookmark and narrow results by filtering on fields.
- The Web client URL page references 2020 release wave 1 update 16.2.

## Learn pages

- [Link to the Business Central Mobile App](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-link-to-mobile-app): Learn how to construct a URL that opens the Business Central mobile app on a phone or tablet, and distribute the link to your users.
- [Web client URL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-web-client-urls): Learn about the URL for opening the Business Central web client.
  - In the observatory: [Page 9305 "Sales Order List"](../../../../../objects/page/9305.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
