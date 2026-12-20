---
id: video/4dCUyKyoWn8
type: video
title: Running Business Central with 400+ Apps Installed!
summary: Erik Hougaard installs 440+ random AppSource apps in a Business Central sandbox to see what happens. He covers multitenant object sharing and slow app installs, role center pollution, performance with 80+ extensions on customers, extension field limits, 1509 on-after-login event subscriptions, setup errors that block documents, and posting that ends up disabled. He calls it a deliberately unrealistic worst case.
tier: community
language: en
tags:
  - app installations
  - multitenant architecture
  - performance
  - role center pollution
  - extension fields
  - table extensions
  - app conflicts
  - compilation cache
  - field visibility
  - tooltips
  - event subscriptions
  - database triggers
system: platform
review:
  state: reviewed
  by: opus
  at: "2026-12-15T00:19:47.449Z"
  flags: []
generated:
  at: "2026-12-20T00:37:10.477Z"
  pipeline: 0.2.0
  prompts:
    extract-video: 1
    summarize-video: 2
  input_hash: d2aaf092a328df97c5554ef5d4c6447c0582fcd89a70b5668200b9dc3f5ad1b1
evidence:
  - kind: video
    url: https://www.youtube.com/watch?v=4dCUyKyoWn8&t=42s
    title: Running Business Central with 400+ Apps Installed!
    date: "2026-12-14T11:00:13.000Z"
    commit: null
    t: 42
    quote: you know Microsoft is running uh Business Central in the multitenant mode. Uh means that you have one physical box or no, one VM.
  - kind: video
    url: https://www.youtube.com/watch?v=4dCUyKyoWn8&t=119s
    title: Running Business Central with 400+ Apps Installed!
    date: "2026-12-14T11:00:13.000Z"
    commit: null
    t: 119
    quote: if you have four tenants that you are using the same apps, aka the same objects, they use the same memory.
  - kind: video
    url: https://www.youtube.com/watch?v=4dCUyKyoWn8&t=158s
    title: Running Business Central with 400+ Apps Installed!
    date: "2026-12-14T11:00:13.000Z"
    commit: null
    t: 158
    quote: I hit what is known probably describe to me as a worst case scenario, which I can truly understand because hey, who installs 440
  - kind: video
    url: https://www.youtube.com/watch?v=4dCUyKyoWn8&t=225s
    title: Running Business Central with 400+ Apps Installed!
    date: "2026-12-14T11:00:13.000Z"
    commit: null
    t: 225
    quote: the rumor is that this will be improved in version 30. So uh let I'm not going to repeat the the thing.
  - kind: video
    url: https://www.youtube.com/watch?v=4dCUyKyoWn8&t=299s
    title: Running Business Central with 400+ Apps Installed!
    date: "2026-12-14T11:00:13.000Z"
    commit: null
    t: 299
    quote: lots of apps have decided, well, you know, we're going to put stuff on your role center. Uh we're going to put stuff on
links:
  learn: []
  objects:
    - object/page/21
    - object/page/22
    - object/table/36
    - object/page/9510
  features:
    - feature/573313
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
  related:
    - to: post/gerardorenteria-blog/12961
      title: 🕐 Remember When Lists Could Sort By Any Key? 🔄
      label: possibly related
      why: both name Page 22 "Customer List"
      by: code
    - to: video/KmuTVkodRXM
      title: All new goodies about AL Namespace in BC 2025 wave 2
      label: possibly related
      why: both name Page 22 "Customer List"
      by: code
    - to: video/H7R_m8Ue38g
      title: "Business Central v29: System Audit Fields Now Available in Analysis Mode"
      label: possibly related
      why: both name Page 22 "Customer List"
      by: code
    - to: post/yzhums-com/63595
      title: "Dynamics 365 Business Central: Convert Word (.docx) To PDF (.pdf) within BC (No control add-in and APIs)"
      label: possibly related
      why: both name Page 22 "Customer List"
      by: code
    - to: post/yzhums-com/12967
      title: "Dynamics 365 Business Central: How to add a new menu to the Role Center"
      label: possibly related
      why: both name Page 22 "Customer List"
      by: code
    - to: post/yzhums-com/68731
      title: "Dynamics 365 Business Central: How to get current Profile (Role) info (Profile ID, Display Name, Source, Role Center ID, etc.) via AL"
      label: possibly related
      why: both name Page 22 "Customer List"
      by: code
    - to: post/yzhums-com/56521
      title: "Dynamics 365 Business Central: How to hide/disable New, Edit (Edit List), and Delete actions on the page"
      label: possibly related
      why: both name Page 22 "Customer List"
      by: code
    - to: post/yzhums-com/67552
      title: "Dynamics 365 Business Central: How to quickly get User Experience/Experience Tier (Essential or Premium) in AL"
      label: possibly related
      why: both name Page 22 "Customer List"
      by: code
    - to: post/yzhums-com/72040
      title: "Dynamics 365 Business Central: How to quickly identify the first transaction date and the number of days since the last sale with a customer"
      label: possibly related
      why: both name Page 22 "Customer List"
      by: code
    - to: post/yzhums-com/61818
      title: "Dynamics 365 Business Central: How to substitute a page for another page via AL"
      label: possibly related
      why: both name Page 22 "Customer List"
      by: code
