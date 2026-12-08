---
id: video/FzsedSHN6iA
type: video
title: What happens if you install all the apps in Business Central?
summary: Eric runs a custom app that pulls the AppSource list (5,636 apps installable on a 29.1 US environment) and installs randomly selected apps one by one over about 30 hours. Roughly 100 apps installed, pulling in about 166 dependency apps. The run showed install times from minutes to hours, failures from obsolete events and region mismatches, and license checks on global database triggers that blocked all record modifications. It concludes that you cannot install all the apps.
tier: community
language: en
tags:
  - app installation
  - appsource
  - dependency resolution
  - installation duration
  - deployment errors
  - user setup
  - module assignments
  - extension behavior
  - obsolete events
  - license validation
  - global triggers
  - app conflicts
system: administration
review:
  state: reviewed
  by: opus
  at: "2026-12-08T00:16:43.120Z"
  flags: []
generated:
  at: "2026-12-08T00:16:43.188Z"
  pipeline: 0.2.0
  prompts:
    extract-video: 1
    summarize-video: 2
  input_hash: 90d496c65dfa98320ccf3df1fa1862feb5cd8c4e34bff0c63eb5faee890b10d7
evidence:
  - kind: video
    url: https://www.youtube.com/watch?v=FzsedSHN6iA&t=125s
    title: What happens if you install all the apps in Business Central?
    date: "2026-12-07T11:00:21.000Z"
    commit: null
    t: 125
    quote: This is a US environment and there's 5,636 apps here that should be installable on a 29.1 US version.
  - kind: video
    url: https://www.youtube.com/watch?v=FzsedSHN6iA&t=260s
    title: What happens if you install all the apps in Business Central?
    date: "2026-12-07T11:00:21.000Z"
    commit: null
    t: 260
    quote: apps pulled in as side effect so in reality there's now 320 apps installed in this business central
  - kind: video
    url: https://www.youtube.com/watch?v=FzsedSHN6iA&t=326s
    title: What happens if you install all the apps in Business Central?
    date: "2026-12-07T11:00:21.000Z"
    commit: null
    t: 326
    quote: 52 minutes to install an app. 34 minutes, 14 minutes, 20, 23, 53 minutes.
  - kind: video
    url: https://www.youtube.com/watch?v=FzsedSHN6iA&t=467s
    title: What happens if you install all the apps in Business Central?
    date: "2026-12-07T11:00:21.000Z"
    commit: null
    t: 467
    quote: we're trying to install an app and then we get 20 other apps not not not 10
  - kind: video
    url: https://www.youtube.com/watch?v=FzsedSHN6iA&t=776s
    title: What happens if you install all the apps in Business Central?
    date: "2026-12-07T11:00:21.000Z"
    commit: null
    t: 776
    quote: this extension is not available for your country even though i pulled the one for
links:
  learn: []
  objects: []
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
video_id: FzsedSHN6iA
channel: yt-hougaard
source_name: Erik Hougaard
url: https://www.youtube.com/watch?v=FzsedSHN6iA
published_at: "2026-12-07T11:00:21.000Z"
duration_s: 2085
captions: derived
audience:
  - developer
  - administrator
  - partner
chapters:
  - t: 0
    title: Introduction and experiment setup
  - t: 44
    title: Building the app installer and initial conditions
  - t: 157
    title: Starting the mass installation process
  - t: 206
    title: First checkpoint - 9 hours in, issues emerging
  - t: 500
    title: Second checkpoint - continuing installations and errors
  - t: 609
    title: Third checkpoint - 24 hours in, analyzing results
  - t: 895
    title: Long-running installations and app failures
  - t: 1050
    title: Obsolete events and version compatibility
  - t: 1152
    title: 30-hour status check, module assignments, and license validation
  - t: 1363
    title: Global database triggers, license checks, and uninstalling blocking apps
  - t: 1718
    title: Reaching 100 Apps and analyzing installation performance
  - t: 1859
    title: Lessons on modularity, job queue issues, and app compatibility
  - t: 2053
    title: Final remarks and closing
