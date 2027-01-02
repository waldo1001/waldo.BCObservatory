---
id: topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface
type: topic
title: Pages and the user interface
summary: "Pages and the user interface in Business Central AL development: designing pages, actions, views, role centers, profiles, deep links and mobile app pages, plus page inspection, control add-in styling and role-based customization. It answers how-to questions on building, laying out, extending and tailoring the client UI."
tier: official
language: en
system: development
review:
  state: reviewed
  by: opus
  at: "2026-12-11T01:08:02.861Z"
  flags: []
generated:
  at: "2027-01-02T00:33:12.258Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 4c486944c37f02c3aeca03146bc0d18e685d26315e216f3057a342ec4d268793
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-action-bar-improvements
    title: Action bar improvements
    date: "2025-05-15"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-actions-user-interface
    title: Actions in the user interface
    date: "2025-01-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-adding-a-factbox-to-page
    title: Add FactBoxes to Business Central Pages
    date: "2026-10-06"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-adding-menus-to-navigation-pane
    title: Add Menus to Role Center Navigation
    date: "2026-11-05"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-menusuite-functionality
    title: Add pages and reports to Tell me
    date: "2025-05-15"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-adding-tooltips
    title: Add Tooltips to Table and Page Fields
    date: "2026-10-06"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-adding-actions-to-a-page
    title: Adding actions to a page
    date: "2025-11-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-arrange-fields-in-rows-and-columns-using-fixedlayout-control
    title: Arrange Fields in Rows and Columns Using a Fixed Control
    date: "2026-10-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-arrange-fields-in-rows-and-columns-using-gridlayout-control
    title: Arrange Fields Using Grid Control
    date: "2026-10-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-mobile-app-barcode-scanning
    title: Barcode scanning in mobile app
    date: "2024-03-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-promoted-actions-behavioral-changes
    title: Behavioral Changes for Promoted Actions
    date: "2022-10-01"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-types-and-layouts
    title: Business Central Page Types and Layouts
    date: "2026-11-05"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-designing-cardparts
    title: CardPart Pages in Business Central
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-common-promoted-action-groups
    title: Common Promoted Action Groups
    date: "2022-11-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-control-addin-style
    title: Control Add-in Style Guide for Business Central
    date: "2026-10-29"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-create-role-center-headline
    title: Create a Role Center headline
    date: "2024-09-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-adding-filter-tokens
    title: Create Custom Filter Tokens in Business Central
    date: "2026-10-06"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-cues-action-tiles
    title: Creating and Customizing Business Central Cues
    date: "2024-07-03"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-designing-navigate-pages
    title: Designing Assisted Setup Guides
    date: "2025-10-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-designing-card-pages
    title: Designing Card Pages in Business Central
    date: "2026-11-05"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-designing-list-pages
    title: Designing List Pages for Business Central
    date: "2026-11-05"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-design-profiles
    title: Designing Profiles in Business Central
    date: "2026-11-05"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-designing-user-interfaces
    title: Designing the User Interface in Business Central
    date: "2026-11-05"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-lists-as-tiles
    title: Display Data as Tiles
    date: "2025-05-12"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-power-bi-report-parts
    title: Embed Power BI reports in pages
    date: "2025-05-12"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-prompt-error-handling
    title: Error handling in prompt dialogs
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-analysis-view-package
    title: Export and Package Analysis Views
    date: "2026-10-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-arranging-fields-on-fasttab
    title: FastTab Field Arrangement in Business Central
    date: "2026-10-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-field-groups
    title: Field groups
    date: "2025-12-25"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-format-field-data
    title: Formatting the data in a field
    date: "2026-07-03"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/onboarding-checklist
    title: Get Users Started with the Checklist
    date: "2025-01-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-indented-hierarchy-lists
    title: Indented Hierarchy Lists in Business Central
    date: "2026-12-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-inspecting-pages
    title: Inspecting pages
    date: "2026-09-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-link-to-mobile-app
    title: Link to the Business Central Mobile App
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-control-addin-style
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-designing-user-interfaces
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-inspecting-pages
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-role-customization
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language
    - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/role-centers
    - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/pages
    - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/actions
    - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/views
    - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/profiles
    - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/creating-deep-links
    - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/developing-for-the-business-central-mobi
  localizations: []
  videos: []
  posts:
    - post/demiliani-com/12498
    - post/dvlprlife-com/https-www-dvlprlife-com-2026-06-weekly-review-business-central-al-development-june-21-27-2026--a323467e2a
    - post/gerardorenteria-blog/12961
    - post/miljan-rs/866
    - post/nataliekarolak-com/3494
    - post/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-9167085598395012736--e9edbb4eee
    - post/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-49-page-scripting-and-ai--52c2f18ee7
    - post/thatnavguy-com/https-thatnavguy-com-blog-2026-bc-friday-tips-71-blankzero-property--af92693663
    - post/yzhums-com/61902
    - post/yzhums-com/63942
    - post/yzhums-com/66037
    - post/yzhums-com/67310
    - post/yzhums-com/67552
    - post/yzhums-com/68077
    - post/yzhums-com/74975
    - post/yzhums-com/75073
  guidelines: []
  changes:
    - change/bcapps/10247
    - change/bcapps/12339
    - change/bcapps/9038
    - change/bcapps/9181
    - change/bcapps/9896
    - change/bcquality/214
