---
id: topic/business-central/business-functionality/expense-management-preview/work-with-expense-agent
type: topic
title: Work with Expense Agent
summary: Expense Agent in Business Central (preview) is an AI-powered app for capturing receipts, creating and editing expenses, building expense reports and travel requests, and approving them. This section answers how-to questions for employees and approvers, on desktop and on the mobile app.
tier: official
language: en
system: copilot
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-30T09:04:08.828Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 36fd46657ae35d7019c259328d446a151d445ee2fd50cd6b023966232ea8fafa
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-approve-reports
    title: Approve Expense Reports and Travel Requests
    date: "2026-12-03"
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
    date: "2026-11-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-overview
    title: Expense Agent Overview for Business Central
    date: "2026-12-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-edit-expenses
    title: Review and Edit Expenses in Expense Agent
    date: "2026-12-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-upload-receipts
    title: Upload Receipts and Create Expenses in Expense Agent
    date: "2026-12-03"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-mobile-app
    title: Use the Expense Agent Mobile App (preview)
    date: "2026-12-03"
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
    - video/q-udoJPGUKE
  posts:
    - post/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-4301562050938159536--2f22daf241
  guidelines: []
  changes:
    - change/bcapps/12544
    - change/bcapps/12599
    - change/bcapps/12670
    - change/bcapps/12763
    - change/bcapps/12810
    - change/bcapps/14022
    - change/bcapps/14295
    - change/bcapps/14314
    - change/bcapps/14335
    - change/bcapps/14346
    - change/bcapps/14725
    - change/bcapps/14982
    - change/bcapps/15013
    - change/bcapps/15382
    - change/bcapps/15633
    - change/bcapps/15718
    - change/bcapps/15722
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
  video: 1
  blog: 1
  guideline: 0
bc_forms: []
member_hash: 78c387cd1c243c7a1fdefff10ea067fe5ac3d94881acba96f697b16bf266904e
narrative: generated
---

# Work with Expense Agent

> Expense Agent in Business Central (preview) is an AI-powered app for capturing receipts, creating and editing expenses, building expense reports and travel requests, and approving them. This section answers how-to questions for employees and approvers, on desktop and on the mobile app.

Path: [Business functionality](../../business-functionality.md) > [Expense management (preview)](../expense-management-preview.md) > Work with Expense Agent · tier official · system copilot · narrative **unreviewed** (model text not yet checked)

## Overview

Expense Agent helps employees record spending and submit it for approval in Business Central. It scans receipts with AI, extracts details such as merchant and transaction date, and adds the resulting expenses to draft reports. It also covers mileage expenses, expenses without receipts, and policy checking.

The pages follow the order of the work. Start with the overview. Then read how to upload receipts and create expenses, and how to review and edit them. Next come creating and submitting expense reports, and creating and submitting travel requests. The approval page is for approvers. A separate page covers the mobile app for iOS and Android, which is in preview.

Travel requests are used to get a trip approved before expenses are incurred. Once a request is approved, linked expense reports can be generated from it.

## Key points

- Receipt upload uses AI scanning to extract merchant name and transaction date, assign a category, and add the expense to a draft report.
- Other expense types: mileage expenses, and declarations for expenses with no receipt or a lost receipt. Currency conversion is automatic, and VAT reclaim is identified.
- Reviewing expenses: edit merchant, amount, date, category and payment method, check receipt proof, delete expenses, and resolve AI-flagged issues before submission.
- Expense reports: the agent creates draft reports based on expense dates and handles reports linked to travel requests. You can rename reports, add expenses, move expenses between reports, and check policies before submitting.
- Travel requests: add travelers, estimated costs and per diem details. You can edit drafts, revise returned requests, and match receipts. Approved requests lead to linked expense reports.
- Approvers work from an approval queue. They see compliance warnings and policy flags and review lost-receipt declarations. They can approve with policy issues, send reports back for corrections, or decide on travel requests.
- The mobile app (preview, iOS and Android) offers receipt capture with live edge detection, multi-page scanning, photo and PDF upload, mileage, travel request planning, report submission, approvals and offline support.

## Learn pages

- [Approve Expense Reports and Travel Requests](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-approve-reports): Review expense reports, policy results, and planned travel in Expense Agent. Approve reports and travel requests or send them back with comments.
- [Create and Submit Expense Reports in Expense Agent](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-expense-reports): Learn how to create expense reports, add expenses, move expenses between reports, and submit reports for approval in Expense Agent.
- [Create and Submit Travel Requests in Expense Agent](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-travel-requests): Plan a business trip in Expense Agent, estimate costs, add travelers and per diem details, and submit a travel request before you incur expenses.
- [Expense Agent Overview for Business Central](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-overview): Use Expense Agent to capture receipts, track expenses, plan travel requests, and submit expense reports for approval with Business Central.
- [Review and Edit Expenses in Expense Agent](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-edit-expenses): Review and edit expense details in Expense Agent after AI receipt scanning or manual entry. Update the vendor, amount, category, and other fields.
- [Upload Receipts and Create Expenses in Expense Agent](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-upload-receipts): Upload receipts for AI extraction, create mileage expenses, or record expenses without an original receipt under your organization's policy in Expense Agent.
  - In the observatory: [Page 7128 "Mileage Rate Setup"](../../../../objects/page/7128.md)
