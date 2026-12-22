---
id: topic/dev-itpro/development/rules-guidelines-and-best-practices/best-practices/al-code
type: topic
title: AL code
summary: "AL code best practices for Business Central extensions: naming conventions, file structure, formatting, deprecation with obsolete attributes and CLEAN symbols, prefix and suffix rules, and rules that cause app validation failures. It answers questions about how to write, name, and retire AL code so it passes Marketplace submission."
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-22T00:52:55.120Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 80208c1e5159a27746862f3f2876f31f32c31883a0db937f0e2654603846b6e5
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-bestpracticesforalcode
    title: Best practices for AL code
    date: "2026-02-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-deprecation-guidelines
    title: Best Practices for Deprecation of AL Code
    date: "2024-04-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-prefix-suffix
    title: Prefix and suffix for naming in extensions
    date: "2023-04-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-overview
    title: Rules and guidelines for AL code
    date: "2026-12-01"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-bestpracticesforalcode
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-deprecation-guidelines
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-prefix-suffix
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-overview
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/rules-guidelines-and-best-practices/best-practices
  localizations: []
  videos: []
  posts:
    - post/dvlprlife-com/https-www-dvlprlife-com-2026-06-weekly-review-business-central-al-development-june-21-27-2026--a323467e2a
    - post/jeremyvyska-com/1449
    - post/nataliekarolak-com/3494
    - post/yzhums-com/20603
  guidelines: []
  changes:
    - change/bcapps/11609
    - change/bcapps/11682
    - change/bcapps/12078
    - change/bcapps/9700
    - change/bcquality/105
    - change/bcquality/119
    - change/bcquality/128
    - change/bcquality/136
    - change/bcquality/147
    - change/bcquality/193
    - change/bcquality/227
    - change/bcquality/228
    - change/bcquality/249
    - change/bcquality/251
    - change/bcquality/273
    - change/bcquality/323
    - change/bcquality/65
    - change/bcquality/95
learn_toc_path:
  - Development
  - Rules, guidelines, and best practices
  - Best practices
  - AL code
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/rules-guidelines-and-best-practices/best-practices
children: []
coverage:
  learn: 4
  code: 0
  video: 0
  blog: 4
  guideline: 0
bc_forms: []
member_hash: ba956ebb86ef285878ddc0a53474259a24c07dfcd7d43b7bbd61833d0d693b78
narrative: generated
---

# AL code

> AL code best practices for Business Central extensions: naming conventions, file structure, formatting, deprecation with obsolete attributes and CLEAN symbols, prefix and suffix rules, and rules that cause app validation failures. It answers questions about how to write, name, and retire AL code so it passes Marketplace submission.

Path: [Development](../../../development.md) > [Rules, guidelines, and best practices](../../rules-guidelines-and-best-practices.md) > [Best practices](../best-practices.md) > AL code · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section collects the guidance for writing AL code in Business Central extensions. It has four pages and no subtopics. They cover general coding conventions, how to deprecate code, how to name objects with a prefix or suffix, and the rules that app validation enforces.

Start with "Best practices for AL code" for file naming, object naming, method declaration, variable naming, formatting, and line length. Then read "Prefix and suffix for naming in extensions" to see why an affix is needed to prevent name collisions and how it ties to Marketplace standards, affix registration, and AppSourceCop.

Use "Rules and guidelines for AL code" before you submit an app. It lists critical errors, important errors, and 14 common pitfalls behind validation failures. Use "Best Practices for Deprecation of AL Code" when you retire objects or members. It explains how Microsoft obsoletes code in the Base App, and you can follow the same pattern.

## Key points

- General conventions cover file naming, object naming, method declaration, variable naming, code formatting, and line length.
- A prefix or suffix on extension object names prevents name collisions and is part of the Marketplace submission standards.
- The affix page covers affix registration, namespaces, and the AppSourceCop check.
- The rules page separates critical errors (encryption key function restrictions, sensitive data protection) from important errors.
- 14 common pitfalls that cause app validation failures are listed, including prefix/suffix requirements, data classification, translation files, and permission sets.
- Deprecation uses preprocessor directives and the ObsoleteState, ObsoleteTag, and ObsoleteReason properties.
- The deprecation page describes CLEAN version symbols (CLEAN15 to CLEAN18) as the pattern Microsoft uses in the Base App.

## Learn pages

