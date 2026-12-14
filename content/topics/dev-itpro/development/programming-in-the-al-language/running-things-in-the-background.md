---
id: topic/dev-itpro/development/programming-in-the-al-language/running-things-in-the-background
type: topic
title: Running things in the background
summary: "Background processing in AL for Business Central: page background tasks, Session.StartSession, the task scheduler and the job queue. It answers which mechanism to choose, how to create and run each one, how to handle results and errors, and what concurrency and timeout limits apply."
tier: official
language: en
system: development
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
  input_hash: e552476091a3742316708438abe244d085b6031e54243d09e84c25438da897ab
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-async-overview
    title: Asynchronous Processing in AL for Business Central
    date: "2026-10-23"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-job-queue
    title: Job queue
    date: "2023-12-18"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-background-tasks
    title: Page Background Tasks in Business Central
    date: "2026-12-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/session/session-startsession-integer-integer-string-table-method
    title: Session.StartSession(var Integer, Integer [, Text] [, var Record]) Method
    date: "2026-10-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/session/session-stopsession-method
    title: Session.StopSession(Integer [, Text]) Method
    date: "2026-10-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-task-scheduler
    title: Task scheduler
    date: "2024-09-09"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/taskscheduler/taskscheduler-data-type
    title: TaskScheduler data type
    date: "2026-10-01"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-async-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-job-queue
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-background-tasks
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-task-scheduler
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language
    - topic/dev-itpro/development/programming-in-the-al-language/running-things-in-the-background/al-language-reference-background-process
  localizations: []
  videos:
    - video/D7GxnNiGQ14
    - video/fHi8ohBlZro
  posts:
    - post/aardvarklabs-blog/3837
    - post/demiliani-com/13961
    - post/stefanmaron-com/https-stefanmaron-com-posts-bc-background-processing-make-it-feel-fast--2f2ea5c72a
  guidelines: []
  changes:
    - change/bcapps/11257
    - change/bcapps/11262
    - change/bcapps/11890
    - change/bcapps/11950
    - change/bcapps/12117
    - change/bcapps/14135
    - change/bcapps/14485
    - change/bcapps/14499
    - change/bcapps/9820
    - change/bcquality/148
    - change/bcquality/237
learn_toc_path:
  - Development
  - Programming in the AL language
  - Running things in the background
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language
children:
  - topic/dev-itpro/development/programming-in-the-al-language/running-things-in-the-background/al-language-reference-background-process
coverage:
  learn: 7
  code: 0
  video: 2
  blog: 3
  guideline: 0
bc_forms: []
member_hash: 7e973865ef69c54987bbe536a88d425040931744358986d9768ab1f223830a21
narrative: generated
---

# Running things in the background

> Background processing in AL for Business Central: page background tasks, Session.StartSession, the task scheduler and the job queue. It answers which mechanism to choose, how to create and run each one, how to handle results and errors, and what concurrency and timeout limits apply.

Path: [Development](../../development.md) > [Programming in the AL language](../programming-in-the-al-language.md) > Running things in the background · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers the ways AL code can run work outside the current user session. The overview page, Asynchronous Processing in AL, compares page background tasks, Session.StartSession, the task scheduler and the job queue. It notes that each has concurrency and timeout limits that differ between online and on-premises environments.

The other pages go into one mechanism each. Page background tasks run read-only computations in child sessions to keep pages responsive. The task scheduler runs codeunits and reports at a set date and time, with retry for transient errors. The job queue lets end users schedule recurring background jobs through a dispatcher. A subtopic holds the AL language reference pages for background processing.

Start with the asynchronous processing overview to pick a mechanism. Then read the page for that mechanism.

## Key points

- Four mechanisms are compared: page background tasks, Session.StartSession, task scheduler, job queue.
- Concurrency and timeout limits differ between online and on-premises; settings such as ChildSessionsMaxConcurrency and BackgroundSessionsMaxConcurrent are named.
- Page background tasks (version 15.2 and later) run read-only work in child sessions to improve page performance.
- Page background task flow: write a task codeunit, call EnqueueBackgroundTask, read input with GetBackgroundParameters, return output with SetBackgroundTaskResult.
- Page background task results and failures are handled in the OnPageBackgroundTaskCompleted and OnPageBackgroundTaskError triggers.
- Task scheduler uses CreateTask, SetTaskReady, TaskExists and CancelTask to run codeunits and reports at set times. It supports retriable exceptions and failure codeunits.
- Job queue gives end users recurring background jobs through a dispatcher codeunit and an error handler. It covers parameter passing, error messages and permissions.
- A subtopic offers AL language reference pages (3 pages) for background processing.

