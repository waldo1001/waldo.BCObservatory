---
id: topic/dev-itpro/integration/integrating-business-central-with-office/integrating-with-microsoft-teams
type: topic
title: Integrating with Microsoft Teams
summary: "Developer-focused coverage of Business Central integration with Microsoft Teams: customizing cards and card fields, creating tabs through the Graph API, detecting Teams sessions in AL, and FAQs on link unfurling, licensing and permissions. It answers how-to and extension questions for Teams features."
tier: official
language: en
system: integration
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-24T01:04:48.187Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 1d2bc96c7bc39d34f934f540b3161d4d6ec93f0a3c7c8296873bc2c706ec08bb
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-develop-for-teams-tab-content
    title: Add and remove recommended content for Business Central tabs
    date: "2023-12-22"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-develop-for-teams-tabs
    title: Create Business Central tabs for Teams
    date: "2023-12-28"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-develop-for-teams-cards
    title: Customize Business Central Cards in Microsoft Teams
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-develop-for-teams
    title: Developing for Microsoft Teams Integration
    date: "2022-11-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dev-faq-teams
    title: Frequently asked questions about Microsoft Teams integration with Business Central
    date: "2022-11-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-develop-for-teams-check-session
    title: Get session and environment information relevant to Teams development
    date: "2023-12-19"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-develop-for-teams-cards
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-develop-for-teams
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dev-faq-teams
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-develop-for-teams-check-session
  objects: []
  features: []
  topics:
    - topic/dev-itpro/integration/integrating-business-central-with-office
    - topic/dev-itpro/integration/integrating-business-central-with-office/integrating-with-microsoft-teams/tabs
  localizations: []
  videos:
    - video/_OClSlushOU
  posts:
    - post/yzhums-com/70836
    - post/yzhums-com/72611
  guidelines: []
learn_toc_path:
  - Integration
  - Integrating Business Central with Office apps and Microsoft 365
  - Integrating with Microsoft Teams
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/integration/integrating-business-central-with-office
children:
  - topic/dev-itpro/integration/integrating-business-central-with-office/integrating-with-microsoft-teams/tabs
coverage:
  learn: 6
  code: 0
  video: 1
  blog: 2
  guideline: 0
bc_forms: []
member_hash: 046db4ac1675927d209c40e73faacdc542a406d6ea64db390f462ed3136a9f27
narrative: generated
---

# Integrating with Microsoft Teams

> Developer-focused coverage of Business Central integration with Microsoft Teams: customizing cards and card fields, creating tabs through the Graph API, detecting Teams sessions in AL, and FAQs on link unfurling, licensing and permissions. It answers how-to and extension questions for Teams features.

Path: [Integration](../../integration.md) > [Integrating Business Central with Office apps and Microsoft 365](../integrating-business-central-with-office.md) > Integrating with Microsoft Teams · tier official · system integration · narrative **unreviewed** (model text not yet checked)

## Overview

This section explains how developers extend and adapt the way Business Central data appears in Microsoft Teams. The main building blocks are cards (shown when Business Central links are shared), card details, and tabs that embed Business Central pages in Teams channels and chats.

Start with "Developing for Microsoft Teams Integration" for the overview of cards, tabs, and Teams-specific events. Then go to "Customize Business Central Cards in Microsoft Teams" to define which fields show on a card, either with the Brick field group on tables or with page summary provider events for advanced cases. The Tabs subtopic covers creating tabs programmatically with the Microsoft Graph API and customizing the recommended list pages shown when users configure a tab.

Two pages support the work. The session and environment page shows how to use AL to detect whether a session runs in Teams, check Microsoft 365 licensing, and see if M365 collaboration is enabled, so pages can adapt to the Teams context. The FAQ covers link unfurling, stage view, licensing, and permissions.

## Key points

- Teams integration lets Business Central data appear as cards, card details, and tabs in Teams channels and chats.
- Card fields can be customized with the Brick field group (and DropDown field group) on tables; the card customization page references 2023 release wave 2.
- Advanced card customization uses the OnBeforeGetPageSummary, OnAfterGetSummaryFields, and OnAfterGetPageSummary events.
- Tabs can be created programmatically in channels and chats through the Microsoft Graph API.
- The recommended list pages shown when users configure a tab can be customized.
- In AL, CurrentClientType can detect a Teams client, and checks exist for Microsoft 365 licensing and M365 collaboration enablement.
- The FAQ explains link unfurling with adaptive cards, stage view, and the licensing and permissions needed for cards and tabs.

## Subtopics

- [Tabs](integrating-with-microsoft-teams/tabs.md) (2 pages)

## More Learn pages

- [Customize Business Central Cards in Microsoft Teams](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-develop-for-teams-cards): Learn how to customize Business Central cards in Microsoft Teams with field groups and events, including field order, images, captions, and values.
  - In the observatory: [Codeunit 2718 "Page Summary Provider"](../../../../objects/codeunit/2718.md)
- [Developing for Microsoft Teams Integration](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-develop-for-teams): Provides an introduction to developing pages for Microsoft Teams integration.
- [Frequently asked questions about Microsoft Teams integration with Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dev-faq-teams): Answers to typical questions about Teams and Business Central
- [Get session and environment information relevant to Teams development](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-develop-for-teams-check-session): Learn about AL code for getting session information that you cn use to influence runtime behavior of a Business Central card or tab in Teams.
  - In the observatory: [Codeunit 9027 "Plan Ids"](../../../../objects/codeunit/9027.md), [Query 774 "Users in Plans"](../../../../objects/query/774.md)

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Dynamics 365 Business Central: Set up access to Business Central with Microsoft 365 licenses within BC (Not in Admin Center)](../../../../posts/yzhums-com/70836.md) (community post): "Microsoft Teams users can access Business Central data using Microsoft 365 licenses"
- [Business Central 2026 release wave 1 (BC28): Copy contacts from BC to Microsoft 365 (Outlook & Teams)](../../../../posts/yzhums-com/72611.md) (community post): "copy contacts from BC to Microsoft 365 Outlook and Teams"
- [Work Seamlessly with Microsoft Outlook, Excel, and Teams](../../../../videos/_OClSlushOU.md) (video): "Business Central records in Teams chat links; Sales order modification"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
