---
id: topic/dev-itpro/integration-with-ai/integrate-ai-using-developer-tools-for-c
type: topic
title: Integrate AI using developer tools for Copilot
summary: "Developer tools for Copilot in Business Central: what counts as a Copilot extension, the System.AI module and PromptDialog page type, Azure OpenAI setup, Microsoft-managed AI resources and billing, Help preparation, and a transparency note. It answers planning and setup questions for AL developers building generative AI features."
tier: official
language: en
system: copilot
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-23T01:03:45.974Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 78140b2bab1ceb9529bd61450fc8cda9bdb363f834211db0aaeb28af01550302
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-test-copilot-bestpractices
    title: Best Practices for Testing the Copilot Capability in AL
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-build-experience
    title: Build a Copilot user experience with the PromptDialog page
    date: "2026-05-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-build-capability-in-al
    title: Build the Copilot capability in AL
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-dev-tools-resources
    title: Business Central AI Resources for Copilot Development
    date: "2026-12-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/copilot-create-promptdialog
    title: Create prompt dialog page for Copilot feature
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/copilot-customize-generate-mode
    title: Customize generate mode caption in Copilot
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-test-copilot-datasets
    title: Datasets
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/copilot-design-content-mode
    title: Design content mode of prompt dialog page
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/copilot-design-prompt-mode
    title: Design the prompt mode of prompt dialog page
    date: "2026-10-02"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-test-copilot-testtool
    title: Evaluation
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-system-app-function-calling
    title: Function calling in AI
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-dev-tools-get-started
    title: Get set up with Azure OpenAI Service
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/copilot-and-agents-influence-without-extending
    title: Influence Copilot and agents without extending them
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-build-experience-overview
    title: Introduction to developing generative AI experiences for your extensions
    date: "2025-07-25"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-prepare-app-help-copilot
    title: Prepare your app Help for Copilot (preview)
    date: "2026-05-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-prompting-floating-actionbar
    title: Prompting using a floating action bar
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-test-copilot
    title: Test the Copilot Capability in AL
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-system-app-token-counting
    title: Token counting in AI
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/ai/transparency-note-dev-tools-for-copilot
    title: Transparency Note Developer Tools for Copilot in Business Central
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/developer-tools-for-copilot-overview
    title: What are the developer tools for Copilot?
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-extend-copilot-overview
    title: What is considered an extension to Copilot?
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-test-copilot-agent-tests
    title: Write agent tests
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-test-copilot-ai-tests
    title: Write AI tests
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-dev-tools-resources
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-system-app-function-calling
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-dev-tools-get-started
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/copilot-and-agents-influence-without-extending
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-prepare-app-help-copilot
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-system-app-token-counting
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/ai/transparency-note-dev-tools-for-copilot
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/developer-tools-for-copilot-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-extend-copilot-overview
  objects: []
  features: []
  topics:
    - topic/dev-itpro/integration-with-ai
    - topic/dev-itpro/integration-with-ai/integrate-ai-using-developer-tools-for-c/extend-copilot-in-business-central
  localizations: []
  videos:
    - video/06vgkq2EXmA
    - video/7SSNcUMFtCw
    - video/9zQZHfXK-PQ
    - video/c91E6IykUnk
    - video/D56EVy3JgHA
    - video/e4S2LXKAARs
    - video/FUtePZVZLKs
    - video/gd2TycVywv4
    - video/jdevJbGgB-k
    - video/jfvUkNa4gyg
    - video/jWJc_D67Vfw
    - video/LDzOda1IOnE
    - video/lNASlydCidI
    - video/nMiLzdfidos
    - video/OyXkgR5X4do
    - video/Q-oazDEucLE
    - video/qFGTq40UinE
    - video/RfHVHa_Qiqk
    - video/sycmF3cJa_s
    - video/VRX0iXmzm2M
    - video/YL50nOTAPIY
    - video/ytYKvn2MiGs
  posts:
    - post/aardvarklabs-blog/1609
    - post/aardvarklabs-blog/1816
    - post/aardvarklabs-blog/1891
    - post/aardvarklabs-blog/2467
    - post/aardvarklabs-blog/2663
    - post/aardvarklabs-blog/2759
    - post/demiliani-com/13611
    - post/katson-com/5556
    - post/olofsimren-com/3585
    - post/olofsimren-com/3630
    - post/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-7674654517960739875--1e3bc4a2a9
    - post/thinkaboutit-be/7299
    - post/thinkaboutit-be/7352
    - post/thinkaboutit-be/8331
    - post/vondervoort-be/84
  guidelines: []
  changes:
    - change/al-go/2402
    - change/al-go/2413
    - change/bcapps/11073
    - change/bcapps/12428
    - change/bcapps/15161
    - change/bcquality/155
    - change/bcquality/246
    - change/bcquality/84