learn_toc_path:
  - Development
  - Programming in the AL language
  - Pages and the user interface
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language
children:
  - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/role-centers
  - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/pages
  - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/actions
  - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/views
  - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/profiles
  - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/creating-deep-links
  - topic/dev-itpro/development/programming-in-the-al-language/pages-and-the-user-interface/developing-for-the-business-central-mobi
coverage:
  learn: 69
  code: 0
  video: 0
  blog: 16
  guideline: 0
bc_forms: []
member_hash: 4b85c5a961bfa013683b351bf15cdd48537c4ed457c3eb55957b8da3fe6729b7
narrative: generated
---

# Pages and the user interface

> Pages and the user interface in Business Central AL development: designing pages, actions, views, role centers, profiles, deep links and mobile app pages, plus page inspection, control add-in styling and role-based customization. It answers how-to questions on building, laying out, extending and tailoring the client UI.

Path: [Development](../../development.md) > [Programming in the AL language](../programming-in-the-al-language.md) > Pages and the user interface · tier official · system development · narrative reviewed (checked by Opus)

## Overview

This section covers everything a developer needs to build the Business Central user interface in AL. The landing pages give the big picture: a guide to designing the user interface (page types, components, layout, role centers, actions, views, queries and profiles) and a description of role-based customization, which explains the layers at which the UI can be tailored: role centers, page extensions, profiles with page customizations, and personalization by the user.

The subtopics go into each building block. Pages covers page objects, extensions, page types, layout controls, FactBoxes and user assistance. Actions covers the action bar and promotion rules. Views, Role centers and Profiles cover alternative list layouts, role-specific home pages and per-role tailoring. Deep links and the mobile app subtopic cover URLs that open specific objects and how to design for tablet and phone.

Two own pages help with day-to-day work: Inspecting pages (Page Inspection in the web client) shows page structure, data sources, extensions and filters without reading code, and the Control Add-in Style Guide gives colors, fonts and sizes so add-ins match the client. A good start is the UI design page, then Pages and Actions.

## Key points

- Designing the User Interface page introduces page types, layouts, role centers, actions, views, queries and profiles (marked version 23).
- Role-based customization works in layers: role centers, page extensions, profiles with page customizations, and individual personalization.
- Pages subtopic (33 pages) covers Card, List, Document, RoleCenter, parts, NavigatePage, PromptDialog and ConfigurationDialog page types, plus FactBoxes and tiles.
- Actions subtopic covers the action bar, split buttons, Home tab, actionref syntax, promoted groups and prompt actions for Copilot.
- Views define alternative filtering, sorting and layout for list pages, and legacy Role Center views can be migrated to modern list views.
- Profiles can be defined in AL (profile, profile extension, page customization objects) or in the web client without code.
- Page Inspection (2023 release wave 2) shows page structure, source table fields, extensions and filters for debugging.
- Deep links use web client URLs or ms-businesscentral links with parameters such as company, profile, mode and filters; the mobile subtopic covers small-screen design, barcode scanning and tablet Role Centers.

## Subtopics

- [Role centers](pages-and-the-user-interface/role-centers.md) (6 pages)
- [Pages](pages-and-the-user-interface/pages.md) (33 pages)
- [Actions](pages-and-the-user-interface/actions.md) (10 pages)
- [Views](pages-and-the-user-interface/views.md) (3 pages)
- [Profiles](pages-and-the-user-interface/profiles.md) (4 pages)
- [Creating deep links](pages-and-the-user-interface/creating-deep-links.md) (2 pages)
- [Developing for the Business Central mobile app](pages-and-the-user-interface/developing-for-the-business-central-mobi.md) (8 pages)

## More Learn pages