video_id: 4dCUyKyoWn8
channel: yt-hougaard
source_name: Erik Hougaard
url: https://www.youtube.com/watch?v=4dCUyKyoWn8
published_at: "2026-12-14T11:00:13.000Z"
duration_s: 1732
captions: derived
audience:
  - developer
  - administrator
  - partner
  - functional consultant
chapters:
  - t: 0
    title: Introduction and app installation experiment
  - t: 42
    title: Multitenant architecture and performance issues explained
  - t: 225
    title: Demo setup and role center observations
  - t: 282
    title: Role center pollution and customer list performance
  - t: 404
    title: Customer list and card page performance testing
  - t: 567
    title: Extensions on customer table and page analysis
  - t: 744
    title: Sales header and field extension limits verification
  - t: 897
    title: Field visibility and tooltip quality issues
  - t: 1037
    title: Sales order setup and performance issues
  - t: 1175
    title: Event subscriptions and login performance
  - t: 1306
    title: Database triggers and event subscriber impact
  - t: 1397
    title: Purchase order setup and configuration requirements
  - t: 1549
    title: Incompatible app configurations and posting disruption
  - t: 1699
    title: Conclusion and environment cleanup
cautions:
  - kind: preview-disclaimer
    quote: the rumor is that this will be improved in version 30
    t: 225
    versions:
      - "30"
features:
  - name: Multitenant object compilation optimization
    status: unclear
    t: 93
    verified: false
    status_source: video
  - name: Role center extensions
    status: unclear
    t: 271
    verified: false
    status_source: video
  - name: Extension field accumulation in tables
    status: unclear
    t: 744
    verified: false
    status_source: video
  - name: Page extensions on customer card
    status: unclear
    t: 589
    verified: false
    status_source: video
  - name: App installation hang and system cache recomputation
    status: unclear
    t: 451
    verified: false
    status_source: video
  - name: Generic field tooltips
    status: ga
    t: 912
    verified: false
    status_source: roadmap
    roadmap_ids:
      - "573313"
  - name: Setup page not found handling
    status: unclear
    t: 966
    verified: false
    status_source: video
  - name: Single record card auto-insert
    status: unclear
    t: 1037
    verified: false
    status_source: video
  - name: Sales order extended information and collapsed lines
    status: unclear
    t: 1050
    verified: false
    status_source: video
  - name: Event subscriptions triggered on login
    status: unclear
    t: 1175
    verified: false
    status_source: video
  - name: Database trigger event subscribers
    status: unclear
    t: 1306
    verified: false
    status_source: video
  - name: Missing setup page requirement for purchase orders
    status: unclear
    t: 1397
    verified: false
    status_source: video
  - name: Incompatible field requirements across apps
    status: unclear
    t: 1549
    verified: false
    status_source: video
  - name: Continuous update loop detection
    status: unclear
    t: 1607
    verified: false
    status_source: video
  - name: App-induced posting functionality disruption
    status: unclear
    t: 1681
    verified: false
    status_source: video
objects_mentioned:
  - table customer table
  - page customer card
  - page customer list
  - table sales header
  - page Diesel Setup
  - page Material Property Setup
  - page Event Subscriptions
  - page Goods Receipt Setup
  - page Item Journal Template
  - other page triggers
  - other update trigger
quotes:
  - t: 42
    text: you know Microsoft is running uh Business Central in the multitenant mode. Uh means that you have one physical box or no, one VM.
    check: exact
  - t: 119
    text: if you have four tenants that you are using the same apps, aka the same objects, they use the same memory.
    check: exact
  - t: 158
    text: I hit what is known probably describe to me as a worst case scenario, which I can truly understand because hey, who installs 440
    check: exact
  - t: 225
    text: the rumor is that this will be improved in version 30. So uh let I'm not going to repeat the the thing.
    check: exact
  - t: 299
    text: lots of apps have decided, well, you know, we're going to put stuff on your role center. Uh we're going to put stuff on
    check: exact