learn_toc_path:
  - Integration with AI
  - Integrate AI using developer tools for Copilot
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/integration-with-ai
children:
  - topic/dev-itpro/integration-with-ai/integrate-ai-using-developer-tools-for-c/extend-copilot-in-business-central
coverage:
  learn: 24
  code: 0
  video: 22
  blog: 15
  guideline: 0
bc_forms: []
member_hash: aeabb0e354c64dab6f26c0a75a3b42f75aacb52e074d17031f180db246dc234e
narrative: generated
---

# Integrate AI using developer tools for Copilot

> Developer tools for Copilot in Business Central: what counts as a Copilot extension, the System.AI module and PromptDialog page type, Azure OpenAI setup, Microsoft-managed AI resources and billing, Help preparation, and a transparency note. It answers planning and setup questions for AL developers building generative AI features.

Path: [Integration with AI](../integration-with-ai.md) > Integrate AI using developer tools for Copilot · tier official · system copilot · narrative **unreviewed** (model text not yet checked)

## Overview

This section is for partners and AL developers who want to add generative AI to Business Central extensions. It starts with concepts: what the developer tools are (the System.AI namespace, the PromptDialog page type, partner key management, Power BI monitoring), what qualifies as an extension to Copilot, and a transparency note on how the tools work and are governed.

The setup pages cover the practical prerequisites. One explains how to get an Azure subscription, verify Azure OpenAI access, set permissions, and create and deploy resources. Another describes the AI resources Business Central provides, including Microsoft-managed Azure OpenAI, consumption-based billing, error handling, and the bring-your-own subscription option.

Two further pages cover work that needs no direct extensibility: influencing Copilot and agents through custom code and content, and preparing your app's online Help so Copilot can use it. The subtopic "Extend Copilot in Business Central" (15 pages) holds the AL how-to material: building a capability, designing the PromptDialog experience, and testing capabilities and agents. A sensible reading order is the overview pages, then Azure OpenAI setup or AI resources, then the extension subtopic.

## Key points

- A Copilot extension must be LLM-based, respond to natural language to help users complete tasks, and manage generative AI risks with human-in-the-loop patterns such as previews, confidence indication, feedback, and undo or discard.
- The developer tools include the System.AI namespace, the PromptDialog page type, partner key management, Power BI monitoring, and responsible AI guidance.
- Azure OpenAI setup requires an Azure subscription, verified Azure OpenAI access, role-based access control, resource creation, model deployment, and API key management.
- Business Central offers Microsoft-managed Azure OpenAI resources with consumption-based customer billing, or a bring-your-own Azure OpenAI subscription. Supported LLMs named are GPT-5.6-Ceres and GPT-4.1 (2026 release wave 2).
- Overconsumption and other failures are handled through the AOAI Operation Response, and the resources page includes AL code examples for authentication.
- Copilot and agents (Analyze list, Autofill, Chat, Summarize, Sales Order Agent) can work with custom code and content from AL extensions without direct extensibility (2025 wave 1).
- To prepare app Help for Copilot (preview), keep the docs public, HTTPS, English, and indexed by Bing, set the app.json Help property, and add a favicon for brand visibility.
- The transparency note covers text and chat completion APIs, embeddings, the prompt dialog UI, feature governance, the feedback loop, and an admin screen for managing AI features.

## Subtopics

- [Extend Copilot in Business Central](integrate-ai-using-developer-tools-for-c/extend-copilot-in-business-central.md) (15 pages)

## More Learn pages

- [Business Central AI Resources for Copilot Development](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-dev-tools-resources): Learn how to choose between Microsoft-managed Business Central AI resources and your own Azure OpenAI subscription for Copilot in Marketplace extensions.
  - In the observatory: [Codeunit 7770 "AOAI Operation Response"](../../../objects/codeunit/7770.md)