- [Control Add-in Style Guide for Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-control-addin-style): Style control add-ins for Dynamics 365 Business Central with CSS. Choose colors and fonts, and build readable controls with keyboard access.
- [Designing the User Interface in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-designing-user-interfaces): Learn how to design Business Central user interfaces with role centers, pages, actions, views, queries, profiles, and discoverability features.
- [Inspecting pages](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-inspecting-pages): Learn about the structure of a page and its' underlying data.
- [Role-Based Customization in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-role-customization): Understand Business Central customization layers so that you can choose role centers, page extensions, profiles, or personalization for users.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10247 [SOA] Show Cc recipients on email messages](../../../../changes/bcapps/10247.md) (code change): "Sales Order Agent email cards now display Cc recipients in a read-only field"
- [#12339 [Fabric] adding reset button for a table](../../../../changes/bcapps/12339.md) (code change): "Adds a reset action for an individual table on the Fabric Platform Tables page"
- [#9038 [master][Bug]: Page 615 "IC Inbox Transactions".RunInboxTransactions](../../../../changes/bcapps/9038.md) (code change): "IsFoundationEnabled check replaced by IsBasicOnlyEnabled in RunInboxTransactions"
- [#9181 Filter the source record before FindFirst in Prices Overview caption](../../../../changes/bcapps/9181.md) (code change): "Prices Overview page now correctly displays captions"
- [#9896 Rename PBI embedded pages](../../../../changes/bcapps/9896.md) (code change): "Embedded Power BI report pages in the Power BI Reports"
- [#214 UI knowledge: notification recall needs a known Id; open mixed-type documents through Page Management](../../../../changes/bcquality/214.md) (code change): "UI design guidance articles added to help developers properly manage notifications"
- [Dynamics 365 Business Central: introducing the new MaskedType enum field-level property.](../../../../posts/demiliani-com/12498.md) (community post): "MaskType enum property for table fields. Setting it to Concealed hides the field"
- [Weekly Review: Business Central AL Development – June 21–27, 2026](../../../../posts/dvlprlife-com/https-www-dvlprlife-com-2026-06-weekly-review-business-central-al-development-june-21-27-2026--a323467e2a.md) (community post): "Dynamic editability can be controlled via Boolean variables bound to field properties"
- [🕐 Remember When Lists Could Sort By Any Key? 🔄](../../../../posts/gerardorenteria-blog/12961.md) (community post): "a solution to sort Business Central list pages by any predefined table key"
- [Simple Text Editor for Business Central](../../../../posts/miljan-rs/866.md) (community post): "modal dialog for BLOB field text storage. Minimal design"
- [How to write good tooltips as a BC developer](../../../../posts/nataliekarolak-com/3494.md) (community post): "write good tooltips as a BC developer"
- [Business Central ToolTip and ToolTipML Properties Are Now Available on Pages](../../../../posts/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-9167085598395012736--e9edbb4eee.md) (community post): "ToolTip and ToolTipML properties directly on page objects"
- [BC Friday Tips #49 Page Scripting and AI](../../../../posts/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-49-page-scripting-and-ai--52c2f18ee7.md) (community post): "Page Scripting records and replays user actions in Business Central"
- [BC Friday Tips #71 BlankZero Property](../../../../posts/thatnavguy-com/https-thatnavguy-com-blog-2026-bc-friday-tips-71-blankzero-property--af92693663.md) (community post): "BlankZero property controls whether numeric fields display 0 or remain empty"
- [Dynamics 365 Business Central: Why are customer pictures round and item pictures square?](../../../../posts/yzhums-com/61902.md) (community post): "ExtendedDatatype property set to Person for customer images, which the client renders"
- [Dynamics 365 Business Central: How to preview Word (.docx) in web client without downloading (No control add-in and APIs)](../../../../posts/yzhums-com/63942.md) (community post): "preview Word (.docx) files in Business Central 2025 without downloading custom preview page"
- [Dynamics 365 Business Central: Can we edit data directly in FactBox?](../../../../posts/yzhums-com/66037.md) (community post): "FactBoxes cannot be directly edited as they are display-only areas"
- [Business Central 2025 wave 2 (BC27): Hide Copilot summaries (Summary System Part Support)](../../../../posts/yzhums-com/67310.md) (community post): "Developers can hide it via modify(DefaultSummaryPart) in a page extension or declare it explicitly as a systempart"
- [Dynamics 365 Business Central: How to quickly get User Experience/Experience Tier (Essential or Premium) in AL](../../../../posts/yzhums-com/67552.md) (community post): "Retrieving the user experience tier (Essential or Premium) in Business Central AL code using the Application Area Management"
- [Business Central 2025 wave 2 (BC27): Support for new ExtendedDataType value: Document (display/preview a PDF as a portrait image in FactBox)](../../../../posts/yzhums-com/68077.md) (community post): "ExtendedDataType value called Document for Media and MediaSet fields, enabling portrait-oriented content like PDFs to be displayed"
- [Dynamics 365 Business Central: Add a calculator to the sales order page](../../../../posts/yzhums-com/74975.md) (community post): "Control add-ins are inserted into pages using the usercontrol keyword"
- [Dynamics 365 Business Central: How to add a Signature Pad to the Sales Order page (Capture and Save Customer Signatures)](../../../../posts/yzhums-com/75073.md) (community post): "Adding a signature pad to the Sales Order page in Business Central using control add-in objects"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
