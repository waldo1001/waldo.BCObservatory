---
id: topic/business-central/business-functionality/expense-management-preview/work-with-expense-agent
type: topic
title: Work with Expense Agent
summary: Expense Agent is an AI-powered Business Central app for employees and approvers, part of Expense management (preview). It covers capturing receipts and mileage, reviewing and editing expenses, creating expense reports and travel requests, approving them, and using the iOS and Android mobile app (preview).
tier: official
language: en
system: copilot
review:
  state: reviewed
  by: opus
  at: "2026-11-30T15:08:42.048Z"
  flags: []
generated:
  at: "2026-12-12T01:08:55.831Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 26e15d41839da9ef43c7d3fefa036446a74cd426d27bfdc9b5687b0c1b0ab4f6
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-approve-reports
    title: Approve Expense Reports and Travel Requests
    date: "2026-11-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-expense-reports
    title: Create and Submit Expense Reports in Expense Agent
    date: "2026-11-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-travel-requests
    title: Create and Submit Travel Requests in Expense Agent
    date: "2026-11-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-overview
    title: Expense Agent Overview for Business Central
    date: "2026-11-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-edit-expenses
    title: Review and Edit Expenses in Expense Agent
    date: "2026-10-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-upload-receipts
    title: Upload Receipts and Create Mileage Expenses
    date: "2026-11-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-mobile-app
    title: Use the Expense Agent Mobile App (preview)
    date: "2026-11-04"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-approve-reports
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-expense-reports
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-travel-requests
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-overview
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-edit-expenses
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-upload-receipts
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-mobile-app
  objects: []
  features: []
  topics:
    - topic/business-central/business-functionality/expense-management-preview
  localizations: []
  videos:
    - video/54uIhzZq3Os
    - video/Fz8NLByllRc
    - video/M0IzeLSn7qU
    - video/P1V4jy08YM8
    - video/pjML7lXSsd0
    - video/s3d9vW6tuT8
    - video/vyQnSxRGJDA
  posts: []
  guidelines: []
  changes:
    - change/bcapps/12544
    - change/bcapps/13673
    - change/bcapps/13925
    - change/bcapps/14295
    - change/bcapps/14335
    - change/bcapps/14344
    - change/bcapps/14817
    - change/bcapps/14882
    - change/bcapps/14946
learn_toc_path:
  - Business functionality
  - Expense management (preview)
  - Work with Expense Agent
toc_file: business-central/TOC.md
parent: topic/business-central/business-functionality/expense-management-preview
children: []
coverage:
  learn: 7
  code: 0
  video: 7
  blog: 0
  guideline: 0
bc_forms: []
member_hash: 78c387cd1c243c7a1fdefff10ea067fe5ac3d94881acba96f697b16bf266904e
narrative: generated
---

# Work with Expense Agent

> Expense Agent is an AI-powered Business Central app for employees and approvers, part of Expense management (preview). It covers capturing receipts and mileage, reviewing and editing expenses, creating expense reports and travel requests, approving them, and using the iOS and Android mobile app (preview).

Path: [Business functionality](../../business-functionality.md) > [Expense management (preview)](../expense-management-preview.md) > Work with Expense Agent · tier official · system copilot · narrative reviewed (checked by Opus)

## Overview

Expense Agent helps employees manage business expenses in Business Central. It scans receipts with AI, tracks spending, supports mileage expenses, and groups expenses into reports that are checked against company policy before submission. Travel requests let employees get approval for trips before they incur costs.

The pages follow the expense workflow. Start with the overview, then read about uploading receipts and creating mileage expenses, and reviewing and editing expenses. Next come creating and submitting expense reports and travel requests. The approval page is for approvers. The mobile app page covers the same tasks on iOS and Android, including offline use.

## Key points

- Expense Agent scans receipt images with AI and extracts merchant, amount, date, and category.
- Mileage expenses are created from trip details, with automatic distance calculation and currency conversion.
- Expenses can be edited, categorized, or deleted, and AI-flagged issues resolved, before submission. VAT is captured and displayed.
- Expense reports can be created automatically or organized manually, with expenses moved between draft reports. Policy is evaluated before submission, and a history timeline is available.
- Travel requests cover traveler details, per diem allowances, and estimated expenses, and go through an approval workflow.
- Approvers can approve or send back expense reports and travel requests with comments. They can also review compliance warnings and approval history, and the page covers interim approval workflows.
- The mobile app (preview) for iOS and Android offers camera capture with edge detection, multipage scanning, AI-suggested details, mileage calculation, travel planning, and offline capability.

## Learn pages

