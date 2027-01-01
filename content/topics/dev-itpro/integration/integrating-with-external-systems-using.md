---
id: topic/dev-itpro/integration/integrating-with-external-systems-using
type: topic
title: Integrating with external systems using events
summary: "Event-based integration of Business Central with external systems: business events (preview) that notify or trigger external systems via Dataverse and Power Automate, and webhooks that push notifications when entities change. It answers questions on subscribing to events, registering webhooks, and handling notifications."
tier: official
language: en
system: integration
review:
  state: reviewed
  by: opus
  at: "2026-10-07T05:23:51.650Z"
  flags: []
generated:
  at: "2027-01-01T00:46:54.303Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 4998e2ad7d0a01393998828bad1b7690e29f557578296e8ccc9ff0b1c9613492
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/business-events-overview
    title: Business events on Business Central (preview)
    date: "2025-04-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/api-reference/v2.0/dynamics-subscriptions
    title: Working with webhooks
    date: "2026-03-23"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/business-events-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/api-reference/v2.0/dynamics-subscriptions
  objects: []
  features: []
  topics:
    - topic/dev-itpro/integration
  localizations: []
  videos:
    - video/xqwJTCPD9tA
  posts:
    - post/aardvarklabs-blog/2907
    - post/demiliani-com/17748
    - post/demiliani-com/17894
    - post/yzhums-com/65857
  guidelines: []
  changes:
    - change/bcapps/10407
    - change/bcapps/10437
    - change/bcapps/12855
    - change/bcapps/12929
    - change/bcapps/13208
    - change/bcapps/13214
    - change/bcapps/13579
    - change/bcapps/15403
    - change/bcapps/15690
    - change/bcapps/15692
    - change/bcapps/9124
    - change/bcapps/9603
learn_toc_path:
  - Integration
  - Integrating with external systems using events
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/integration
children: []
coverage:
  learn: 2
  code: 0
  video: 1
  blog: 4
  guideline: 0
bc_forms: []
member_hash: 7b01fcfd0114917bb1dd15f243b051ffc89de365454052135af57f304ef9685e
narrative: generated
---

# Integrating with external systems using events

> Event-based integration of Business Central with external systems: business events (preview) that notify or trigger external systems via Dataverse and Power Automate, and webhooks that push notifications when entities change. It answers questions on subscribing to events, registering webhooks, and handling notifications.

Path: [Integration](../integration.md) > Integrating with external systems using events · tier official · system integration · narrative reviewed (checked by Opus)

## Overview

This area covers two ways for external systems to react to what happens in Business Central. Business events (preview) let partners and customers notify and trigger external systems when actions occur, and they integrate with Dataverse and Power Automate. The page is associated with 2023 release wave 1. Webhooks push notifications when entities change, and are managed through the REST API.

The business events page describes business event subscriptions, custom business events, external webhooks and an event catalog. The webhooks page covers registering, renewing and managing subscriptions on entities. It also covers handshake validation, client state, change types, notification retries and use with custom APIs.

Start with the business events page if you want to trigger Power Automate flows or Dataverse scenarios from business actions. Start with the webhooks page if you need entity-level change notifications through the REST API.

## Key points

- Business events are in preview, and the page is associated with 2023 release wave 1.
- Business events notify or trigger external systems when actions occur in Business Central.
- Business events integrate with Dataverse and Power Automate flows, and support custom business events, external webhooks and an event catalog.
- Webhooks push notifications when entities change; the webhooks page references version 19.
- Webhook subscriptions are registered, renewed and managed via the REST API.
- Supported webhook change types are created, updated, deleted and collection.
- Webhook topics include handshake validation, client state and notification retries.
- Webhooks can be used with custom APIs.

## Learn pages

