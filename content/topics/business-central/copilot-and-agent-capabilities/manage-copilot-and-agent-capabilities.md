---
id: topic/business-central/copilot-and-agent-capabilities/manage-copilot-and-agent-capabilities
type: topic
title: Manage Copilot and agent capabilities
summary: "Administration of Copilot and agent capabilities in Business Central: activating and deactivating features, user access, cross-geography data movement, Azure OpenAI data handling, Bing Search settings, and troubleshooting. It answers questions about what admins can control and how data is processed."
tier: official
language: en
system: copilot
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-29T01:10:26.683Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 71e1c74c69dc766cb76b3e51e1c642e809a9db9e60ca3ef55865d3690c1418c1
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/azure-openai-data
    title: Azure OpenAI Service and Business Central data
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ai-search-web-copilot
    title: Bing Search for Copilot features in Business Central (preview)
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/enable-ai
    title: Configure Copilot and agent capabilities
    date: "2026-12-10"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ai-copilot-data-movement
    title: Data movement across geographies for Business Central Copilot and agent capabilities
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/ai-copilot-troubleshooting
    title: Troubleshoot Copilot and agent capabilities
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/azure-openai-data
    - https://learn.microsoft.com/dynamics365/business-central/ai-search-web-copilot
    - https://learn.microsoft.com/dynamics365/business-central/enable-ai
    - https://learn.microsoft.com/dynamics365/business-central/ai-copilot-data-movement
    - https://learn.microsoft.com/dynamics365/business-central/ai-copilot-troubleshooting
  objects:
    - object/page/7771
    - object/page/7772
    - object/page/7775
  features: []
  topics:
    - topic/business-central/copilot-and-agent-capabilities
  localizations: []
  videos:
    - video/0h8QBNmeORQ
    - video/0WAOtNaKjws
    - video/1ht5nxubZ9c
    - video/1IIlArcHpOY
    - video/2uXVammbab0
    - video/4nFViDASGhg
    - video/6rm45dSB6xg
    - video/9cOdjHU15rE
    - video/DRUr4byy8xQ
    - video/j5ULVClJaKU
    - video/KpQS7c6YGRo
    - video/PB2ZG8fM3EE
    - video/QK-Qsh_6YL4
    - video/UQmuMPRlHek
    - video/xJ8gYzvWnTI
    - video/ygtO_oUPil4
  posts:
    - post/demiliani-com/13755
    - post/demiliani-com/15935
    - post/demiliani-com/17710
    - post/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-45-hide-agents-icon--83847372e0
    - post/yzhums-com/67462
    - post/yzhums-com/68482
    - post/yzhums-com/68492
    - post/yzhums-com/72431
    - post/yzhums-com/72479
    - post/yzhums-com/74703
    - post/yzhums-com/76396
  guidelines: []
  changes:
    - change/bcapps/14218
    - change/bcapps/14498
    - change/bcapps/14540
    - change/bcapps/14784
    - change/bcapps/14795
    - change/bcapps/14802
    - change/bcapps/14829
    - change/bcapps/15206
    - change/bcapps/15321
    - change/bcapps/15374
    - change/bcapps/15380
    - change/bcapps/15699
    - change/bcapps/8967
learn_toc_path:
  - Copilot and agent capabilities
  - Manage Copilot and agent capabilities
toc_file: business-central/TOC.md
parent: topic/business-central/copilot-and-agent-capabilities
children: []
coverage:
  learn: 5
  code: 3
  video: 16
  blog: 11
  guideline: 0
bc_forms:
  - 7771
  - 7772
  - 7775
member_hash: 8b521b33df12495a755dae19a349b2cc15d682d07ecae7bcc14cde515694d884
narrative: generated
---

# Manage Copilot and agent capabilities

> Administration of Copilot and agent capabilities in Business Central: activating and deactivating features, user access, cross-geography data movement, Azure OpenAI data handling, Bing Search settings, and troubleshooting. It answers questions about what admins can control and how data is processed.

