---
id: topic/dev-itpro/administration/administer-business-central/environment-types/demo-environments
type: topic
title: Demo environments
summary: "Demo environments for Business Central: how to choose between MDX, prospect trial and sandbox setups, how to set each one up, and how to enhance them with Contoso Coffee demo data, connectivity apps, and Dynamics 365 Sales, Field Service and Dataverse connections."
tier: official
language: en
system: administration
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2027-01-02T00:33:12.258Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 74534cf79b57bc8770d1ec3aa231619580f8dfabac751de7718c925540ecbf2f
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment-extend-enhancements
    title: Add enhancements to Business Central demo environments
    date: "2026-06-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment
    title: Prepare demonstration environments for Business Central
    date: "2026-06-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment-mdx
    title: Set up Microsoft 365 and Business Central demo environments with MDX
    date: "2026-06-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment-trial
    title: Use trial and sandbox demo environments
    date: "2026-06-24"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment-extend-enhancements
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment-mdx
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment-trial
  objects:
    - object/page/2500
    - object/page/20350
  features: []
  topics:
    - topic/dev-itpro/administration/administer-business-central/environment-types
  localizations: []
  videos:
    - video/q2Fu_dqn2qo
  posts:
    - post/thinkaboutit-be/7443
    - post/yzhums-com/70933
    - post/yzhums-com/72433
    - post/yzhums-com/75271
  guidelines: []
learn_toc_path:
  - Administration
  - Administer Business Central
  - Environment types
  - Demo environments
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/administration/administer-business-central/environment-types
children: []
coverage:
  learn: 4
  code: 2
  video: 1
  blog: 4
  guideline: 0
bc_forms:
  - 2500
  - 2502
  - 20350
member_hash: ecd63b9d634998c441c24d50801a43cc4e0cedda6cbd2962c5488831970446eb
narrative: generated
---

# Demo environments

> Demo environments for Business Central: how to choose between MDX, prospect trial and sandbox setups, how to set each one up, and how to enhance them with Contoso Coffee demo data, connectivity apps, and Dynamics 365 Sales, Field Service and Dataverse connections.

Path: [Administration](../../../administration.md) > [Administer Business Central](../../administer-business-central.md) > [Environment types](../environment-types.md) > Demo environments · tier official · system administration · narrative **unreviewed** (model text not yet checked)

## Overview

This section helps partners and resellers prepare environments for showing Business Central. It compares three approaches (an MDX demo environment, a prospect trial, and a sandbox environment) so you can pick one based on your demo goals, how much control you need, and your timeline.

Each approach has its own page. One covers MDX (Microsoft Demo Experience), which gives repeatable demos of Business Central with Microsoft 365 apps and services in independent Azure tenants. Another covers trial and sandbox options: signing a prospect up for a trial, extending it, or setting up a sandbox in an existing tenant using partner sandbox licenses. A further page covers enhancements, such as Contoso Coffee demo data, connectivity apps and integrations.

Start with the comparison page to choose an approach, then go to the setup page for that approach. Use the enhancements page afterwards to make the demo richer.

## Key points

- Three demo approaches are compared: MDX demo environment, prospect trial, and sandbox environment.
- MDX sets up repeatable demos with Business Central and Microsoft 365 apps in independent Azure tenants, aimed at partners and resellers.
- MDX setup topics include the premium user experience, Contoso Coffee Demo Data, connectivity apps, Dynamics 365 Sales Professional integration, Microsoft Edge profiles and performance optimization.
- Trials let you show prospects Business Central in their own organization, with prospect trial signup and trial extension.
- Sandbox environments suit isolated demo scenarios inside existing tenants and use partner sandbox licenses.
- Demo environments can be enhanced with Contoso Coffee demo data, Dynamics 365 Sales and Field Service integrations, and Dataverse connections.
- The enhancements page also mentions sandbox environment and environment reset.

## Learn pages

- [Add enhancements to Business Central demo environments](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment-extend-enhancements): Enhance your demo environments with Contoso Coffee data, connectivity apps, Dynamics 365 Sales integration, and Field Service capabilities.
  - Contoso Coffee Demo Data app adds demo data to showcase advanced manufacturing and supply chain features.
  - Connectivity apps let you demonstrate integrations and connected scenarios between Business Central and other apps.
  - Step: Sign up for Dynamics 365 Sales Professional trial using your Microsoft demo account admin credentials.
  - Step: In Power Platform admin center, install Field Service app to Sales trial environment from Marketplace.
  - Step: Open Assisted Setup in Business Central and select setup for Dataverse connection first.
  - Step: Complete Sales integration setup before Field Service setup, as Field Service setup depends on it.
  - After setup, Business Central, Sales, and Field Service share data through Dataverse for end-to-end scenarios.
  - Convert trial environments to sandbox environments to reset data and demo different Dynamics 365 app combinations.