- [Business events on Business Central (preview)](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/business-events-overview): Business events provide our partners and customers a mechanism for notifying and triggering their external systems when actions are done on Business Central
- [Working with webhooks](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/api-reference/v2.0/dynamics-subscriptions): Overview of how to manage subscriptions to Dynamics 365 Business Central.
  - In the observatory: [Codeunit 6153 "API Webhook Notification Mgt."](../../../objects/codeunit/6153.md), [Codeunit 6154 "API Webhook Notification Send"](../../../objects/codeunit/6154.md)

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10407 Shopify connector: persist order Tax Area Code, Tax Liable, and Tax Exempt (stack 1/3)](../../../changes/bcapps/10407.md) (code change): "Integration events and CommitBehavior added for extensibility"
- [#10437 [FR E-Reporting] Add payment and invoice lifecycle messages](../../../changes/bcapps/10437.md) (code change): "New public E-Document message API with IMessageSender and IMessageResponseHandler contracts"
- [#12855 [E-Documents] Add support for credit memos, recognised from the PDF and applied to the original invoice](../../../changes/bcapps/12855.md) (code change): "E-Documents now recognize vendor credit notes in PDFs"
- [#12929 [Main]"Use GLN in Electronic Documents" on the Company Information is not respected when importing E-Docs from Inbound E-Documents page using the Import XML action.](../../../changes/bcapps/12929.md) (code change): "GLN setting on Company Information was ignored when importing electronic documents"
- [#13208 [E-Documents] XRechnung: Events to override buyer, delivery and order reference values](../../../changes/bcapps/13208.md) (code change): "New integration events allow partners to override buyer, delivery, and order reference values"
- [#13214 [E-Documents] ZUGFeRD: Events to override buyer and delivery values and to extend ApplicableHeaderTradeDelivery](../../../changes/bcapps/13214.md) (code change): "New integration events allow partners to override buyer, delivery, and agreement values in ZUGFeRD export"
- [#13579 Fix synchronization error event record context](../../../changes/bcapps/13579.md) (code change): "LogSynchError passes the populated, inserted IntegrationSynchJobErrors record to OnAfterLogSynchError event"
- [#15403 [Bug][E-Document] ZUGFeRD and Factur-X PDFs are read with Copilot instead of their embedded XML](../../../changes/bcapps/15403.md) (code change): "ZUGFeRD and Factur-X PDFs that embed a Cross Industry Invoice"
- [#15690 [Main]-PaymentMeans node should be exported as 59, and mandate reference (BT-89), debited account (BT-91), and creditor identifier (BT-90) are missing in the XML exported from XRECHNUNG and ZUGFeRD for the German version.](../../../changes/bcapps/15690.md) (code change): "PaymentMeans node exports with code 59 instead of incorrect value"
- [#15692 [29.x]-PaymentMeans node should be exported as 59, and mandate reference (BT-89), debited account (BT-91), and creditor identifier (BT-90) are missing in the XML exported from XRECHNUNG and ZUGFeRD for the German version.](../../../changes/bcapps/15692.md) (code change): "PaymentMeans node now exports with correct code 59 instead of previous"
- [#9124 [E-Document] [Payables Agent] Users can personalize-in the Name column on the draft page](../../../changes/bcapps/9124.md) (code change): "New OnAfterGetMatchedEntityName integration event for connector apps"
- [#9603 fix: avoid webhook workflow to crash when processing user does not have required read permission on notifiable table](../../../changes/bcapps/9603.md) (code change): "Webhook notification processing now gracefully handles cases where the processing user lacks read permission"
- [Debugging Business Event Subscriptions in Business Central](../../../posts/aardvarklabs-blog/2907.md) (community post): "Business Event Subscriptions page lists all subscriptions events and notification URLs"
- [Building always-on agents on Azure: from the Claude blueprint to a Microsoft architecture.](../../../posts/demiliani-com/17748.md) (community post): "shows how to build them on Azure using Service Bus, Cosmos DB, Functions and Logic Apps"
- [Copilots & Agents for BC #8: who’s in charge here?](../../../posts/demiliani-com/17894.md) (community post): "A live setup would use the Business Central connector, with validation and approvals around write actions"
- [Dynamics 365 Business Central: How to deprecate external business events (ExternalBusinessEvent)](../../../posts/yzhums-com/65857.md) (community post): "deprecate external business events predictably so that external integrations can transition"
- [Designing Modern Integrations in Business Central](../../../videos/xqwJTCPD9tA.md) (video): "modern integrations; ai agents; integration messages; spec-driven development"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
