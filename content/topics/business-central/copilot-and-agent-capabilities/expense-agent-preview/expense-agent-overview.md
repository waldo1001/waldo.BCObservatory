---
id: topic/business-central/copilot-and-agent-capabilities/expense-agent-preview/expense-agent-overview
type: topic
title: Expense Agent overview
summary: Expense Agent (preview) in Business Central is an AI-powered app for capturing receipts, tracking spending and submitting expense reports. This section answers questions about what it does, how it processes emails, and how policy compliance is evaluated for submitters and approvers.
tier: official
language: en
system: copilot
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-19T01:06:39.737Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: e7968d8de851c06d04feeec2c17c1bd3611c812fce96b50b3a3c76ebadf6cc85
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-overview
    title: Expense Agent Overview for Business Central
    date: "2026-12-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent
    title: Expense Agent Overview in Business Central
    date: "2026-11-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-management-agent
    title: How the Expense Agent Processes Emails
    date: "2026-11-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-policy-compliance
    title: Understand Policy Compliance in Expense Agent
    date: "2026-12-03"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-overview
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-management-agent
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-policy-compliance
  objects:
    - object/page/4400
    - object/page/4410
    - object/page/6996
  features: []
  topics:
    - topic/business-central/copilot-and-agent-capabilities/expense-agent-preview
  localizations: []
  videos:
    - video/_Bv3VX-kkpo
    - video/4TE8uwIi91k
    - video/ARKckFygbWQ
    - video/cVfZoDwKYpI
    - video/egE6UdOfar0
    - video/Hct_HE0KzEc
    - video/M0IzeLSn7qU
    - video/q-udoJPGUKE
    - video/qZALauRY_So
    - video/vyQnSxRGJDA
  posts:
    - post/thinkaboutit-be/7920
    - post/thinkaboutit-be/8022
  guidelines: []
  changes:
    - change/bcapps/10032
    - change/bcapps/10386
    - change/bcapps/10670
    - change/bcapps/12544
    - change/bcapps/13587
    - change/bcapps/13671
    - change/bcapps/13674
    - change/bcapps/13920
    - change/bcapps/13927
    - change/bcapps/13978
    - change/bcapps/14022
    - change/bcapps/14081
    - change/bcapps/14082
    - change/bcapps/14136
    - change/bcapps/14241
    - change/bcapps/14409
    - change/bcapps/14492
    - change/bcapps/14541
    - change/bcapps/14598
    - change/bcapps/14706
    - change/bcapps/14734
    - change/bcapps/14802
    - change/bcapps/14839
    - change/bcapps/14884
    - change/bcapps/15226
learn_toc_path:
  - Copilot and agent capabilities
  - Expense Agent (preview)
  - Expense Agent overview
toc_file: business-central/TOC.md
parent: topic/business-central/copilot-and-agent-capabilities/expense-agent-preview
children: []
coverage:
  learn: 4
  code: 3
  video: 10
  blog: 2
  guideline: 0
bc_forms:
  - 4400
  - 4410
  - 6996
member_hash: 966c4af38a343699ebc42d6d6e1e4374c11762b58288ed16e325de1a05a76b87
narrative: generated
---

# Expense Agent overview

> Expense Agent (preview) in Business Central is an AI-powered app for capturing receipts, tracking spending and submitting expense reports. This section answers questions about what it does, how it processes emails, and how policy compliance is evaluated for submitters and approvers.

Path: [Copilot and agent capabilities](../../copilot-and-agent-capabilities.md) > [Expense Agent (preview)](../expense-agent-preview.md) > Expense Agent overview · tier official · system copilot · narrative **unreviewed** (model text not yet checked)

## Overview

Expense Agent is an AI-powered agent that automates expense processing in Business Central. It extracts data from receipts, categorizes and itemizes expenses, calculates mileage and per diem, and creates expense reports for review and approval. Employees can submit receipts through a web app, a mobile app or email, and they do not need a Business Central license.

The four pages in this section cover the agent from different angles. Two pages give the general overview of capabilities. One page explains how the agent handles email: it detects expense-related emails, creates expense records, assigns them to reports, and sends confirmations and reminders. The last page explains policy compliance, where deterministic rules and AI-assisted policies work together to evaluate expenses.

Start with the two overview pages to understand the scope and the submission channels. Then read the email processing page if you use email intake, and the policy compliance page if you need to know how expenses are checked and how approvers find compliance results.

## Key points

- Expense Agent is an AI-powered app that helps employees capture receipts, track spending and submit expense reports.
- Receipts can be submitted via web app, mobile app or email, and submitters need no Business Central license.
- Capabilities include receipt scanning with AI detection, data extraction, categorization, itemization, per diem and mileage calculation.
- It also supports expenses without receipts, expense tracking and reporting, and travel request planning.
- Email processing covers email monitoring, automated expense creation, report assignment, confirmation emails, reminder notifications and access control.
- Policy compliance combines Expense Management Rules (deterministic) with AI-assisted policy evaluation.
- Compliance features include policy compliance outcomes, policy snapshot recording, receipt proof requirements and policy-driven itemization.
- Submitters and approvers can find and act on compliance information, and expense reports go through approval workflows.