---

# Running Business Central with 400+ Apps Installed!

> Erik Hougaard installs 440+ random AppSource apps in a Business Central sandbox to see what happens. He covers multitenant object sharing and slow app installs, role center pollution, performance with 80+ extensions on customers, extension field limits, 1509 on-after-login event subscriptions, setup errors that block documents, and posting that ends up disabled. He calls it a deliberately unrealistic worst case.

[Watch on YouTube](https://www.youtube.com/watch?v=4dCUyKyoWn8) · Erik Hougaard · 2026-12-14 · 28:52 · tier community · reviewed (checked by Opus)

## Overview

Erik Hougaard installs more than 400 apps in one Business Central environment to see what breaks. He explains that multitenant hosting shares compiled objects in memory between tenants with the same apps, so many unique app combinations make the system compute complex object combinations. Installing one more app on top of the 440+ was still running during the demo.

He then checks the effects. Role centers get cluttered by apps adding content to them. About 80+ apps extend the customer table or card, and performance stays acceptable. Extension fields from many apps did not run into a field limit in his informal test. Sales orders show a 20+ second delay when line information is opened. Login triggers 1509 on-after-login events. Many subscribers sit on database triggers such as on-after-modify-record. Missing setup pages cause unfriendly errors or block purchase orders, and conflicting app requirements can leave posting disabled. He mentions a rumor that part of the performance issue will improve in version 30.

## Key points

- Business Central multitenancy shares compiled objects in memory between tenants with the same apps. Many unique app combinations make that harder, and installing another app on top of 440+ took a long time.
- Apps that add content to the standard role centers pollute them. Hougaard says apps should create their own roles.
- With 80+ apps extending the customer table or card, performance stayed acceptable. In his informal test, installing many apps did not run out of extension fields.
- After login, 1509 on-after-login events fired. Event subscribers apply to every session, including APIs and background tasks.
- Subscribers on database triggers such as on-after-modify-record have wide impact and need a strong justification.
- Apps with a missing setup page can show an unprotected get error or block purchase orders. Hougaard suggests a friendly setup error, or letting the system work without configuration.
- Hougaard notes that two apps could have conflicting requirements, such as one needing a field blank and another needing a value. In the demo, a continuous update loop error appeared and posting the purchase order ended up disabled.

## Chapters

- [0:00](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=0s) Introduction and app installation experiment
- [0:42](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=42s) Multitenant architecture and performance issues explained
- [3:45](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=225s) Demo setup and role center observations
- [4:42](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=282s) Role center pollution and customer list performance
- [6:44](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=404s) Customer list and card page performance testing
- [9:27](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=567s) Extensions on customer table and page analysis
- [12:24](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=744s) Sales header and field extension limits verification
- [14:57](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=897s) Field visibility and tooltip quality issues
- [17:17](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1037s) Sales order setup and performance issues
- [19:35](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1175s) Event subscriptions and login performance
- [21:46](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1306s) Database triggers and event subscriber impact
- [23:17](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1397s) Purchase order setup and configuration requirements
- [25:49](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1549s) Incompatible app configurations and posting disruption
- [28:19](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1699s) Conclusion and environment cleanup

## Features

| Feature | Status | At |
|---|---|---|
| Multitenant object compilation optimization | status not stated, demoed | [1:33](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=93s) |
| Role center extensions | status not stated, demoed | [4:31](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=271s) |
| Extension field accumulation in tables | status not stated, demoed | [12:24](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=744s) |
| Page extensions on customer card | status not stated, demoed | [9:49](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=589s) |
| App installation hang and system cache recomputation | status not stated, demoed | [7:31](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=451s) |
| Generic field tooltips | generally available (roadmap [Actions on reports and pages can now inherit tooltips](../features/573313.md)), demoed | [15:12](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=912s) |
| Setup page not found handling | status not stated, demoed | [16:06](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=966s) |
| Single record card auto-insert | status not stated, demoed | [17:17](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1037s) |
| Sales order extended information and collapsed lines | status not stated, demoed | [17:30](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1050s) |
| Event subscriptions triggered on login | status not stated, demoed | [19:35](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1175s) |
| Database trigger event subscribers | status not stated, demoed | [21:46](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1306s) |
| Missing setup page requirement for purchase orders | status not stated, demoed | [23:17](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1397s) |
| Incompatible field requirements across apps | status not stated | [25:49](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1549s) |
| Continuous update loop detection | status not stated, demoed | [26:47](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1607s) |
| App-induced posting functionality disruption | status not stated, demoed | [28:01](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1681s) |

A status with a roadmap link comes from the Microsoft 365 roadmap feature this part of the video covers (matched by Haiku; links Opus dropped are not used); other statuses need a status word in the video itself.

## AL objects mentioned

As heard in the captions. A name that matches one object page by exact type and name links to it; the others stay as named.

- table "customer table" at [10:53](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=653s)
- [page 21 "Customer Card"](../objects/page/21.md) at [9:27](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=567s)
- [page 22 "Customer List"](../objects/page/22.md) at [6:44](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=404s)
- [table 36 "Sales Header"](../objects/table/36.md) at [14:14](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=854s)
- page "Diesel Setup" at [16:06](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=966s)
- page "Material Property Setup" at [16:41](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1001s)
- [page 9510 "Event Subscriptions"](../objects/page/9510.md) at [20:22](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1222s)
- page "Goods Receipt Setup" at [23:29](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1409s)
- page "Item Journal Template" at [24:07](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1447s)
- other "page triggers" at [27:11](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1631s)
- other "update trigger" at [27:35](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1655s)

Not found in BC28-30: table "customer table", page "Diesel Setup", page "Material Property Setup", page "Goods Receipt Setup", page "Item Journal Template".

## Quotes

- [0:42](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=42s) "you know Microsoft is running uh Business Central in the multitenant mode. Uh means that you have one physical box or no, one VM."
- [1:59](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=119s) "if you have four tenants that you are using the same apps, aka the same objects, they use the same memory."
- [2:38](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=158s) "I hit what is known probably describe to me as a worst case scenario, which I can truly understand because hey, who installs 440"
- [3:45](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=225s) "the rumor is that this will be improved in version 30. So uh let I'm not going to repeat the the thing."
- [4:59](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=299s) "lots of apps have decided, well, you know, we're going to put stuff on your role center. Uh we're going to put stuff on"

## Disclaimers in the video

- [3:45](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=225s) coming-later: the rumor is that this will be improved in version 30
- [27:11](https://www.youtube.com/watch?v=4dCUyKyoWn8&t=1631s) other: Learn more link provided for continuous update loop error message, but presenter indicates it is not helpful

## Possibly related

No source states these links: they share an object, a model read them, or a person found the same subject.

- [🕐 Remember When Lists Could Sort By Any Key? 🔄](../posts/gerardorenteria-blog/12961.md) — possibly related: both name Page 22 "Customer List"
- [All new goodies about AL Namespace in BC 2025 wave 2](../videos/KmuTVkodRXM.md) — possibly related: both name Page 22 "Customer List"
- [Business Central v29: System Audit Fields Now Available in Analysis Mode](../videos/H7R_m8Ue38g.md) — possibly related: both name Page 22 "Customer List"
- [Dynamics 365 Business Central: Convert Word (.docx) To PDF (.pdf) within BC (No control add-in and APIs)](../posts/yzhums-com/63595.md) — possibly related: both name Page 22 "Customer List"
- [Dynamics 365 Business Central: How to add a new menu to the Role Center](../posts/yzhums-com/12967.md) — possibly related: both name Page 22 "Customer List"
- [Dynamics 365 Business Central: How to get current Profile (Role) info (Profile ID, Display Name, Source, Role Center ID, etc.) via AL](../posts/yzhums-com/68731.md) — possibly related: both name Page 22 "Customer List"
- [Dynamics 365 Business Central: How to hide/disable New, Edit (Edit List), and Delete actions on the page](../posts/yzhums-com/56521.md) — possibly related: both name Page 22 "Customer List"
- [Dynamics 365 Business Central: How to quickly get User Experience/Experience Tier (Essential or Premium) in AL](../posts/yzhums-com/67552.md) — possibly related: both name Page 22 "Customer List"
- [Dynamics 365 Business Central: How to quickly identify the first transaction date and the number of days since the last sale with a customer](../posts/yzhums-com/72040.md) — possibly related: both name Page 22 "Customer List"
- [Dynamics 365 Business Central: How to substitute a page for another page via AL](../posts/yzhums-com/61818.md) — possibly related: both name Page 22 "Customer List"

Presenters (as heard): Erik.