- [Use the Expense Agent Mobile App (preview)](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-mobile-app): Capture receipts on the go with the Business Central Expenses mobile app for iOS and Android, featuring document scanning and offline support.
  - In the observatory: [Page 7128 "Mileage Rate Setup"](../../../../objects/page/7128.md)

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#12544 Slice 626931: [Expense Agent] Lost receipt workflow and document creation (November '26)](../../../../changes/bcapps/12544.md) (code change): "The Expense Agent now allows users to submit expenses without a receipt"
- [#12599 [Master] - Slice 629913: [Expense Agent][VENDOR] Enforced background itemization required for approvals](../../../../changes/bcapps/12599.md) (code change): "Expense Agent now requires itemization when an enabled Expense Policy applies"
- [#12670 [Master] - Slice 580818: [Expense Management][VENDOR] Role Centers updates 💸](../../../../changes/bcapps/12670.md) (code change): "Expense Management role centers now display activity cues showing expense report statuses"
- [#12763 [Master] - Bug 654021: [Expense Agent] [Professional] Online: Creating Production - Setup Data Only Company with Delegated Admin access: "'IndirectInsert' permission on TableData 6913 'Expense Pmt Method" - 2610091420000495](../../../../changes/bcapps/12763.md) (code change): "Expense Agent delegated admin partner entitlements are updated to grant Expense Management Admin"
- [#12810 ExpenseAgent-CAUS-default-VAT-setup-fails](../../../../changes/bcapps/12810.md) (code change): "Fixes the Expense Agent default VAT setup failing"
- [#14022 [Expense Agent] Travel request fixes: deletion after cancel, linked reports, approver audit user, closure history](../../../../changes/bcapps/14022.md) (code change): "Travel requests can now be deleted after linked posted reports"
- [#14295 [Main] Expense Management: make core expense business objects public](../../../../changes/bcapps/14295.md) (code change): "Expense Management core business objects are now publicly accessible"
- [#14314 Update expense category and subcategory descriptions](../../../../changes/bcapps/14314.md) (code change): "Expense category and subcategory descriptions are clarified"
- [#14335 [Main] Expense Management: make Expense Management Setup public; keep agent and corporate card surface internal](../../../../changes/bcapps/14335.md) (code change): "Expense Agent Setup table made public for expense management settings"
- [#14346 [Main] Expense Management: add partner extension events and make Create Expense Report public](../../../../changes/bcapps/14346.md) (code change): "Expense management adds integration events for partners to customize expense report"
- [#14725 [SOA] Fail fast after technical item search errors](../../../../changes/bcapps/14725.md) (code change): "Sales Order Agent now fails fast and shows a clear error after the first technical item search failure"
- [#14982 [Main] - Bug 651044: [Expense Agent] Enforce attestation statement rule violation](../../../../changes/bcapps/14982.md) (code change): "Enforce attestation statement rule violation. Expense reports now enforce a rule violation"
- [#15013 Deliverable 660642: Handle Receipt number required vs. no receipt](../../../../changes/bcapps/15013.md) (code change): "Handle Receipt number required vs. no receipt. Backport to 29.x: expense rule validation"
- [#15382 [Expense Agent] Trip time zones for travel requests and per diem](../../../../changes/bcapps/15382.md) (code change): "Per diem days, amounts and Expense Date now use the traveler's local calendar days"
- [#15633 [Main]-Slice 638116: [Expense Agent][VENDOR] Adding interim approver to the workflow (January '27)](../../../../changes/bcapps/15633.md) (code change): "Adding interim approver to the workflow"
- [#15718 [Main] - Bug 624708: [Expense Management] Users sync - There should be a configuration wizard to ask if the Employees should be created behind if no match is found](../../../../changes/bcapps/15718.md) (code change): "configuration wizard to ask if the Employees should be created"
- [#15722 [Main] - Bug 665305: [Expense Management] [UX] Canceled Posted Expense Report - Disable an action and consider showing the status in General tab](../../../../changes/bcapps/15722.md) (code change): "Posted Expense Report card now shows the canceled status"
- [Expense Agent just got half as expensive, and you can now try it for free](../../../../posts/mohana-blog/tag-blogger-com-1999-blog-1492436440038408053-post-4301562050938159536--2f22daf241.md) (community post): "Free trial of 50 expenses allows full workflow evaluation"
- [Introducing: Web App for Expense Agent (2026 release wave 1)](../../../../videos/q-udoJPGUKE.md) (video): "Web App for Expense Agent; AI Receipt Extraction"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