## Learn pages

- [Expense Agent Overview for Business Central](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-overview): Use Expense Agent to capture receipts, track expenses, plan travel requests, and submit expense reports for approval with Business Central.
- [Expense Agent Overview in Business Central](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent): Learn how the Expense Agent automates expense processing, including receipt intake, data extraction, categorization, and expense report creation.
- [How the Expense Agent Processes Emails](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-management-agent): Learn how Expense Agent monitors a mailbox, creates expenses from emails, and sends reminders about open expense reports.
- [Understand Policy Compliance in Expense Agent](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-policy-compliance): Learn how Expense Agent applies real-time expense rules and uses AI to evaluate your organization's natural-language expense policies.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#10032 Fix Agent List and Agent Task List filter and refresh issues (AB#646062)](../../../../changes/bcapps/10032.md) (code change): "Fixed filter visibility and refresh issues on Agent List and Agent Task List"
- [#10386 [Agent Archiving] Prevent archived custom agents from being modified](../../../../changes/bcapps/10386.md) (code change): "Archived custom agents can now be viewed for auditing but are protected from modification"
- [#10670 Add Agent Task Log JSON export](../../../../changes/bcapps/10670.md) (code change): "Agent Task Log now supports JSON export of selected rows with detailed context"
- [#12544 Slice 626931: [Expense Agent] Lost receipt workflow and document creation (November '26)](../../../../changes/bcapps/12544.md) (code change): "The Expense Agent now allows users to submit expenses without a receipt"
- [#13587 Update Corp Card manual selection](../../../../changes/bcapps/13587.md) (code change): "Updates corporate card manual selection in the Expense Agent app"
- [#13671 Expense Agent: configure posting groups per subcategory](../../../../changes/bcapps/13671.md) (code change): "Expense subcategories can now override posting groups from their parent category"
- [#13674 Add expense interim approval controls, approval outcomes, and approver lookup](../../../../changes/bcapps/13674.md) (code change): "Expense Agent now supports interim approval controls with explicit approval outcomes"
- [#13920 [Main] - Bug 656559: Mileage: starting/ending point addresses over 50 characters fail to save on report lines (BC Text[50] limit not enforced)](../../../../changes/bcapps/13920.md) (code change): "Fixes mileage starting and ending point addresses longer than 50 characters"
- [#13927 [29.x]-Bug 658800: [Expense Agent] Expense User Card rejects manual approval setup with duplicate error](../../../../changes/bcapps/13927.md) (code change): "Expense Agent where manually adding an approval setup from the Expense User Card failed"
- [#13978 [Main] - Bug 658633: [Expense Agent] Limited self-approval cannot be combined with escalation to an unlimited approver](../../../../changes/bcapps/13978.md) (code change): "Fixed approval handling in Expense Agent to allow limited self-approval"
- [#14022 [Expense Agent] Travel request fixes: deletion after cancel, linked reports, approver audit user, closure history](../../../../changes/bcapps/14022.md) (code change): "Travel requests can now be deleted after linked posted reports are canceled"
- [#14081 [Main] - Bug 656406: [Expense Agent] Setup wizard access text should mention the mobile app (Android/iOS) alongside Web](../../../../changes/bcapps/14081.md) (code change): "Expense Agent setup wizard updates UI text to clarify that the submission channels option"
- [#14082 [29.x]-Bug 656406: [Expense Agent] Setup wizard access text should mention the mobile app (Android/iOS) alongside Web](../../../../changes/bcapps/14082.md) (code change): "Expense Agent setup wizard text is updated to clarify that users can submit expenses"
- [#14136 [Main] - Bug 659462: [Expense Agent] Add configurable rounding precision for partial-day per diem](../../../../changes/bcapps/14136.md) (code change): "Expense Agent now supports configurable rounding precision for partial-day per diem calculations"
- [#14241 [Expense Agent] Fix corporate card data integrity](../../../../changes/bcapps/14241.md) (code change): "Five corporate card data integrity issues are fixed: settlement membership serialization"
- [#14409 [Main] - Slice 638116: [Expense Agent][VENDOR] Adding interim approver to the workflow (January '27)](../../../../changes/bcapps/14409.md) (code change): "Expense Agent workflow now supports configurable interim approvers"
- [#14492 [Main] Expense Agent: register the Copilot capability as generally available](../../../../changes/bcapps/14492.md) (code change): "Expense Agent Copilot capability is now registered as Generally Available"
- [#14541 [Expense Agent] Send company scope header on company-bound requests](../../../../changes/bcapps/14541.md) (code change): "Expense Agent now sends an X-ERP-Scope header on company-bound requests"
- [#14598 [Expense Agent] Corporate card transactions as expense report lines](../../../../changes/bcapps/14598.md) (code change): "receipts can be matched, attached, and their extracted data applied to expenses"
- [#14706 [main] Clarify Expense Agent evaluation wording](../../../../changes/bcapps/14706.md) (code change): "Expense Agent setup wizard now clarifies that the evaluation is experimental"
- [#14734 [Expense Agent] Expose itemization support and refine validation](../../../../changes/bcapps/14734.md) (code change): "Expenses Agent exposes itemization capability support and refines validation"
- [#14802 Bug 661109: [Expense Agent] Concurrent expense API creates deadlock on Expense Rule Violation: pre-insert ApplyRule(false, true) writes violations under blank Expense No.](../../../../changes/bcapps/14802.md) (code change): "The Expense Agent now uses read isolation for an IsEmpty check"
- [#14839 Bug 660990: [29x][NAV] Track Translation update (AUTODETECTED)](../../../../changes/bcapps/14839.md) (code change): "Create Expense GL Account codeunit in the Expense Agent app now applies safer filtering"
- [#14884 [Expense Agent] Replace the receipt of a corporate card expense](../../../../changes/bcapps/14884.md) (code change): "Expense Agent now supports replacing receipts on corporate card expenses"
- [#15226 [Expense Agent] Lost receipt under the no-receipt limit, and payment changes on manual-expense report lines](../../../../changes/bcapps/15226.md) (code change): "Lost receipt declarations under the no-receipt limit are now preserved when users manually declare them"
- [Quick Tip: What’s in Business Central Update 28.1](../../../../posts/thinkaboutit-be/7920.md) (community post): "Expense Agent automates receipt extraction, categorization, per diem calculation"
- [Quick Tip: What’s in Business Central Update 28.3](../../../../posts/thinkaboutit-be/8022.md) (community post): "Expense Agent adds support for Danish, French, Spanish languages with German coming soon"
- [What's New: User Experience Enhancements (2025 release wave 2)](../../../../videos/_Bv3VX-kkpo.md) (video): "sales order agent; agent instructions; agent assistant instructions"
- [What's new in Expense Agent: Mobile App ( Preview) (2026 release wave 2)](../../../../videos/4TE8uwIi91k.md) (video): "Receipt scanning with auto capture; Bulk receipt upload; Mileage expense creation"
- [Expense Agent: Web App Experience (2026 release wave 1)](../../../../videos/ARKckFygbWQ.md) (video): "receipt capture; receipt extraction; automatic categorization; itemization; compliance rules"
- [Microsoft presents: Behind the scenes of how we build the new Expense Agent](../../../../videos/cVfZoDwKYpI.md) (video): "Expense Agent; Receipt Extraction via AI; Mileage Expense Calculation"
- [Introducing: Expense Agent in Business Central (2026 release wave 1)](../../../../videos/egE6UdOfar0.md) (video): "Introducing: Expense Agent in Business Central (2026 release wave 1)"
- [Episode 516: Business Central Is Transforming Business Management: Insights from Mike Morton](../../../../videos/Hct_HE0KzEc.md) (video): "Expense Agent; Natural Language Invoice Processing; AI-Enhanced Payables Processing"
- [What's new in Expense Agent: Improved Approval Process (2026 release wave 2)](../../../../videos/M0IzeLSn7qU.md) (video): "What's new in Expense Agent: Improved Approval Process"
- [Introducing: Web App for Expense Agent (2026 release wave 1)](../../../../videos/q-udoJPGUKE.md) (video): "Web App for Expense Agent; AI Receipt Extraction; Automatic Expense Report Creation"
- [Introducing: Approvals for the Expense Agent (2026 release wave 1)](../../../../videos/qZALauRY_So.md) (video): "Approvals for the Expense Agent expense agent; workflow; notification; policy compliance"
- [Expense Agent: Per Diem Allowances (2026 release wave 1)](../../../../videos/vyQnSxRGJDA.md) (video): "Per Diem Allowance Calculation; Expense Agent Wizard Configuration"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 4400 "SOA Setup"](../../../../objects/page/4400.md) · captioned "Configure Sales Order Agent" · on [Table 4325 "SOA Setup"](../../../../objects/table/4325.md)
- [Page 4410 "SOA Multi Items Availability"](../../../../objects/page/4410.md) · captioned "Item Availability" · on [Table 27 "Item"](../../../../objects/table/27.md)
- [Page 6996 "Expense Agent Setup"](../../../../objects/page/6996.md) · captioned "Expense Management Setup" · on [Table 6930 "Expense Agent Setup"](../../../../objects/table/6930.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