Path: [Copilot and agent capabilities](../copilot-and-agent-capabilities.md) > Manage Copilot and agent capabilities · tier official · system copilot · narrative **unreviewed** (model text not yet checked)

## Overview

This section is for administrators who manage Copilot and agent capabilities in Business Central. Most controls sit on the Copilot & agent capabilities page, where you can activate or deactivate individual capabilities, grant user access through permissions, and set data movement and web search options.

The pages split into setup and background. "Configure Copilot and agent capabilities" is the main starting point. Separate pages explain how data moves across geographies, how Azure OpenAI Service handles requests and business data, and how Bing Search works for Copilot features (preview). The troubleshooting page covers common problems such as Copilot not appearing or activation errors.

Start with the configuration page, then read the data movement and Azure OpenAI pages if your organization has data residency or privacy questions.

## Key points

- Administrators can activate or deactivate individual capabilities such as Chat, Analysis assist and Autofill, and control user access through permissions.
- The Allow data movement setting on the Copilot & agent capabilities page controls whether prompts and outputs may be processed by Azure OpenAI resources in other geographies.
- Azure OpenAI Service processes Copilot requests with enterprise-grade security; data is not used to train models and stays in its original geographic region, with abuse monitoring in place.
- The Enable Bing Search setting controls web search for Chat with Copilot and Autofill, starting in update 26.3 (sandbox) and 27.0 (production). The feature is in preview.
- The data movement and configuration pages reference Business Central version 29 and EU Data Boundary processing.
- Troubleshooting covers Copilot not appearing on pages, activation errors, and missing Microsoft AI features when embed apps are installed.
- Checks for troubleshooting include feature activation, personalization settings, privacy notice agreement and Feature Management.

## Learn pages

