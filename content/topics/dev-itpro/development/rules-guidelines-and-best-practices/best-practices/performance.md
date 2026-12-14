---
id: topic/dev-itpro/development/rules-guidelines-and-best-practices/best-practices/performance
type: topic
title: Performance
summary: "Performance best practices for Business Central development: how to troubleshoot a performance problem by measuring and locating bottlenecks, and how AL developers can tune pages, web services, AL code, and data access. It answers questions about diagnostic tools and tuning techniques."
tier: official
language: en
system: platform
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-14T00:44:21.067Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 73ad178388cadc4e2285030daa4d8622e5b8ee6b8b311a1fa90674333361db86
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/performance/performance-work-perf-problem
    title: How to work with a performance problem
    date: "2026-09-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/performance/performance-developer
    title: Performance Articles for AL Developers
    date: "2026-09-18"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/performance/performance-work-perf-problem
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/performance/performance-developer
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/rules-guidelines-and-best-practices/best-practices
  localizations: []
  videos:
    - video/-_TaZY2Clh0
    - video/1xdpUmeun-s
    - video/bVPFIhkvZEA
    - video/lpwDSdEJrIQ
    - video/M1S2_bgLd3Q
    - video/tDcT_51ktqo
  posts:
    - post/aardvarklabs-blog/3761
    - post/aardvarklabs-blog/3983
    - post/aardvarklabs-blog/4100
    - post/demiliani-com/11962
    - post/demiliani-com/12836
    - post/demiliani-com/14031
    - post/duiliotacconi-com/1850
    - post/duiliotacconi-com/1894
    - post/duiliotacconi-com/2149
    - post/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-3728891053687741480--7cb5bca9a9
    - post/stefanmaron-com/https-stefanmaron-com-posts-al-runner-run-al-tests-without-bc--693c9fd16b
    - post/stefanmaron-com/https-stefanmaron-com-posts-bc-background-processing-make-it-feel-fast--2f2ea5c72a
    - post/stefanmaron-com/https-stefanmaron-com-posts-modify-deserves-the-same-rule-as-validate--71cb43acff
    - post/stefanmaron-com/https-stefanmaron-com-posts-optimizing-bc-code-history-range-requests--ad9c9f15cb
    - post/stefanmaron-com/https-stefanmaron-com-posts-planning-table-indexes-bc-performance--d30e727e97
    - post/stefanmaron-com/https-stefanmaron-com-posts-unittestswithoutbaseapp--b93d0ec831
    - post/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-30-dataaccessintent--bb244afad1
    - post/thatnavguy-com/https-thatnavguy-com-blog-2025-progress-dialog-making-business-central-responsive--19fb296c9c
    - post/thinkaboutit-be/8379
    - post/waldo-be/317845
    - post/waldo-be/318212
    - post/yzhums-com/61561
    - post/yzhums-com/67343
    - post/yzhums-com/67858
    - post/yzhums-com/68433
    - post/yzhums-com/75894
    - post/yzhums-com/76505
  guidelines: []
  changes:
    - change/al-go/2229
    - change/bcapps/12186
    - change/bcapps/12609
    - change/bcquality/134
    - change/bcquality/135
    - change/bcquality/148
    - change/bcquality/161
    - change/bcquality/198
    - change/bcquality/205
    - change/bcquality/215
    - change/bcquality/225
    - change/bcquality/253
    - change/bcquality/275
    - change/bcquality/94
    - change/bcquality/97
learn_toc_path:
  - Development
  - Rules, guidelines, and best practices
  - Best practices
  - Performance
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/rules-guidelines-and-best-practices/best-practices
children: []
coverage:
  learn: 2
  code: 0
  video: 6
  blog: 27
  guideline: 0
bc_forms: []
member_hash: 87e0401ecfb45548d0ce9048fe69d8ae348b7da98d89e7045ac6d9370b225de2
narrative: generated
---

# Performance

> Performance best practices for Business Central development: how to troubleshoot a performance problem by measuring and locating bottlenecks, and how AL developers can tune pages, web services, AL code, and data access. It answers questions about diagnostic tools and tuning techniques.