- [Approve Expense Reports and Travel Requests](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-approve-reports): Review expense reports, policy results, and planned travel in Expense Agent. Approve reports and travel requests or send them back with comments.
- [Create and Submit Expense Reports in Expense Agent](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-expense-reports): Learn how to create expense reports, add expenses, move expenses between reports, and submit reports for approval in Expense Agent.
- [Create and Submit Travel Requests in Expense Agent](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-travel-requests): Plan a business trip in Expense Agent, estimate costs, add travelers and per diem details, and submit a travel request before you incur expenses.
- [Expense Agent Overview for Business Central](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-overview): Use Expense Agent to capture receipts, track expenses, plan travel requests, and submit expense reports for approval with Business Central.
- [Review and Edit Expenses in Expense Agent](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-edit-expenses): Review and edit expense details in Expense Agent after AI receipt scanning or manual entry. Update the vendor, amount, category, and other fields.
- [Upload Receipts and Create Mileage Expenses](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-upload-receipts): Upload receipts to Expense Agent for AI extraction or create mileage expenses with route-based distance calculation in the web app.
  - In the observatory: [Page 7128 "Mileage Rate Setup"](../../../../objects/page/7128.md)
- [Use the Expense Agent Mobile App (preview)](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-mobile-app): Capture receipts on the go with the Business Central Expenses mobile app for iOS and Android, featuring document scanning and offline support.
  - In the observatory: [Page 7128 "Mileage Rate Setup"](../../../../objects/page/7128.md)

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#12544 Slice 626931: [Expense Agent] Lost receipt workflow and document creation (November '26)](../../../../changes/bcapps/12544.md) (code change): "selecting a 'No Receipt' option, which generates a standardized document"
- [#13673 Expose active expense approver and expense app navigation](../../../../changes/bcapps/13673.md) (code change): "The Expense Reports API now exposes activeApproverExpenseUserNo"
- [#13925 [29x]-Bug 658773: Mileage: starting/ending point addresses over 50 characters fail to save on report lines (BC Text[50] limit not enforced)](../../../../changes/bcapps/13925.md) (code change): "Fixes mileage starting and ending point addresses longer than 50 characters"
- [#14295 [Main] Expense Management: make core expense business objects public](../../../../changes/bcapps/14295.md) (code change): "Expense Management core business objects are now publicly accessible for extensions"
- [#14335 [Main] Expense Management: make Expense Management Setup public; keep agent and corporate card surface internal](../../../../changes/bcapps/14335.md) (code change): "Table 6930 Expense Agent Setup, which holds company-wide expense management settings, is now public"
- [#14344 [SOA] Keep setup buffer current after instruction sync (AB#660003)](../../../../changes/bcapps/14344.md) (code change): "The SOA Setup timestamp helper now saves through the caller's buffer"
- [#14817 [Expense Agent] Provider-specific corporate card identification, numbering, and samples](../../../../changes/bcapps/14817.md) (code change): "enhanced setup flows, sample scenarios, and navigation between providers"
- [#14882 Bug 660990: [29x][NAV] Track Translation update (AUTODETECTED)](../../../../changes/bcapps/14882.md) (code change): "Affects the Expense Agent setup"
- [#14946 [Expense Agent] Show actionable errors when ERP registration fails](../../../../changes/bcapps/14946.md) (code change): "environment registration fails, helping admins diagnose permission"
- [Expense Agent: Finance Controlling (2026 release wave 1)](../../../../videos/54uIhzZq3Os.md) (video): "Expense Agent; Default dimensions on employee records; Billable information on expenses"
- [Expense Agent: Mileage Allowances (2026 release wave 1)](../../../../videos/Fz8NLByllRc.md) (video): "Automatic mileage rate calculation; Round trip toggle; Mileage rate configuration"
- [What's new in Expense Agent: Improved Approval Process (2026 release wave 2)](../../../../videos/M0IzeLSn7qU.md) (video): "Expense Agent; approval process; audit trail; delegated approvers"
- [Expense Agent: Configuration (2026 release wave 1)](../../../../videos/P1V4jy08YM8.md) (video): "Expense Agent; approval workflow; posting groups; mileage expenses; per diem"
- [Introducing: Expense Management (2026 release wave 1)](../../../../videos/pjML7lXSsd0.md) (video): "Expense approval workflow; Credit card provider integration; Expense management rules"
- [What's new in Expense Agent: Use Travel Request (2026 release wave 2)](../../../../videos/s3d9vW6tuT8.md) (video): "Travel Request; Travel Request Line Items; Expense Ledger Entries"
- [Expense Agent: Per Diem Allowances (2026 release wave 1)](../../../../videos/vyQnSxRGJDA.md) (video): "wizard configuration; location detection; travel policy setup"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