- [Azure OpenAI Service and Business Central data](https://learn.microsoft.com/dynamics365/business-central/azure-openai-data): Understand how Azure OpenAI Service processes Business Central data when using Copilot. Learn security, privacy, and compliance aspects.
- [Bing Search for Copilot features in Business Central (preview)](https://learn.microsoft.com/dynamics365/business-central/ai-search-web-copilot): Learn which Business Central Copilot features use Bing Search and how administrators enable the integration.
- [Configure Copilot and agent capabilities](https://learn.microsoft.com/dynamics365/business-central/enable-ai): Learn how to control Copilot and agent features in Business Central, including deactivation, user access, and data governance controls.
  - In the observatory: [Page 5836 "Copilot Marketing Text"](../../../objects/page/5836.md), [Page 6166 "E-Doc. PO Copilot Prop"](../../../objects/page/6166.md), [Page 7250 "Bank Acc. Rec. AI Proposal"](../../../objects/page/7250.md), [Page 7252 "Trans. To GL Acc. AI Proposal"](../../../objects/page/7252.md), [Page 7275 "Sales Line AI Suggestions"](../../../objects/page/7275.md), [Page 7276 "Sales Line AI Suggestions Sub"](../../../objects/page/7276.md)
- [Data movement across geographies for Business Central Copilot and agent capabilities](https://learn.microsoft.com/dynamics365/business-central/ai-copilot-data-movement): Learn how data that's used in copilot features in Dynamics 365 Business Central moves across geographies where Azure OpenAI Service isn't available by default.
- [Troubleshoot Copilot and agent capabilities](https://learn.microsoft.com/dynamics365/business-central/ai-copilot-troubleshooting): Learn how to fix common issues that you might encounter while working with Copilot and agent capabilities in Business Central.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#14218 Show notification only to super users in env. where copilot substitution suggestion was used](../../../changes/bcapps/14218.md) (code change): "notification about retired Copilot item substitution suggestions"
- [#14498 Return the saved description for accessible Agent Builder agents](../../../changes/bcapps/14498.md) (code change): "Agent Builder now returns the saved description for accessible agents after verifying"
- [#14540 Add read-only troubleshooting session pages](../../../changes/bcapps/14540.md) (code change): "New read-only troubleshooting session pages in System Application let users search"
- [#14784 [Payables Agent] Enable V2 preview for shared production tenant](../../../changes/bcapps/14784.md) (code change): "Payables Agent V2 preview opt-in now supports an additional shared production tenant"
- [#14795 [AI Monetization 2.0] Migrate agent quota checks and consumption to AI consumption V2](../../../changes/bcapps/14795.md) (code change): "Agent quota checks, notifications and consumption reads now use AI Monetization V2"
- [#14802 Bug 661109: [Expense Agent] Concurrent expense API creates deadlock on Expense Rule Violation: pre-insert ApplyRule(false, true) writes violations under blank Expense No.](../../../changes/bcapps/14802.md) (code change): "Expense Agent now uses read isolation for an IsEmpty check on Expense Rule Violation"
- [#14829 [SOA] Respect review settings and remove Business Skills setup notification](../../../changes/bcapps/14829.md) (code change): "Sales Order Agent now respects review settings and removes Business Skills activation notification"
- [#15206 [Agent] Uptake platform consumption summaries and quota APIs](../../../changes/bcapps/15206.md) (code change): "Agent consumption tracking adopts the platform's V2 APIs for summaries and quotas"
- [#15321 Payables Agent review parity: feedback on agent-created purchase documents, V2 cues and review instructions](../../../changes/bcapps/15321.md) (code change): "Purchase Invoice and Purchase Credit Memo pages now display feedback actions for documents created by the Payables Agent"
- [#15374 [SOA] Fix incoming email contact warnings and sender display](../../../changes/bcapps/15374.md) (code change): "Sales Order Agent incoming email review page now displays senders correctly"
- [#15380 Show readable troubleshooting report conversations](../../../changes/bcapps/15380.md) (code change): "Troubleshooting Session card now displays saved AI conversations as readable text with questions, answers"
- [#15699 Fix AI consumption navigation, totals and permission coverage](../../../changes/bcapps/15699.md) (code change): "AI Consumption page and both agent-consumption pages"
- [#8967 Ability to archive agents](../../../changes/bcapps/8967.md) (code change): "Agents can now be archived by admins from the Agent List"
- [Dynamics 365 Business Central agents: announcing new updates.](../../../posts/demiliani-com/13755.md) (community post): "GPT-5.3-chat becomes the default Copilot model, rolling out gradually"
- [Dynamics 365 Business Central (and friends): where does your Copilot prompt go?](../../../posts/demiliani-com/15935.md) (community post): "The Allow data movement toggle appears only when Business Central environment location differs"
- [Copilot Quota and AI consumption in Business Central.](../../../posts/demiliani-com/17710.md) (community post): "Copilot and AI features in Business Central now consume Copilot Credits with limits"
- [BC Friday Tips #45 Hide Agents Icon](../../../posts/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-45-hide-agents-icon--83847372e0.md) (community post): "You can hide the Agents icon by going to Copilot & agent capabilities and deactivating Agents"
- [Business Central 2025 wave 2 (BC27): Understand how each Copilot and agent capability is billed (Billing Type)](../../../posts/yzhums-com/67462.md) (community post): "Billing Type column on the Copilot and Agent Capabilities page"
- [Dynamics 365 Business Central: How to hide the Sales Order Agent and Payables Agent icons in the upper right corner](../../../posts/yzhums-com/68482.md) (community post): "Deactivate agents through the Copilot & agent capabilities page"
- [Business Central 2025 wave 2 (BC27): Use enhanced analysis assist with Copilot](../../../posts/yzhums-com/68492.md) (community post): "New system permission in the Copilot System Features permission set controls access to the analysis assist feature"
- [Dynamics 365 Business Central: How to monitor User AI Consumption Data within BC (Agent consumption overview)](../../../posts/yzhums-com/72431.md) (community post): "track Copilot Credit consumption directly within the application"
- [Business Central 2026 release wave 1 (BC28): Manage tasks from all agents in dedicated task pane](../../../posts/yzhums-com/72479.md) (community post): "dedicated task pane that consolidates all tasks generated by AI agents"
- [Business Central 2026 release wave 1 (BC28): Copilot and agent data movement across geographies](../../../posts/yzhums-com/74703.md) (community post): "controls for managing Copilot and agent data movement across Azure geographies"
- [Dynamics 365 Business Central: How to turn off feedback on AI-generated content](../../../posts/yzhums-com/76396.md) (community post): "Administrators can disable Copilot feedback controls in Business Central"
- [Microsoft Sizzle: Business Central Agents In Action](../../../videos/0h8QBNmeORQ.md) (video): "workflow automation; agentic ai; order processing; invoice classification"
- [What's New: Enhanced MCP Server (2026 release wave 1)](../../../videos/0WAOtNaKjws.md) (video): "MCP Configuration Telemetry; MCP Configuration Validations"
- [Sales Order Agent - Working with a Personal or Shared Folder (2026)](../../../videos/1ht5nxubZ9c.md) (video): "Sales Order Agent folder selection; Sales Order Agent email conversion"
- [What's New: Working with Instructions for Agents in Business Central](../../../videos/1IIlArcHpOY.md) (video): "Agent Instructions Framework; Accounts Receivable Agent; task execution"
- [What's New: Chat with Copilot (2025 release wave 1)](../../../videos/2uXVammbab0.md) (video): "citations; permissions; Copilot and Agent Capabilities page"
- [What's New: Sales Order Agent Enhancements (2025 release wave 2)](../../../videos/4nFViDASGhg.md) (video): "Agent settings autonomous processing capable to promise"
- [Expense Agent: Feedback (2026 release wave 1)](../../../videos/6rm45dSB6xg.md) (video): "In-product feedback mechanism; Contextual expense feedback; Screenshot capture"
- [#BCTalent and AI: A Learner’s Guide](../../../videos/9cOdjHU15rE.md) (video): "prompt engineering; Copilot Studio integration; multiple AI copilot features"
- [Getting Started With Agents: Agent Access Control - Permissions and Profiles (2025)](../../../videos/DRUr4byy8xQ.md) (video): "Sales Order Agent; Agent Permission Sets; Agent User Management"
- [Introducing: Chat with Copilot ( 2024 release wave 1)](../../../videos/j5ULVClJaKU.md) (video): "Chat with Copilot; Record finding capability; Conversational query refinement"
- [What's New: Marketing Text Suggestions (2023 release wave 2)](../../../videos/KpQS7c6YGRo.md) (video): "Feature Toggle in Feature Management; Copilot and AI Capabilities Page Toggle"
- [What's New: Autofill Fields with Copilot (2025 release wave 1)](../../../videos/PB2ZG8fM3EE.md) (video): "AI suggestions; Keyboard shortcut for autofill; Copilot support for custom fields and pages"
- [Copilot Completing Time Sheets by Pryme Global](../../../videos/QK-Qsh_6YL4.md) (video): "Copilot time sheet completion; Calendar view for time sheets"
- [What's New: Setting Up Copilot in Business Central - Tips for Admins (2024 release wave 2)](../../../videos/UQmuMPRlHek.md) (video): "copilot setup; ai capabilities; data governance; azure openai"
- [What's New: Business Central User Experience and Productivity (2026 release wave 1)](../../../videos/xJ8gYzvWnTI.md) (video): "agent tasks management; custom agents capability"
- [Copilot Managing Complaints by Trimit](../../../videos/ygtO_oUPil4.md) (video): "Copilot Managing Complaints; complaint management; email processing"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 7771 "Copilot Not Available"](../../../objects/page/7771.md)
- [Page 7772 "Copilot Deactivate Capability"](../../../objects/page/7772.md)
- [Page 7775 "Copilot AI Capabilities"](../../../objects/page/7775.md) · captioned "Copilot & agent capabilities"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