## Subtopics

- [AL language reference (background processing)](running-things-in-the-background/al-language-reference-background-process.md) (3 pages)

## More Learn pages

- [Asynchronous Processing in AL for Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-async-overview): Compare asynchronous processing options in Business Central. Choose page background tasks, background sessions, scheduled tasks, or job queues for your AL code.
- [Job queue](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-job-queue): Learn about how the job queue works
  - In the observatory: [Codeunit 448 "Job Queue Dispatcher"](../../../../objects/codeunit/448.md), [Codeunit 450 "Job Queue Error Handler"](../../../../objects/codeunit/450.md), [Table 472 "Job Queue Entry"](../../../../objects/table/472.md)
- [Page Background Tasks in Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-background-tasks): Create page background tasks in Business Central to run read-only calculations, handle results and errors, and keep pages responsive.
- [Task scheduler](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-task-scheduler): Learn about scheduled tasks and how the task scheduler works.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#11257 Fix duplicate retention continuations for Waiting jobs](../../../../changes/bcapps/11257.md) (code change): "Fix duplicate retention continuations for Waiting jobs"
- [#11262 Fix retention policy deletion-limit stop propagation](../../../../changes/bcapps/11262.md) (code change): "Fix retention policy deletion-limit stop propagation"
- [#11890 Adding an in-product email storage cleanup](../../../../changes/bcapps/11890.md) (code change): "Scheduler proactively sends admins remediation steps"
- [#11950 Adding an in-product email storage cleanup (backport to releases/29.x)](../../../../changes/bcapps/11950.md) (code change): "Adds codeunits for cleanup, a runner, a scheduler and inbox row deletion"
- [#12117 [Job Queue] Clearer message and attempt number for runs interrupted by the platform](../../../../changes/bcapps/12117.md) (code change): "platform interrupts a job queue run, the log entry message now says"
- [#14135 [Job Queue] Don't cancel the executed task when scheduling the next run](../../../../changes/bcapps/14135.md) (code change): "Job Queue schedules the next run after a successful recurring run or a retry"
- [#14485 [Job Queue] Apply Job Timeout to tasks re-created by the dispatcher](../../../../changes/bcapps/14485.md) (code change): "Job Queue entries are now terminated according to their configured Job Timeout"
- [#14499 Job Queue: resume interrupted finalization on task retry](../../../../changes/bcapps/14499.md) (code change): "Job Queue: resume interrupted finalization on task retry"
- [#9820 Use ReadCommitted isolation for CalcFields in Job Queue Entry GetXmlContent](../../../../changes/bcapps/9820.md) (code change): "Job Queue Entry GetXmlContent method now uses ReadCommitted isolation when reading"
- [#148 Add Job Queue reliability and scheduling guidance](../../../../changes/bcquality/148.md) (code change): "Job Queue reliability and scheduling guidance. Six new performance guidance articles"
- [#237 knowledge(data-modeling): keep business state independent of Job Queue lifetime](../../../../changes/bcquality/237.md) (code change): "Deleting a Job Queue Entry can lose business state"
- [Background Page Tasks in Business Central Explained](../../../../posts/aardvarklabs-blog/3837.md) (community post): "Background page tasks enable pages to automatically refresh themselves or trigger actions"
- [Dynamics 365 Business Central: the mistery around the “Parallel Session Management” codeunit.](../../../../posts/demiliani-com/13961.md) (community post): "Codeunit 490 (Parallel Session Management) is an on-premises job scheduler that fans work across multiple sessions"
- [If You Can't Make It Fast, Make It Feel Fast](../../../../posts/stefanmaron-com/https-stefanmaron-com-posts-bc-background-processing-make-it-feel-fast--2f2ea5c72a.md) (community post): "four background processing tools (Page Background Tasks, StartSession, TaskScheduler, and Job Queue)"
- [20260223 - If You Can’t Make It Fast, Make It Feel Fast](../../../../videos/D7GxnNiGQ14.md) (video): "If You Can't Make It Fast, Make It Feel Fast background processing"
- [What's New: Enhancements to Job Queue (2024 release wave 2)](../../../../videos/fHi8ohBlZro.md) (video): "Job Queue Category Code Queueing; Waiting Status for Queued Jobs"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