Path: [Development](../../../development.md) > [Rules, guidelines, and best practices](../../rules-guidelines-and-best-practices.md) > [Best practices](../best-practices.md) > Performance · tier official · system platform · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers performance work for Business Central in two pages. One is a troubleshooting guide. The other is a tuning guide for AL developers.

"How to work with a performance problem" describes a process of measuring, locating bottlenecks, and eliminating them. It lists the tools to use at each step: the scheduled performance profiler, the in-client Performance Profiler, the AL Profiler, telemetry with Azure Application Insights, and database analysis through Missing Indexes and Wait Statistics.

"Performance Articles for AL Developers" is for building efficient solutions. It covers page and web service design, AL patterns, data access optimization, and testing strategies. Start with the troubleshooting page when you have a slow scenario to diagnose. Use the AL developer page when you design or review code and want to avoid performance problems.

## Key points

- Troubleshooting follows three steps: measure, locate the bottleneck, and eliminate it.
- Diagnostic tools include the scheduled performance profiler, the in-client Performance Profiler, and the AL Profiler.
- Telemetry with Azure Application Insights helps find performance problems.
- Database analysis uses Missing Indexes and Wait Statistics.
- AL developer guidance covers page background tasks, partial records, and set-based methods.
- Data access topics include columnstore indexes, SIFT indexes, and Read Scale-Out.
- The AL developer articles reference 2019 release wave 1, 2021 release wave 2, 2023 release wave 1, and 2023 release wave 2.
- Guidance also covers efficient page and web service design and testing strategies.

## Learn pages

