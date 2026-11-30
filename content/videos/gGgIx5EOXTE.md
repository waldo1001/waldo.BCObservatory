---
id: video/gGgIx5EOXTE
type: video
title: How I reduced my on-prem pipeline from 138 to 17 builds of Business Central
summary: Eric explains how he cut his on-prem Business Central runtime app pipeline from 138 builds to 17 by grouping cumulative updates that share the same emit version. The emit version is read from Microsoft.dynamics.nav.languageanalysis.dll, fetched from BC artifacts with an HTTP range stream so only that file is downloaded from each zip. Emit versions exist from version 22; 21 reports zero.
tier: community
language: en
tags:
  - on-prem
  - runtime apps
  - emit version
  - pipeline optimization
  - docker
  - version management
  - builds
  - cumulative updates
  - http range download
  - language analysis dll
system: development
review:
  state: reviewed
  by: opus
  at: "2026-11-30T13:35:03.741Z"
  flags: []
generated:
  at: "2026-11-30T13:35:03.798Z"
  pipeline: 0.2.0
  prompts:
    extract-video: 1
    summarize-video: 2
  input_hash: 0f70b630a6140b09807b25b8f771630d88901fb87f0765f264cb51c9cfa436e6
evidence:
  - kind: video
    url: https://www.youtube.com/watch?v=gGgIx5EOXTE&t=20s
    title: How I reduced my on-prem pipeline from 138 to 17 builds of Business Central
    date: "2026-11-30T11:00:20.000Z"
    commit: null
    t: 20
    quote: we have a lot of our apps that also support on-prem and the on-prem landscape is vast when it comes to versions.
  - kind: video
    url: https://www.youtube.com/watch?v=gGgIx5EOXTE&t=154s
    title: How I reduced my on-prem pipeline from 138 to 17 builds of Business Central
    date: "2026-11-30T11:00:20.000Z"
    commit: null
    t: 154
    quote: how do I determine if two CUs could in reality use the same runtime app? And he said, oh, but you can you can
  - kind: video
    url: https://www.youtube.com/watch?v=gGgIx5EOXTE&t=205s
    title: How I reduced my on-prem pipeline from 138 to 17 builds of Business Central
    date: "2026-11-30T11:00:20.000Z"
    commit: null
    t: 205
    quote: dear Microsoft, do you have a list over emit versions? I said, no. No worries.
  - kind: video
    url: https://www.youtube.com/watch?v=gGgIx5EOXTE&t=344s
    title: How I reduced my on-prem pipeline from 138 to 17 builds of Business Central
    date: "2026-11-30T11:00:20.000Z"
    commit: null
    t: 344
    quote: http can do partial downloads of a file so like for instance if you have a big download and it
  - kind: video
    url: https://www.youtube.com/watch?v=gGgIx5EOXTE&t=473s
    title: How I reduced my on-prem pipeline from 138 to 17 builds of Business Central
    date: "2026-11-30T11:00:20.000Z"
    commit: null
    t: 473
    quote: because 21 reports there's an emit version in the DLL, but it's zero in every single build.
links:
  learn: []
  objects: []
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
video_id: gGgIx5EOXTE
channel: yt-hougaard
source_name: Erik Hougaard
url: https://www.youtube.com/watch?v=gGgIx5EOXTE
published_at: "2026-11-30T11:00:20.000Z"
duration_s: 856
captions: derived
audience:
  - developer
  - administrator
  - partner
chapters:
  - t: 0
    title: The on-prem challenge and runtime apps
  - t: 57
    title: Building 138 runtime apps and discovering emit version
  - t: 154
    title: Finding emit versions in the language analysis DLL
  - t: 273
    title: HTTP range stream for partial downloads
  - t: 420
    title: Analyzing emit version patterns across releases
  - t: 523
    title: Release-by-release emit version breakdown
  - t: 738
    title: Reducing from 138 to 17 builds
  - t: 817
    title: Maintaining and sharing the solution
features:
  - name: Runtime app distribution
    status: unclear
    t: 57
    verified: false
    status_source: video
  - name: Emit version detection
    status: unclear
    t: 154
    verified: false
    status_source: video
  - name: HTTP range stream extraction
    status: unclear
    t: 273
    verified: false
    status_source: video
objects_mentioned:
  - other Microsoft.dynamics.nav.languageanalysis.dll