- [Best practices for AL code](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-bestpracticesforalcode): Best practices for writing AL code for Business Central.
- [Best Practices for Deprecation of AL Code](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-deprecation-guidelines): Description of best practices and guidelines for deprecating code in the Base App for Business Central.
- [Prefix and suffix for naming in extensions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-prefix-suffix): Use a prefix or suffix for names in your extension. This rule applies to all objects, including tables, pages, and codeunits. This topic explains the benefits and guidelines for using a prefix or suffix."
- [Rules and guidelines for AL code](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/compliance/apptest-overview): Describing the steps you must go through to successfully submit your Dynamics 365 Business Central app to Marketplace.

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#11609 [Main]-Reduce redundant record restriction checks in item journal line](../../../../../changes/bcapps/11609.md) (code change): "Record restriction checks in item journal operations are optimized"
- [#11682 [Expense Agent] Remove migration TODO and analyzer suppressions](../../../../../changes/bcapps/11682.md) (code change): "Replaced broad AA0073 suppression with compliant temporary-record variable names"
- [#12078 [29.x]Reduce allocations in the "Export to Execl" scenario (#11870)](../../../../../changes/bcapps/12078.md) (code change): "Reuses the default CellDecorator instead of creating new instances for each column-row combination"
- [#9700 Rename TempCustomMigrationTableBuffer back to CustomMigrationTableBuffer](../../../../../changes/bcapps/9700.md) (code change): "Removes the Temp prefix that violated AA0237 on a non-temporary variable"
- [#105 Promote validated community knowledge](../../../../../changes/bcquality/105.md) (code change): "Community AL best practice articles are promoted to Microsoft-endorsed knowledge"
- [#119 Add batch-2 FP guards: sentence-case action captions + PK Get is transaction-cached](../../../../../changes/bcquality/119.md) (code change): "Action captions that express imperative commands should use sentence case"
- [#128 knowledge: improve review precision from BCApps PR 10080 feedback](../../../../../changes/bcquality/128.md) (code change): "Two knowledge articles revised after maintainers gave thumbs-down feedback"
- [#136 Add community knowledge: AL boolean operators do not short-circuit](../../../../../changes/bcquality/136.md) (code change): "AL gives no short-circuit guarantee for and, or or xor"
- [#147 ShowMandatory + OnQueryClosePage Check](../../../../../changes/bcquality/147.md) (code change): "Two new UI community knowledge articles with code examples demonstrate best practices"
- [#193 Clarify locale-safe DateFormula Evaluate inputs](../../../../../changes/bcquality/193.md) (code change): "Clarify locale-safe DateFormula Evaluate inputs. Adds a Microsoft Style article"
- [#227 Evaluation: keep sample comments for the two articles whose rule is about comments](../../../../../changes/bcquality/227.md) (code change): "articles about comments themselves retain full-line comments in samples"
- [#228 Knowledge: isolated events, FilterGroup scope, BLOB CalcFields and stream text encoding](../../../../../changes/bcquality/228.md) (code change): "Six knowledge articles added to guide developers on isolated events, FilterGroup scope, BLOB CalcFields"
- [#249 Route guard-dependent and/or conditions to the short-circuit article](../../../../../changes/bcquality/249.md) (code change): "AL performance review skill gains a targeted cue to worklist the boolean-operators-do-not-short-circuit article"
- [#251 Clarify 20-character limit for assignable permission set names](../../../../../changes/bcquality/251.md) (code change): "Assignable permission sets have a 20-character name limit, not the general 30-character limit"
- [#273 knowledge(style): SetFilter date operands as replacement values; product name via ProductName](../../../../../changes/bcquality/273.md) (code change): "SetFilter rule prevents date text parsing issues by requiring date operands"
- [#323 Remove the local Label example from mechanical suggested-code fixes](../../../../../changes/bcquality/323.md) (code change): "Remove the local Label example from mechanical suggested-code fixes"
- [#65 Add data-modeling and appsource knowledge articles (MICROSOFT layer)](../../../../../changes/bcquality/65.md) (code change): "Seven remedial BCQuality knowledge articles added to the MICROSOFT layer covering data-modeling patterns, AppSource conventions, and styling best practices"
- [#95 style-review: calibrate analyzer-redundant rules to info; keep correctness bugs out of style scope](../../../../../changes/bcquality/95.md) (code change): "al-style-review skill recalibrates analyzer-redundant rules to info severity and clarifies domain boundaries"
- [Weekly Review: Business Central AL Development – June 21–27, 2026](../../../../../posts/dvlprlife-com/https-www-dvlprlife-com-2026-06-weekly-review-business-central-al-development-june-21-27-2026--a323467e2a.md) (community post): "Moving older AL apps to namespaces improves object clarity, reduces naming friction"
- [BC Code Intelligence: Your New VS Code AI Development Partner](../../../../../posts/jeremyvyska-com/1449.md) (community post): "BC-specific guidance from 14 specialized AI experts covering architecture, coding, debugging, testing, security"
- [How to write good tooltips as a BC developer](../../../../../posts/nataliekarolak-com/3494.md) (community post): "following patterns like starting with Specifies"
- [Dynamics 365 Business Central: 5 ways to check whether a string starts or ends with specific text in AL](../../../../../posts/yzhums-com/20603.md) (community post): "StartsWith() and EndsWith() are the recommended standard methods for simple"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
