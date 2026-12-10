---
id: topic/dev-itpro/business-central-on-premises/deployment/business-central-mobile-app
type: topic
title: Business Central mobile app
summary: The Business Central mobile app section for on-premises deployments covers installing the app on iOS, Android, and Windows devices, using HTTPS and certificates, and troubleshooting. It also gives development guidance for tablet and phone interfaces. It answers setup, security, and problem-solving questions.
tier: official
language: en
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-10T01:08:29.588Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 66cf0040fc691abeed53a84421db09a9f0281220d642d693c9edc074de4bcd74
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-introducing-business-central-mobile-app
    title: Business Central Mobile App Development Overview
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/install-business-central-app
    title: Install the Business Central Mobile app
    date: "2024-01-08"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-troubleshooting-the-mobile-app
    title: Troubleshooting the Business Central Mobile App On-Premises
    date: "2026-08-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-using-https-and-certificates-mobile-app
    title: Using HTTPS and Certificates in Business Central Mobile App
    date: "2021-04-01"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-introducing-business-central-mobile-app
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/install-business-central-app
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-troubleshooting-the-mobile-app
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-using-https-and-certificates-mobile-app
  objects: []
  features: []
  topics:
    - topic/dev-itpro/business-central-on-premises/deployment
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Business Central on-premises
  - Deployment
  - Business Central mobile app
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/business-central-on-premises/deployment
children: []
coverage:
  learn: 4
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: afc3fdf78d13c9ae1d41ded22c63367b849668020da455b7c0e53bd43bfdd7a9
narrative: generated
---

# Business Central mobile app

> The Business Central mobile app section for on-premises deployments covers installing the app on iOS, Android, and Windows devices, using HTTPS and certificates, and troubleshooting. It also gives development guidance for tablet and phone interfaces. It answers setup, security, and problem-solving questions.

Path: [Business Central on-premises](../../business-central-on-premises.md) > [Deployment](../deployment.md) > Business Central mobile app · tier official · system none · narrative **unreviewed** (model text not yet checked)

## Overview

This section explains how to deploy and support the Business Central mobile app against an on-premises installation. It covers installing the app on iOS, Android, and Windows devices, the web server settings that are required, and secure connections with HTTPS and certificates.

The development overview describes how to design for tablet and phone interfaces, plan authentication through Microsoft Entra, and adapt pages and Role Centers for small screens and focused mobile tasks. A separate troubleshooting page covers common on-premises problems.

Start with the installation page to get devices connected. Then review the HTTPS and certificates page before moving to production. Use the troubleshooting page when something fails, and the development overview when you tailor pages for mobile.

## Key points

- The install page covers iOS, Android, and Windows 10 apps for on-premises deployments.
- Web server setup needs SSL configuration and navsettings.json settings.
- The install guidance mentions 2021 release wave 1 and 2, and versions 18 and 19.
- The mobile app supports HTTPS and security certificates for secure connections.
- Self-signed certificates are recommended only for testing, never for production.
- Troubleshooting covers icon font loading, device date configuration, and client type errors.
- Development guidance covers tablet and phone interfaces, and customizing pages and Role Centers for mobile.
- Mobile authentication is planned through Microsoft Entra.

## Learn pages

- [Business Central Mobile App Development Overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-introducing-business-central-mobile-app): Learn how to design Business Central mobile experiences for phones and tablets, choose suitable tasks, and plan page layouts and authentication.
- [Install the Business Central Mobile app](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/deployment/install-business-central-app): Learn about prerequisites for using Business Central on-premises on mobile devices.
- [Troubleshooting the Business Central Mobile App On-Premises](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-troubleshooting-the-mobile-app): Find help for resolving problems with the Business Central web, tablet, and phone clients when you run Business Central on-premises.
- [Using HTTPS and Certificates in Business Central Mobile App](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-using-https-and-certificates-mobile-app)

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
