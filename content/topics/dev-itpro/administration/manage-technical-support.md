---
id: topic/dev-itpro/administration/manage-technical-support
type: topic
title: Manage technical support
summary: "Technical support management for Business Central: troubleshooting tools, escalating issues to Microsoft, reporting performance problems, and reporting production outages. It answers questions about which diagnostic tool to use, what information to collect, and how admins open support requests."
tier: official
language: en
system: administration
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
  input_hash: 7333347253c72a34285e727d46c68261a3b4cfc0666ccbb53925ea3612ecf49a
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-troubleshooting-overview
    title: Business Central Troubleshooting Tools and Guides
    date: "2026-12-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/raise-support-case
    title: Escalate support issues to Microsoft
    date: "2021-12-29"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/manage-technical-support
    title: Managing technical support
    date: "2023-12-15"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/report-performance-issue
    title: Report a performance issue
    date: "2024-01-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/report-outage
    title: Report Customer Outages
    date: "2025-10-14"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-troubleshooting-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/raise-support-case
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/manage-technical-support
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/report-performance-issue
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/report-outage
  objects: []
  features: []
  topics:
    - topic/dev-itpro/administration
  localizations: []
  videos: []
  posts:
    - post/yzhums-com/75024
  guidelines: []
learn_toc_path:
  - Administration
  - Manage technical support
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/administration
children: []
coverage:
  learn: 5
  code: 0
  video: 0
  blog: 1
  guideline: 0
bc_forms: []
member_hash: 74b06e25253a90a6e8803df77f466b24fede6c794251282d0e1b93aa2aa6fffe
narrative: generated
---

# Manage technical support

> Technical support management for Business Central: troubleshooting tools, escalating issues to Microsoft, reporting performance problems, and reporting production outages. It answers questions about which diagnostic tool to use, what information to collect, and how admins open support requests.

Path: [Administration](../administration.md) > Manage technical support · tier official · system administration · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers how to handle technical problems in Business Central, from first diagnosis to escalation. The "Managing technical support" page gives the general picture: the Help and Support page, telemetry analysis with Application Insights, sandbox environments, event recording and page inspection.

The troubleshooting tools and guides page lists the client and AL tools for gathering information and finding causes, such as copying error dialog details, Page Inspector, Event Recorder, database locks, Performance Profiler and AL Profiler. Use it first to decide which tool fits the problem.

When you cannot solve a problem yourself, the other pages cover escalation. Delegated admins can submit support requests through Partner Center or the Business Central Administration Center. Separate pages explain what to include when reporting a performance issue (profiler results, session details, telemetry logs) and how to report a production outage when users cannot sign in.

## Key points

- Troubleshooting tools include error dialog copy details, Page Inspector, Event Recorder, database locks, Performance Profiler and AL Profiler.
- Telemetry through Application Insights and sandbox environments support analysis and reproduction of problems.
- Delegated admins can submit support requests to Microsoft through Partner Center or the Business Central Administration Center.
- Performance reports should include Performance Profiler (in-client profiler) results, session ID details, telemetry logs and any additional logging.
- Production outages, where users cannot sign in, are reported with the Report Production Outage action in the admin center.
- Internal and delegated administrators can use the outage action, which creates a support ticket and supports incident tracking.
- The Help and Support page is a starting point for support management workflows.

## Learn pages

- [Business Central Troubleshooting Tools and Guides](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-troubleshooting-overview): Find Business Central troubleshooting tools and guides to diagnose client errors, slow on-premises startup, performance issues, and web service failures.
- [Escalate support issues to Microsoft](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/raise-support-case): Learn about how to escalate technical support cases on behalf of your Business Central online customers as the delegated administrator.
  - Delegated admin can submit support request to Microsoft using Partner Center or admin center.
  - Limit: Internal administrator cannot contact Microsoft directly for support.
  - Internal admin must contact their partner to escalate support beyond troubleshooting in admin center.
- [Managing technical support](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/manage-technical-support): Learn about how to support your Business Central users, both online and on-premises, as the internal or delegated administrator.
  - Internal administrator can find technical information in Help and Support page
  - Delegated administrator needs Admin agent or Helpdesk agent setup with delegation privileges
  - Permissions: Delegated admin must have delegation privileges in Partner Center and customer's Business Central
  - Internal admin cannot contact Microsoft directly, must contact partner for escalation
  - Help and Support page shows support contact details if partner provided them
  - Last known error accessible via Help and Support for application errors, not platform errors
  - Delegated admin must remove support contact details, notification recipients, and Application Insights key when ending customer relationship
  - In the observatory: [Page 9511 "Database Locks"](../../../objects/page/9511.md)
- [Report a performance issue](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/report-performance-issue): Learn about how to report a performance issue on behalf of your Business Central online customers as the delegated administrator.
  - Before creating support request for performance issues, use in-client Performance Profiler to self-diagnose.
  - Provide information on what operations aren't performing well and when they occur with UTC timestamps.
  - Step: Go to Help and Support page and note the time in UTC timezone.
  - Step: Enable additional logging under Report a Problem.
  - Step: Note Session ID, Microsoft Entra tenant ID, and Environment name.
  - Step: Enable in-client Performance Profiler and reproduce the issue.
  - Step: Download the profile file for the support request.
  - When creating support request include time enabled, Session ID, tenant ID, environment name, and profile file.
- [Report Customer Outages](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/report-outage): Learn about how to report a suspected service outage on behalf of your Business Central online customers as the delegated administrator.
  - Report Production Outage action creates a support ticket for Microsoft when users cannot sign in to production environments.
  - Step: Select the relevant environment in admin center and choose Support > Report Production Outage.
  - Step: Choose outage type: Unable to sign in (all users) or Can't access API/Web Service.
  - Step: Provide your name, email, phone number, and details about the outage including browsers, errors, and correlation IDs.
  - Step: Add the date and time when the outage began and provide consent before reporting.
  - Limit: Report Production Outage option is not available for sandbox environments.
  - After reporting, view the support ticket ID in the dialog and track progress via the Reported Outages page.

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Dynamics 365 Business Central: Where to find Microsoft’s Contact and Support Numbers?](../../../posts/yzhums-com/75024.md) (community post): "Sales representatives are available Monday-Friday from 6 AM to 3 PM PT at 800-642-7676"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
