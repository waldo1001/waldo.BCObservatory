---
id: topic/dev-itpro/business-central-on-premises/administration/configuring-user-authentication
type: topic
title: Configuring user authentication
summary: "Learn section Business Central on-premises > Administration > Configuring user authentication: 5 Microsoft Learn pages in 1 subtopics. Index of what Learn documents here, linked to Learn."
tier: official
language: en
system: administration
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-30T01:10:58.009Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 01907d05d59c07b0c7c47d78e0af9b157d9cafeed447f76cfa64b3bce7ef312c
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/authenticating-users-with-azure-ad-overview
    title: Authenticating Business Central Users with Microsoft Entra ID
    date: "2024-04-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/users-credential-types
    title: Authentication and credential types
    date: "2024-09-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/authenticating-users-with-azure-ad-openid-connect
    title: Configure Microsoft Entra authentication with OpenID Connect
    date: "2025-01-21"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/authenticating-users-with-azure-active-directory
    title: User Authentication with Microsoft Entra ID for Single Sign-on
    date: "2024-04-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/authenticating-users-with-navuserpassword
    title: User Authentication with NavUserPassword
    date: "2024-06-24"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/users-credential-types
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/authenticating-users-with-navuserpassword
  objects: []
  features: []
  topics:
    - topic/dev-itpro/business-central-on-premises/administration
    - topic/dev-itpro/business-central-on-premises/administration/configuring-user-authentication/authenticating-with-microsoft-entra-id
  localizations: []
  videos: []
  posts:
    - post/yzhums-com/63097
    - post/yzhums-com/67043
  guidelines: []
learn_toc_path:
  - Business Central on-premises
  - Administration
  - Configuring user authentication
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/business-central-on-premises/administration
children:
  - topic/dev-itpro/business-central-on-premises/administration/configuring-user-authentication/authenticating-with-microsoft-entra-id
coverage:
  learn: 5
  code: 0
  video: 0
  blog: 2
  guideline: 0
bc_forms: []
member_hash: 01907d05d59c07b0c7c47d78e0af9b157d9cafeed447f76cfa64b3bce7ef312c
narrative: none
---

# Configuring user authentication

> Learn section Business Central on-premises > Administration > Configuring user authentication: 5 Microsoft Learn pages in 1 subtopics. Index of what Learn documents here, linked to Learn.

Path: [Business Central on-premises](../../business-central-on-premises.md) > [Administration](../administration.md) > Configuring user authentication · tier official · system administration · no narrative yet

## Subtopics

- [Authenticating with Microsoft Entra ID](configuring-user-authentication/authenticating-with-microsoft-entra-id.md) (3 pages)

## More Learn pages

- [Authentication and credential types](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/users-credential-types): This article explains how the credential authorization mechanism works for users of Business Central and how to configure credential types for on-premises.
- [User Authentication with NavUserPassword](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/administration/authenticating-users-with-navuserpassword): Learn how to set up NAVUserPassword for authenticating users.
  - NavUserPassword is an authentication method handled by the server where user names and passwords are configured inside Business Central only, not based on Windows users or Active Directory.
  - Prerequisite: Security certificates must be obtained and set up on the Business Central deployment to secure client connections over a wide area network.
  - Step: Open the Business Central client and go to the Users page to open your user account.
  - Step: Use the Administration Shell or Administration Tool to set the ClientServicesCredentialType parameter to NavUserPassword on the server instance.
  - Step: Restart the server instance after changing the credential type configuration.
  - Step: Open the navsettings.json file for the web server and set the ClientServicesCredentialType key value to NavUserPassword.
  - After switching to NavUserPassword authentication, set up other Business Central users with a Business Central password to allow them to sign in.

Key facts from Microsoft Learn (CC BY 4.0), in our own words (D106); open the page for the full text.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [Dynamics 365 Business Central: How to quickly change your password](../../../../posts/yzhums-com/63097.md) (community post): "Business Central online requires work or school email addresses, not consumer services"
- [Dynamics 365 Business Central: Quickly find the Tenant ID, Azure AD Instance, and Tenant Scope from the domain (tenant) name without signing in](../../../../posts/yzhums-com/67043.md) (community post): "find a Business Central tenant's ID, Azure AD instance, and tenant scope"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