quotes:
  - t: 20
    text: we have a lot of our apps that also support on-prem and the on-prem landscape is vast when it comes to versions.
    check: exact
  - t: 154
    text: how do I determine if two CUs could in reality use the same runtime app? And he said, oh, but you can you can
    check: exact
  - t: 205
    text: dear Microsoft, do you have a list over emit versions? I said, no. No worries.
    check: exact
  - t: 344
    text: http can do partial downloads of a file so like for instance if you have a big download and it
    check: fuzzy
  - t: 473
    text: because 21 reports there's an emit version in the DLL, but it's zero in every single build.
    check: exact
---

# How I reduced my on-prem pipeline from 138 to 17 builds of Business Central

> Eric explains how he cut his on-prem Business Central runtime app pipeline from 138 builds to 17 by grouping cumulative updates that share the same emit version. The emit version is read from Microsoft.dynamics.nav.languageanalysis.dll, fetched from BC artifacts with an HTTP range stream so only that file is downloaded from each zip. Emit versions exist from version 22; 21 reports zero.

[Watch on YouTube](https://www.youtube.com/watch?v=gGgIx5EOXTE) · Erik Hougaard · 2026-11-30 · 14:16 · tier community · reviewed (checked by Opus)

## Overview

Apps for on-prem Business Central can be distributed as runtime packages, and a runtime app can only be generated by a specific version of Business Central. Covering every cumulative update meant 138 unique builds in Erik Hougaard's pipeline, depending on how far back each app went.

He finds that the emit version, a five-digit constant in Microsoft.dynamics.nav.languageanalysis.dll, shows which versions can share a runtime app. To read it without downloading whole artifact zips, he uses HTTP range requests to pull only the needed file. He then analyzes emit versions across releases, reduces the builds to 17, and makes the list generation part of his pipeline.

## Key points

- Runtime apps (encrypted, no source code) can only be generated by a specific version of Business Central, so the on-prem pipeline built one per CU, up to 138 builds.
- Two CUs can share a runtime app if they have the same emit version, a five-digit constant in Microsoft.dynamics.nav.languageanalysis.dll whose thousands match the major version. Microsoft had no list of emit versions.
- Versions older than 21 have no emit version constant, and version 21 reports zero in every build, so the approach applies from version 22.
- An HTTP range stream reads only the zip header, the directory listing and the target file from the 3.3 GB artifact zip. This works because the BC artifacts web server supports range requests.
- Version 22 has a single emit version for all CUs. Versions 23, 24 and 27 got a new one at .1. Version 25 changed at .2, version 26 at .2 and .3, 27 again at CU 13, 28 at .7, and 29 had no change at .1.
- Grouping by emit version reduced the builds from 138 to 17. The list is now generated in his pipeline and updated as new CUs come out.

## Chapters

- [0:00](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=0s) The on-prem challenge and runtime apps
- [0:57](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=57s) Building 138 runtime apps and discovering emit version
- [2:34](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=154s) Finding emit versions in the language analysis DLL
- [4:33](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=273s) HTTP range stream for partial downloads
- [7:00](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=420s) Analyzing emit version patterns across releases
- [8:43](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=523s) Release-by-release emit version breakdown
- [12:18](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=738s) Reducing from 138 to 17 builds
- [13:37](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=817s) Maintaining and sharing the solution

## Features

| Feature | Status | At |
|---|---|---|
| Runtime app distribution | status not stated | [0:57](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=57s) |
| Emit version detection | status not stated, demoed | [2:34](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=154s) |
| HTTP range stream extraction | status not stated, demoed | [4:33](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=273s) |

## AL objects mentioned

As heard in the captions. A name that matches one object page by exact type and name links to it; the others stay as named.

- other "Microsoft.dynamics.nav.languageanalysis.dll" at [4:13](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=253s)

## Quotes

- [0:20](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=20s) "we have a lot of our apps that also support on-prem and the on-prem landscape is vast when it comes to versions."
- [2:34](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=154s) "how do I determine if two CUs could in reality use the same runtime app? And he said, oh, but you can you can"
- [3:25](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=205s) "dear Microsoft, do you have a list over emit versions? I said, no. No worries."
- [5:44](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=344s) "http can do partial downloads of a file so like for instance if you have a big download and it"
- [7:53](https://www.youtube.com/watch?v=gGgIx5EOXTE&t=473s) "because 21 reports there's an emit version in the DLL, but it's zero in every single build."

Presenters (as heard): Eric, Stefan, Claude.