- [Function calling in AI](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-system-app-function-calling): Learn how to call functions in Azure OpenAI.
- [Get set up with Azure OpenAI Service](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-dev-tools-get-started): Learn about the tasks that must be completed so that you can start integrating Azure OpenAI Service in your extensions to create Copilot experiences in Business Central
- [Influence Copilot and agents without extending them](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/copilot-and-agents-influence-without-extending): Learn how to influence Copilot and agents without extending them in Business Central.
- [Prepare your app Help for Copilot (preview)](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-prepare-app-help-copilot): Explore how Copilot uses your app's online content as grounding data to deliver precise answers to user queries.
- [Token counting in AI](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-system-app-token-counting): Learn how to count the number of tokens in your input before sending a request to Azure OpenAI
- [Transparency Note Developer Tools for Copilot in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/ai/transparency-note-dev-tools-for-copilot): Developer tools for Copilot in Business Central help you build safer, adaptable AI features. Learn how to use the toolkit and boost productivity.
- [What are the developer tools for Copilot?](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/developer-tools-for-copilot-overview): Get an overview of the toolkit from Business Central for extending Copilot in your extensions.
- [What is considered an extension to Copilot?](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/ai-extend-copilot-overview): Learn whether your AI idea or feature is a match for Copilot in Business Central

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#2402 Move Copilot review engine into AL-Go](../../../changes/al-go/2402.md) (code change): "Move Copilot review engine into AL-Go. AL-Go gains a built-in Copilot pull request review"
- [#2413 Only enable automatic Copilot review triggers when opted in](../../../changes/al-go/2413.md) (code change): "Automatic Copilot review workflow triggers now activate only when explicitly opted in"
- [#11073 Validate image content before sending to Computer Vision](../../../changes/bcapps/11073.md) (code change): "Image Analysis Management now validates image content before sending to Computer Vision endpoints"
- [#12428 Add Copilot feature trial interface](../../../changes/bcapps/12428.md) (code change): "Added a public Copilot feature trial interface to System Application enabling applications to initiate trials"
- [#15161 Add GPT-6 chat deployment getters to System Application](../../../changes/bcapps/15161.md) (code change): "System Application AI SDK now exposes getter methods for GPT-6 chat deployments"
- [#155 Add read-only AL development plan guidance](../../../changes/bcquality/155.md) (code change): "al-development-plan skill requiring a development plan with optional repository context"
- [#246 Expose plan guidance as a preview plugin skill](../../../changes/bcquality/246.md) (code change): "Expose plan guidance as a preview plugin skill"
- [#84 Package BCQuality as an installable plugin (experiment)](../../../changes/bcquality/84.md) (code change): "Experimentally packages BCQuality as an installable plugin for Copilot CLI and Claude Code hosts"
- [Integrating AI in Business Central: A Step-by-Step Guide](../../../posts/aardvarklabs-blog/1609.md) (community post): "building a custom AI-powered Copilot agent in Business Central that automates customer address extraction"
- [Creating Data Driven Text with AI in Business Central](../../../posts/aardvarklabs-blog/1816.md) (community post): "build a Copilot in Business Central that generates personalized reminder text for overdue customer balances"
- [Implementing a Multi-Step Process for AI Recommendations in Business Central](../../../posts/aardvarklabs-blog/1891.md) (community post): "build a multi-step AI-assisted process in Business Central that generates product recommendations"
- [Enhancing Business Central with Address Validation AI](../../../posts/aardvarklabs-blog/2467.md) (community post): "Address validation using Azure OpenAI compares user-entered addresses against existing Business Central address records"
- [Azure OpenAI in Business Central AL: Managed vs Unmanaged](../../../posts/aardvarklabs-blog/2663.md) (community post): "SetAuthorization uses your own Azure OpenAI deployment, which gives you control"
- [Using CoPilot to Upgrade Service Notes for Invoices in Business Central AL](../../../posts/aardvarklabs-blog/2759.md) (community post): "automatically upgrade raw service technician notes into professional customer-facing text for invoices"
- [From Chat Completions to Responses API: why Azure OpenAI’s new paradigm changes everything.](../../../posts/demiliani-com/13611.md) (community post): "Azure OpenAI's Responses API replaces Chat Completions as the recommended approach for new AI projects"
- [Copilots & Agents for BC #3: The Agenda Won’t Build Itself](../../../posts/katson-com/5556.md) (community post): "AI Development Toolkit provides direct access to tables and code"
- [Copilot Inventory Queries](../../../posts/olofsimren-com/3585.md) (community post): "Built with the Copilot capability tools Microsoft provides for AL"
- [Copilot in Planning Parameter Worksheet](../../../posts/olofsimren-com/3630.md) (community post): "uses Copilot powered by Azure OpenAI to suggest inventory planning parameters"
- [🚀 Exploring Vibe Coding with GitHub Copilot for Business Central.](../../../posts/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-7674654517960739875--1e3bc4a2a9.md) (community post): "GitHub Copilot to co-create AL solutions for Business Central"
- [Introduction to GitHub Copilot in VSCode for AL Development](../../../posts/thinkaboutit-be/7299.md) (community post): "GitHub Copilot in VSCode offers multiple AI-powered modes for AL developers with code generation"
- [Copilot Agent in AL: Using It Well Without Losing Control](../../../posts/thinkaboutit-be/7352.md) (community post): "Copilot Agent works at a task level across multiple AL objects and files"
- [Business Central 29: What’s New in BC-Bench?](../../../posts/thinkaboutit-be/8331.md) (community post): "AI MCP (Model Context Protocol) improves bug-fixing performance by nearly 10% when integrated with AI agents"
- [Dutch Dynamics Community Event 10 February 2026](../../../posts/vondervoort-be/84.md) (community post): "AI pair programming in AL development. Effective prompts and instruction files"
- [Business Central Under the Hood episode 4: How we built Copilot Chat in Business Central](../../../videos/06vgkq2EXmA.md) (video): "prompt engineering; ai architecture; intent detection; data grounding"
- [What's New: Business Central AI Resources (2025 release wave 1)](../../../videos/7SSNcUMFtCw.md) (video): "ai resources; copilot; azure openai; content safety; developer tools"
- [From Code to Docs: Using GitHub Copilot to Automate Business Central Documentation](../../../videos/9zQZHfXK-PQ.md) (video): "Using GitHub Copilot to Automate Business Central Documentation"
- [Episode 519: The Last Frontier: Can AI Finally Conquer BC Report Layouts?](../../../videos/c91E6IykUnk.md) (video): "GitHub Copilot for AL development; Multi-agent workflow for development"
- [What's New: Enhanced Purchase Order Matching with Copilot (2025 release wave 1)](../../../videos/D56EVy3JgHA.md) (video): "purchase order matching; copilot; automatic matching; LLM"
- [20251208 - You don't have to make Test Plans anymore...](../../../videos/e4S2LXKAARs.md) (video): "AI-assisted test plan generation; MCP integration for test planning in Visual Studio Code"
- [AI consuming AI output. #businesscentral #bc #msdyn365bc](../../../videos/FUtePZVZLKs.md) (video): "AI consuming AI output; documentation generation; extension development"
- [20260326 - From AI Novice to Agentic Thinking For the CAL Brained](../../../videos/gd2TycVywv4.md) (video): "AI-assisted development with GitHub Copilot; Agentic development mindset shift"
- [Business Central Under the Hood episode 1: Developing AI in Business Central](../../../videos/jdevJbGgB-k.md) (video): "Marketing text generation; Chat Copilot for Business Central; AI developer toolkit"
- [AL Development using Claude Code - The Business Central Coding Stream](../../../videos/jfvUkNa4gyg.md) (video): "Agent-based development workflow; Agent-Driven Development Orchestration"
- [20260518 - Learning AI the Way I Learned NAV](../../../videos/jWJc_D67Vfw.md) (video): "AI as development partner; Deep learning methodology for complex systems"
- [What's New: Opening Visual Studio Code from the Web Client (2025 release wave 1)](../../../videos/LDzOda1IOnE.md) (video): "Copilot integration with symbol search"
- [What's New: Designing and Developing Generative AI Experiences for Your Apps (2023 Release Wave 2)](../../../videos/lNASlydCidI.md) (video): "Generative AI Developer Toolkit; Prompt Dialogue Page Type; System Actions for Generate"
- [What's New: AL Language (2026 release wave 1)](../../../videos/nMiLzdfidos.md) (video): "AL tools for GitHub Copilot in VS Code; Automatic diagnostic fixing with Copilot"
- [Can you code AL with Mistral 5 Nano - Local AL AI Part 2 for Business Central](../../../videos/OyXkgR5X4do.md) (video): "Mistral 5 Nano for AL code generation; MCP configuration for AL development"
- [20260601 - From No Tests to Safe Refactors Debug Logging + AI Agents for Legacy AL](../../../videos/Q-oazDEucLE.md) (video): "AI agents for legacy AL refactoring; Test-driven development with AI"
- [GitHub Copilot Can Generate Your Entire App Blueprint (Most Developers Miss This)](../../../videos/qFGTq40UinE.md) (video): "GitHub Copilot inline suggestions; Copilot-generated AL object creation; App blueprint generation"
- [Business Central Under the Hood episode 8: AI Small Language Models and Fine-tuning](../../../videos/RfHVHa_Qiqk.md) (video): "small language models; fine-tuning; model distillation; phi models"
- [Copilot Assisted Scheduling by PrintVis](../../../videos/sycmF3cJa_s.md) (video): "Copilot Assisted Scheduling; Optimization Options; Schedule Loading"
- [20261221 - Your Copilot Bill Is About to Explode Choose Wisely](../../../videos/VRX0iXmzm2M.md) (video): "agentic development; context windows; token caching; github copilot; claude"
- [Introducing: Copilot for Finance: Why Is This a Game Changer (2024 release wave 2)](../../../videos/YL50nOTAPIY.md) (video): "extensibility; roadmap. Shows: Copilot for Finance Extensibility"
- [What's New: Extending Copilot Using AL Code (2024 Release Wave 1)](../../../videos/ytYKvn2MiGs.md) (video): "extending copilot using al code; function calling"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