- [How to work with a performance problem](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/performance/performance-work-perf-problem): Troubleshooting process that can help to guide you to find the root cause slow performance.
- [Performance Articles for AL Developers](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/performance/performance-developer): Learn how to write efficient AL code, pages, reports, and web services, and use tools like the AL Profiler to improve performance in Business Central.
  - In the observatory: [Page 2610 "Feature Management"](../../../../../objects/page/2610.md), [Page 9511 "Database Locks"](../../../../../objects/page/9511.md)

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#2229 Surface empty BCPT results as a warning instead of silent success](../../../../../changes/al-go/2229.md) (code change): "BCPT performance tests produce a results file with no entries"
- [#12186 Set several fields in one ModifyAll call](../../../../../changes/bcapps/12186.md) (code change): "Consecutive ModifyAll calls on the same filtered record are merged into a single call"
- [#12609 Confirm before deleting attachments from an unfiltered Doc. Attachment List Factbox](../../../../../changes/bcapps/12609.md) (code change): "A confirmation dialog now prevents accidental bulk deletion of attachments"
- [#134 knowledge(performance): add community rules for performance](../../../../../changes/bcquality/134.md) (code change): "16 community performance rules for Business Central to BCQuality"
- [#135 Correct severe misconception about SetCurrentKey in the knowledge base](../../../../../changes/bcquality/135.md) (code change): "SetCurrentKey generates ORDER BY clauses, not SQL index hints"
- [#148 Add Job Queue reliability and scheduling guidance](../../../../../changes/bcquality/148.md) (code change): "idempotency requirements, UI independence, failure propagation, category-based serialization"
- [#161 AL methods limited during write transactions (RunModal, Codeunit.Run)](../../../../../changes/bcquality/161.md) (code change): "platform restrictions on calling RunModal and Codeunit.Run methods during write transactions"
- [#198 Add BC performance knowledge from OptimAL learnings](../../../../../changes/bcquality/198.md) (code change): "Six new articles on workload-based keys, overlapping indexes, buffered inserts"
- [#205 Preserve business filters when recommending Record.Get](../../../../../changes/bcquality/205.md) (code change): "Preserve business filters when recommending Record.Get. The performance guidance for replacing"
- [#215 knowledge(performance): grouped query (Count + ColumnFilter = HAVING) for distinct values and duplicates](../../../../../changes/bcquality/215.md) (code change): "use query objects with grouped methods and column filters to detect duplicate values"
- [#225 Performance and style knowledge: compute Role Center headlines in the background; build client links with GetUrl](../../../../../changes/bcquality/225.md) (code change): "compute Role Center headlines in the background"
- [#253 knowledge(performance): add trigger-only fields to API pages with AddLoadFields](../../../../../changes/bcquality/253.md) (code change): "prevent JIT loading failures when accessing unbound fields in OnAfterGetRecord"
- [#275 knowledge(performance): Get behind a key-is-set check in and-condition wastes a DB call](../../../../../changes/bcquality/275.md) (code change): "Get behind a key-is-set check in and-condition wastes a DB call"
- [#94 Correct performance knowledge guidance](../../../../../changes/bcquality/94.md) (code change): "Several performance knowledge articles and their samples were corrected for partial records, transactions"
- [#97 Add per-row AL performance guidance](../../../../../changes/bcquality/97.md) (code change): "New performance guidance documents how to use SetAutoCalcFields for per-row FlowFields"
- [Optimizing Business Central Indexes for Performance with Copilot](../../../../../posts/aardvarklabs-blog/3761.md) (community post): "Balance query performance gains against write performance costs"
- [Business Central v29: SQL Table Extensions Redesign Explained](../../../../../posts/aardvarklabs-blog/3983.md) (community post): "storing all custom fields directly in the primary SQL table instead of creating separate extension tables"
- [Business Central 29: The New IsDirty() Flag — Finally a Smarter Way to Detect Record Changes](../../../../../posts/aardvarklabs-blog/4100.md) (community post): "Reduces unnecessary Modify() calls in high-volume or integration scenarios"
- [Dynamics 365 Business Central: compressing API responses at max.](../../../../../posts/demiliani-com/11962.md) (community post): "Brotli significantly decreases bandwidth usage and transfer times for high-volume API calls"
- [Dynamics 365 Business Central: use sequential GUIDs when possible.](../../../../../posts/demiliani-com/12836.md) (community post): "Performance benchmarks showed 42% improvement on inserts and 31% on updates"
- [Dynamics 365 Business Central: AL transaction isolation levels and cache usage.](../../../../../posts/demiliani-com/14031.md) (community post): "Record.ReadIsolation sets the isolation level for reads on a specific record instance"
- [Rec.Truncate in AL](../../../../../posts/duiliotacconi-com/1850.md) (community post): "Truncating a whole table without filters is far faster than DeleteAll"
- [FlowFields with same filters and table in a single OUTER APPLY](../../../../../posts/duiliotacconi-com/1894.md) (community post): "removes duplicate data retrieval and changes the execution plan"
- [Partial Record vs NST Caching : the strange case of Calculate Low Level Code](../../../../../posts/duiliotacconi-com/2149.md) (community post): "Partial record optimization using SetLoadFields can unexpectedly cause performance regressions"
- [Business Central 2026 Release Wave 2: Turn SIFT Indexes On or Off](../../../../../posts/sauravdhyani-com/tag-blogger-com-1999-blog-3122193036149030463-post-3728891053687741480--7cb5bca9a9.md) (community post): "administrators can now turn SIFT indexes on or off directly in the application"
- [AL Runner: Run AL Unit Tests Without a BC Service Tier](../../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-al-runner-run-al-tests-without-bc--693c9fd16b.md) (community post): "making it ideal for CI pre-checks and AI coding agents that need fast feedback loops"
- [If You Can't Make It Fast, Make It Feel Fast](../../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-bc-background-processing-make-it-feel-fast--2f2ea5c72a.md) (community post): "making users wait for work that needs no input from them is a design choice"
- [I Can Turn Off My Code. I Can't Turn Off Yours.](../../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-modify-deserves-the-same-rule-as-validate--71cb43acff.md) (community post): "developers set RunTrigger to false on Insert, Modify, or DeleteAll, they silently disable all subscribers"
- [Optimizing BC Code History Downloads with HTTP Range Requests](../../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-optimizing-bc-code-history-range-requests--ad9c9f15cb.md) (community post): "Optimizing the MSDyn365BC.Sandbox.Code.History repository's daily download pipeline"
- [Planning Table Indexes for the Best Performance](../../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-planning-table-indexes-bc-performance--d30e727e97.md) (community post): "Every added index increases insert or update time by 10-20% and can raise deadlock risk"
- [You don't need the base app to run your unit tests](../../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-unittestswithoutbaseapp--b93d0ec831.md) (community post): "Test pipeline execution time reduced from 8 minutes to under 2 minutes"
- [BC Friday Tips #30 DataAccessIntent](../../../../../posts/thatnavguy-com/https-thatnavguy-com-blog-2025-bc-friday-tips-30-dataaccessintent--bb244afad1.md) (community post): "DataAccessIntent property signals the server to use a replica database"
- [Progress Dialog: Making Business Central Responsive](../../../../../posts/thatnavguy-com/https-thatnavguy-com-blog-2025-progress-dialog-making-business-central-responsive--19fb296c9c.md) (community post): "Progress Dialog prevents user frustration and duplicate entries by showing that a process"
- [Business Central 29: Match Production Database Configuration in Sandbox Environments](../../../../../posts/thinkaboutit-be/8379.md) (community post): "Feature enables more accurate performance testing, extension development, and cloud migration validation"
- [Handling Business Central Telemetry like a boss: iFacto Telemetry – Pt. 3](../../../../../posts/waldo-be/317845.md) (community post): "Performance tracking via start/stop markers on custom methods enables comparison"
- [Troubleshooting Series – Ep3 – Missing Indexes](../../../../../posts/waldo-be/318212.md) (community post): "Troubleshooting missing indexes in Business Central SaaS environments requires understanding"
- [Dynamics 365 Business Central: How to calculate the total (sum) of a column in a table (Four ways)](../../../../../posts/yzhums-com/61561.md) (community post): "each approach has different use cases and performance characteristics"
- [Business Central 2025 wave 2 (BC27): Truncating table data with new AL method (procedure Truncate)](../../../../../posts/yzhums-com/67343.md) (community post): "deletes all records in the current filter range far faster"
- [Business Central 2025 wave 2 (BC27): Add LockTimeoutDuration allow increasing/lowering lock timeout instead of only disabling/enabling it (New Database.LockTimeoutDuration Method)](../../../../../posts/yzhums-com/67858.md) (community post): "developers can raise or lower the timeout instead of only switching it on"
- [Business Central 2025 wave 2 (BC27): Create a new sequential unique GUID (Guid.CreateSequentialGuid Method)](../../../../../posts/yzhums-com/68433.md) (community post): "Sequential GUIDs perform better when used as table keys due to partial sequencing"
- [Business Central 2026 release wave 2 (BC29): Administrators can turn SIFT (SumIndexField Technology) indexes on/off](../../../../../posts/yzhums-com/75894.md) (community post): "SIFT indexes optimize performance of FlowFields"
- [Business Central 2026 release wave 2 (BC29): Faster data loading with improved data model for table extensions (all fields on an AL table are stored in the same table)](../../../../../posts/yzhums-com/76505.md) (community post): "consolidates all table extension fields into a single physical database table instead of companion tables, eliminating SQL JOINs"
- [Concurrency in Business Central: Parallel processes without deadlocks and timeouts](../../../../../videos/-_TaZY2Clh0.md) (video): "Concurrency in Business Central: Parallel processes without deadlocks"
- [Business Central Under the Hood episode 12: Evolving AL for Performance](../../../../../videos/1xdpUmeun-s.md) (video): "performance optimization; data transfer; set load fields"
- [Business Central: Turn SIFT Indexes on or Off](../../../../../videos/bVPFIhkvZEA.md) (video): "index management; database performance; aggregate calculations"
- [Business Central Under the Hood episode 5: How To Make Your AL Code Super Fast](../../../../../videos/lpwDSdEJrIQ.md) (video): "al code performance; database optimization; sql queries; indexing"
- [What's New: Server and Database (2025 release wave 2)](../../../../../videos/M1S2_bgLd3Q.md) (video): "sequential guids; lock timeout; flow field optimization"
- [What's New: Server and Database - A Faster Runtime (2023 release wave 2)](../../../../../videos/tDcT_51ktqo.md) (video): "Session performance; tenant startup; exclusive time telemetry"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