- [Prepare demonstration environments for Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment): Learn about options for setting up Dynamics 365 Business Central online demo environments that help turn prospects into customers.
  - MDX approach provides full tenant control and works best for repeatable partner-controlled demos lasting 90 days or one year.
  - Prospect trial approach enables quick evaluation in prospect's own organization and can convert to paid subscription.
  - Sandbox approach provides unlimited duration and full tenant control for tailored or side-by-side demo scenarios.
  - Prerequisite: MDX approach requires Partner Center enrollment; prospect trial requires prospect email account; sandbox requires existing Business Central tenant.
- [Set up Microsoft 365 and Business Central demo environments with MDX](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment-mdx): Create and configure Business Central demonstration environments with Microsoft demo experience (MDX) for presales.
  - Prerequisite: You must be enrolled in Microsoft Partner Center to use MDX for creating demo environments.
  - MDX lets partners create repeatable demos in independent Azure tenants that you fully control.
  - Limit: MDX environments expire after 90 days or one year depending on tenant type; data is lost if prospect uses them for business.
  - Demonstration company in MDX can be used indefinitely if accessed couple of times per week until tenant expires.
  - Trial experience in actual Business Central expires after 30 days and can be extended or replaced with new environment.
  - Limit: MDX account has access to limited number of 90-day and one-year tenants at any time; limits on daily and monthly creation.
  - Step: Enable Premium user experience in Company Information page and add data for evaluation scenarios.
  - Use Microsoft Edge profiles to switch between demo and partner accounts without private browsing for better performance.
- [Use trial and sandbox demo environments](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/demo-environment-trial): Add Business Central trials to prospect organizations or set up sandbox-based demo environments for advanced scenarios.
  - Prospect trial option lets you add Business Central trial directly to prospect's organization for evaluation.
  - Limit: Prospect trial lasts up to 60 days; if extended once and still uncertain, prospect must contact partner.
  - Sandbox environments are ideal for demos when you already have a Business Central tenant and want isolated scenarios.
  - Prerequisite: For sandbox demos, you must already have an existing Business Central tenant.
  - Limit: Sandbox environments have limited functionality and performance compared to production environments.
  - Partners can request dedicated partner sandbox licenses starting February 2022 to set up more sandbox environments.

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [How Do I: Create a Business Central Trial From Scratch](../../../../../posts/thinkaboutit-be/7443.md) (community post): "Trial timer activates only when creating a new company beyond the default Cronus demo company"
- [The public preview for Dynamics 365 Business Central 2026 release wave 1 (BC28) is available](../../../../../posts/yzhums-com/70933.md) (community post): "Public preview for BC28 (W1 28.0) can be created in the Business Central admin center"
- [How to create a new Demo & Trial Business Central tenant via Microsoft Demo eXperiences (MDX) – formerly CDX](../../../../../posts/yzhums-com/72433.md) (community post): "Creating a trial Business Central tenant via Microsoft Demo eXperiences"
- [The Early Access Preview for Dynamics 365 Business Central 2026 release wave 2 (BC29) is available](../../../../../posts/yzhums-com/75271.md) (community post): "Early Access Preview sandboxes for BC29 can only be created with the US, DE or GB localization"
- [What's New: Enhanced Demo Data (2026 release wave 1)](../../../../../videos/q2Fu_dqn2qo.md) (video): "Enhanced Demo Data; Fixed Assets Transaction Demo Data; demo tool"

## Business Central pages and reports

The pages, reports and queries this hub's Learn pages name (ms.search.form, API reference), joined to the code by exact object id (data/index/docs-objects.json); a page shows the table it runs on.

- [Page 2500 "Extension Management"](../../../../../objects/page/2500.md)
- [Page 20350 "Connectivity Apps"](../../../../../objects/page/20350.md) · on [Table 20350 "Connectivity App"](../../../../../objects/table/20350.md)

Learn also names 1 object with no object page: page/2502.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
