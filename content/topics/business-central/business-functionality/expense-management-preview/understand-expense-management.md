---
id: topic/business-central/business-functionality/expense-management-preview/understand-expense-management
type: topic
title: Understand expense management
summary: "Expense Agent concepts in Business Central (preview): how the AI agent processes receipts and emails, how expense reports move through approval statuses, how policy compliance is evaluated, and responsible AI details. It answers conceptual questions about what the agent does and how reports are reviewed."
tier: official
language: en
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-15T01:01:40.444Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 4aef1d2031c788c41ee204f76a04c7ef93610ffe59ff7c318d5d4bd3cbebccc4
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent
    title: Expense Agent Overview in Business Central
    date: "2026-11-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-management-approval-flows
    title: Expense Report Approval Flows and Statuses
    date: "2026-12-03"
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
    url: https://learn.microsoft.com/dynamics365/business-central/expense-management/faqs-expense-agent
    title: Responsible AI FAQ for Expense Agent (preview)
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
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-management-approval-flows
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-management-agent
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/faqs-expense-agent
    - https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-policy-compliance
  objects:
    - object/page/4400
    - object/page/4410
    - object/page/6996
  features: []
  topics:
    - topic/business-central/business-functionality/expense-management-preview
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Business functionality
  - Expense management (preview)
  - Understand expense management
toc_file: business-central/TOC.md
parent: topic/business-central/business-functionality/expense-management-preview
children: []
coverage:
  learn: 5
  code: 3
  video: 0
  blog: 0
  guideline: 0
bc_forms:
  - 4400
  - 4410
  - 6996
member_hash: 3ad1a17c24c3ec51631a4da114bbe5cd3608fe9f08ece4c389a20c7144c1a9f3
narrative: generated
---

# Understand expense management

> Expense Agent concepts in Business Central (preview): how the AI agent processes receipts and emails, how expense reports move through approval statuses, how policy compliance is evaluated, and responsible AI details. It answers conceptual questions about what the agent does and how reports are reviewed.

Path: [Business functionality](../../business-functionality.md) > [Expense management (preview)](../expense-management-preview.md) > Understand expense management · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

Expense Agent is an AI-powered agent that turns receipts into expense reports in Business Central. It extracts receipt data, categorizes and itemizes expenses, calculates per diem and mileage, and prepares reports for human review and approval. Employees can submit receipts through a web app, a mobile app, or email, and they do not need a Business Central license.

The pages in this section explain the agent from several sides. The overview page is the best starting point. The email page describes how the agent detects expense emails, creates records, assigns them to reports, and sends confirmations and reminders. The approval page covers report statuses and how flows differ between Expense Agent, traditional approval, and no approval. The policy compliance page explains how rules and AI-assisted policies evaluate expenses. The Responsible AI FAQ describes the system's purpose and its human review step.

A practical reading order is: overview, email processing, policy compliance, approval flows and statuses, then the Responsible AI FAQ.

## Key points

- Expense Agent extracts receipt data, categorizes expenses, itemizes them, and creates expense reports for review and approval.
- Employees submit receipts by web app, mobile app, or email and do not need a Business Central license.
- The agent also supports per diem and mileage calculation.
- Email processing covers monitoring for expense emails, automatic expense creation, report assignment, confirmation emails, reminders, and access control.
- Expense report statuses are Open, Released, Pending Approval, Interim Approved, Approved, and Rejected.
- Status behavior differs between Expense Agent approval, traditional approval workflow, and no-approval setups.
- Approval topics include interim approver assignment, lost-receipt declaration approval, and report release checks.
- Policy compliance combines deterministic Expense Management Rules with AI-assisted policy evaluation, records a policy snapshot, and can require receipt proof or drive itemization.

## Learn pages

- [Expense Agent Overview in Business Central](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent): Learn how the Expense Agent automates expense processing, including receipt intake, data extraction, categorization, and expense report creation.
- [Expense Report Approval Flows and Statuses](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-management-approval-flows): Understand expense report statuses and the actions that move reports through preparation, approval, correction, and posting in Business Central.
  - In the observatory: [Page 6910 "Expense Report"](../../../../objects/page/6910.md), [Page 6980 "Manager Expense Report"](../../../../objects/page/6980.md)
- [How the Expense Agent Processes Emails](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-management-agent): Learn how Expense Agent monitors a mailbox, creates expenses from emails, and sends reminders about open expense reports.
- [Responsible AI FAQ for Expense Agent (preview)](https://learn.microsoft.com/dynamics365/business-central/expense-management/faqs-expense-agent): Learn how AI automates expenses processing in Business Central, including setup, capabilities, limitations, and responsible use.
- [Understand Policy Compliance in Expense Agent](https://learn.microsoft.com/dynamics365/business-central/expense-management/expense-agent-policy-compliance): Learn how Expense Agent applies real-time expense rules and uses AI to evaluate your organization's natural-language expense policies.

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 4400 "SOA Setup"](../../../../objects/page/4400.md) · captioned "Configure Sales Order Agent" · on [Table 4325 "SOA Setup"](../../../../objects/table/4325.md)
- [Page 4410 "SOA Multi Items Availability"](../../../../objects/page/4410.md) · captioned "Item Availability" · on [Table 27 "Item"](../../../../objects/table/27.md)
- [Page 6996 "Expense Agent Setup"](../../../../objects/page/6996.md) · captioned "Expense Management Setup" · on [Table 6930 "Expense Agent Setup"](../../../../objects/table/6930.md)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