cautions:
  - kind: preview-disclaimer
    quote: apps that are clearly not updated for 29 yet
    t: 1075
    versions:
      - "29"
features:
  - name: Mass app installer
    status: unclear
    t: 44
    verified: false
    status_source: video
  - name: Dependency resolution in app installation
    status: unclear
    t: 260
    verified: false
    status_source: video
  - name: Variable installation duration across apps
    status: unclear
    t: 306
    verified: false
    status_source: video
  - name: App installation timeout handling
    status: unclear
    t: 705
    verified: false
    status_source: video
  - name: Geographic availability mismatch
    status: unclear
    t: 776
    verified: false
    status_source: video
  - name: Module assignment notifications
    status: unclear
    t: 836
    verified: false
    status_source: video
  - name: Automatic registration prompts on login
    status: unclear
    t: 849
    verified: false
    status_source: video
  - name: App extension errors on page open
    status: unclear
    t: 874
    verified: false
    status_source: video
  - name: GP to BC migration installation
    status: unclear
    t: 905
    verified: false
    status_source: video
  - name: Obsolete document attachment fact box
    status: unclear
    t: 967
    verified: false
    status_source: video
  - name: Long-running Origins Finance Extended installation
    status: unclear
    t: 1021
    verified: false
    status_source: video
  - name: Obsolete event usage by apps
    status: unclear
    t: 1075
    verified: false
    status_source: video
  - name: Language ID to culture name feature on Type Helper
    status: unclear
    t: 1100
    verified: false
    status_source: video
  - name: License validation on database modify
    status: unclear
    t: 1301
    verified: false
    status_source: video
  - name: Global database triggers for license checks
    status: unclear
    t: 1495
    verified: false
    status_source: video
  - name: Compliance app with configurable triggers
    status: unclear
    t: 1545
    verified: false
    status_source: video
  - name: Job Queue Management
    status: unclear
    t: 1605
    verified: false
    status_source: video
  - name: App Modularity Architecture
    status: unclear
    t: 1784
    verified: false
    status_source: video
objects_mentioned:
  - other Inventory Aging and Analytics
  - other Navision
  - other Dealer Amendment Solution
  - other Dice Project Building
  - other Nine Altitudes Advanced Manufacturing
  - other Origins Finance Enhanced
  - page Customer
  - table 50,100 something table
  - other Job Queue
  - other Origins Finance Extended
  - other Toolbox
quotes:
  - t: 125
    text: This is a US environment and there's 5,636 apps here that should be installable on a 29.1 US version.
    check: exact
  - t: 260
    text: apps pulled in as side effect so in reality there's now 320 apps installed in this business central
    check: fuzzy
  - t: 326
    text: 52 minutes to install an app. 34 minutes, 14 minutes, 20, 23, 53 minutes.
    check: exact
  - t: 467
    text: we're trying to install an app and then we get 20 other apps not not not 10
    check: fuzzy
  - t: 776
    text: this extension is not available for your country even though i pulled the one for
    check: fuzzy
---

# What happens if you install all the apps in Business Central?

> Eric runs a custom app that pulls the AppSource list (5,636 apps installable on a 29.1 US environment) and installs randomly selected apps one by one over about 30 hours. Roughly 100 apps installed, pulling in about 166 dependency apps. The run showed install times from minutes to hours, failures from obsolete events and region mismatches, and license checks on global database triggers that blocked all record modifications. It concludes that you cannot install all the apps.

[Watch on YouTube](https://www.youtube.com/watch?v=FzsedSHN6iA) · Erik Hougaard · 2026-12-07 · 34:45 · tier community · reviewed (checked by Opus)

## Overview

Erik Hougaard built a custom app that installs, one after another, the apps AppSource lists as installable on a 29.1 US environment (5,636 apps). He let it run for days and checked in at intervals, including 9, 24 and 30 hours in.
Along the way, dependencies pulled in many extra apps: 68 selected apps led to 320 installed in total, and at 30 hours 99 apps plus 166 dependencies were installed. Installation times varied widely, and some apps timed out at the 80-minute limit. Other problems included apps not updated for version 29 that use obsolete events, region mismatches between AppSource listings and extension metadata, login notifications, and errors opening the Customer page. License checks on global database triggers blocked database modifications, including access to the job queue, and one app had to be uninstalled to continue. He ended with about 250 apps installed rather than the 500 he expected, concluded that you cannot install all the apps, and reconsidered splitting his own apps into many modules.

## Key points

- The test environment was a US 29.1 environment with 5,636 apps that should be installable. The installer was a custom app that picked random apps from the AppSource list, not a standard feature.
- Dependencies multiply the app count. After 9 hours, 68 apps had pulled in 135 additional apps, with 320 apps installed in total. At 30 hours, 99 apps had pulled in 166 dependency apps.
- Install times varied widely: most apps took minutes, some took 52 to 53 minutes. The installer timed out after 80 minutes. Origins Finance Extended took about 3 hours.
- AppSource listings can disagree with the extension's available regions, so some selected apps fail with a not-available-for-your-country error.
- Some apps are not updated for version 29 and use obsolete events or the old document attachment fact box, so they fail to install.
- Apps that run license checks on global database triggers blocked modifications on any table, including the job queue. The presenter started uninstalling the blocking app.
- Splitting an app into many modular apps multiplies installation time (15 apps at 3 minutes each is 45 minutes).

## Chapters

- [0:00](https://www.youtube.com/watch?v=FzsedSHN6iA&t=0s) Introduction and experiment setup
- [0:44](https://www.youtube.com/watch?v=FzsedSHN6iA&t=44s) Building the app installer and initial conditions
- [2:37](https://www.youtube.com/watch?v=FzsedSHN6iA&t=157s) Starting the mass installation process
- [3:26](https://www.youtube.com/watch?v=FzsedSHN6iA&t=206s) First checkpoint - 9 hours in, issues emerging
- [8:20](https://www.youtube.com/watch?v=FzsedSHN6iA&t=500s) Second checkpoint - continuing installations and errors
- [10:09](https://www.youtube.com/watch?v=FzsedSHN6iA&t=609s) Third checkpoint - 24 hours in, analyzing results
- [14:55](https://www.youtube.com/watch?v=FzsedSHN6iA&t=895s) Long-running installations and app failures
- [17:30](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1050s) Obsolete events and version compatibility
- [19:12](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1152s) 30-hour status check, module assignments, and license validation
- [22:43](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1363s) Global database triggers, license checks, and uninstalling blocking apps
- [28:38](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1718s) Reaching 100 Apps and analyzing installation performance
- [30:59](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1859s) Lessons on modularity, job queue issues, and app compatibility
- [34:13](https://www.youtube.com/watch?v=FzsedSHN6iA&t=2053s) Final remarks and closing

## Features

| Feature | Status | At |
|---|---|---|
| Mass app installer | status not stated, demoed | [0:44](https://www.youtube.com/watch?v=FzsedSHN6iA&t=44s) |
| Dependency resolution in app installation | status not stated, demoed | [4:20](https://www.youtube.com/watch?v=FzsedSHN6iA&t=260s) |
| Variable installation duration across apps | status not stated, demoed | [5:06](https://www.youtube.com/watch?v=FzsedSHN6iA&t=306s) |
| App installation timeout handling | status not stated, demoed | [11:45](https://www.youtube.com/watch?v=FzsedSHN6iA&t=705s) |
| Geographic availability mismatch | status not stated, demoed | [12:56](https://www.youtube.com/watch?v=FzsedSHN6iA&t=776s) |
| Module assignment notifications | status not stated, demoed | [13:56](https://www.youtube.com/watch?v=FzsedSHN6iA&t=836s) |
| Automatic registration prompts on login | status not stated, demoed | [14:09](https://www.youtube.com/watch?v=FzsedSHN6iA&t=849s) |
| App extension errors on page open | status not stated, demoed | [14:34](https://www.youtube.com/watch?v=FzsedSHN6iA&t=874s) |
| GP to BC migration installation | status not stated, demoed | [15:05](https://www.youtube.com/watch?v=FzsedSHN6iA&t=905s) |
| Obsolete document attachment fact box | status not stated, demoed | [16:07](https://www.youtube.com/watch?v=FzsedSHN6iA&t=967s) |
| Long-running Origins Finance Extended installation | status not stated, demoed | [17:01](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1021s) |
| Obsolete event usage by apps | status not stated, demoed | [17:55](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1075s) |
| Language ID to culture name feature on Type Helper | status not stated, demoed | [18:20](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1100s) |
| License validation on database modify | status not stated, demoed | [21:41](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1301s) |
| Global database triggers for license checks | status not stated, demoed | [24:55](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1495s) |
| Compliance app with configurable triggers | status not stated, demoed | [25:45](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1545s) |
| Job Queue Management | status not stated, demoed | [26:45](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1605s) |
| App Modularity Architecture | status not stated | [29:44](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1784s) |

## AL objects mentioned

As heard in the captions. A name that matches one object page by exact type and name links to it; the others stay as named.

- other "Inventory Aging and Analytics" at [2:53](https://www.youtube.com/watch?v=FzsedSHN6iA&t=173s)
- other "Navision" at [4:49](https://www.youtube.com/watch?v=FzsedSHN6iA&t=289s)
- other "Dealer Amendment Solution" at [5:59](https://www.youtube.com/watch?v=FzsedSHN6iA&t=359s)
- other "Dice Project Building" at [6:10](https://www.youtube.com/watch?v=FzsedSHN6iA&t=370s)
- other "Nine Altitudes Advanced Manufacturing" at [6:10](https://www.youtube.com/watch?v=FzsedSHN6iA&t=370s)
- other "Origins Finance Enhanced" at [9:50](https://www.youtube.com/watch?v=FzsedSHN6iA&t=590s)
- page "Customer" at [14:34](https://www.youtube.com/watch?v=FzsedSHN6iA&t=874s)
- table "50,100 something table" at [23:12](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1392s)
- other "Job Queue" at [26:45](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1605s)
- other "Origins Finance Extended" at [27:08](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1628s)
- other "Toolbox" at [30:23](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1823s)

Not found in BC28-30: page "Customer", table "50,100 something table".

## Quotes

- [2:05](https://www.youtube.com/watch?v=FzsedSHN6iA&t=125s) "This is a US environment and there's 5,636 apps here that should be installable on a 29.1 US version."
- [4:20](https://www.youtube.com/watch?v=FzsedSHN6iA&t=260s) "apps pulled in as side effect so in reality there's now 320 apps installed in this business central"
- [5:26](https://www.youtube.com/watch?v=FzsedSHN6iA&t=326s) "52 minutes to install an app. 34 minutes, 14 minutes, 20, 23, 53 minutes."
- [7:47](https://www.youtube.com/watch?v=FzsedSHN6iA&t=467s) "we're trying to install an app and then we get 20 other apps not not not 10"
- [12:56](https://www.youtube.com/watch?v=FzsedSHN6iA&t=776s) "this extension is not available for your country even though i pulled the one for"

## Disclaimers in the video

- [8:48](https://www.youtube.com/watch?v=FzsedSHN6iA&t=528s) other: user setup for user error cannot be found please contact your IC department for user setup to be created
- [17:55](https://www.youtube.com/watch?v=FzsedSHN6iA&t=1075s) not-in-this-release: apps that are clearly not updated for 29 yet
- [33:35](https://www.youtube.com/watch?v=FzsedSHN6iA&t=2015s) other: some apps are never designed to work together with other apps
- [34:00](https://www.youtube.com/watch?v=FzsedSHN6iA&t=2040s) other: there's no way for you as an app publisher to say, hang on, I will not allow to be installed ...

Presenters (as heard): Eric.
