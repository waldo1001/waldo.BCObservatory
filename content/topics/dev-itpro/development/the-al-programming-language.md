---
id: topic/dev-itpro/development/the-al-programming-language
type: topic
title: The AL programming language
summary: "The AL programming language section covers language fundamentals for Business Central extensions: statements, methods, error handling, labels, access modifiers and XML comments. It also covers variables and types, object types, preprocessor directives and code analysis. It answers how to write, structure and extend AL code."
tier: official
language: en
system: development
review:
  state: reviewed
  by: opus
  at: "2026-12-14T00:44:19.285Z"
  flags: []
generated:
  at: "2026-12-15T01:01:40.444Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: ea8a5da79062bf5220d965b829e75c1e09a954fc29a92f3c3555e80be1af3ed2
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-complextypes
    title: AL complex types
    date: "2024-03-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-control-statements
    title: AL control statements
    date: "2026-12-04"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reference-overview
    title: AL development environment reference overview
    date: "2025-05-14"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-error-handling
    title: AL error handling
    date: "2024-03-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-operators
    title: AL operators
    date: "2026-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/directives/devenv-directives-in-al
    title: AL Preprocessor Directives Overview
    date: "2026-10-05"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-simple-statements
    title: AL simple statements
    date: "2025-01-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-type-conversion-expressions
    title: AL type conversion in expressions
    date: "2025-02-07"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-variables
    title: AL variables
    date: "2026-11-11"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/analyzers/appsourcecop
    title: AppSourceCop analyzer
    date: "2026-10-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-arithmetic-operators
    title: Arithmetic operators
    date: "2024-07-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-boolean-operators
    title: Boolean operators
    date: "2024-07-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/analyzers/codecop
    title: CodeCop analyzer
    date: "2026-10-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-codeunit-object
    title: Codeunit object
    date: "2025-05-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-control-addin-object
    title: Control add-in object
    date: "2025-03-20"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-entitlement-object
    title: Entitlement object
    date: "2025-03-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-extensible-enums
    title: Extensible Enums
    date: "2025-05-21"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dev-faq
    title: FAQ for Developing in AL
    date: "2025-06-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-customization-object
    title: Page customization object
    date: "2025-08-19"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-ext-object
    title: Page extension object
    date: "2024-11-13"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-page-object
    title: Page object
    date: "2024-04-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-ext-object
    title: Permission Set Extension Object
    date: "2026-11-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-object
    title: Permission set object
    date: "2025-06-02"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/analyzers/pertenantextensioncop
    title: PerTenantExtensionCop analyzer
    date: "2026-10-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/directives/devenv-directive-pragma
    title: Pragma Directives in AL Overview
    date: "2026-10-05"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-profile-object
    title: Profile object
    date: "2024-09-30"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-programming-in-al
    title: Programming in AL
    date: "2025-01-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-protected-variables
    title: Protected variables
    date: "2024-05-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-query-object
    title: Query object
    date: "2024-11-22"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/directives/devenv-directive-region
    title: Region Directives for Organizing AL Code
    date: "2026-10-05"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-relational-operators
    title: Relational operators
    date: "2024-04-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-report-object
    title: Report object
    date: "2024-09-16"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-rule-set-syntax-for-code-analysis-tools
    title: Ruleset for the code analysis tool
    date: "2022-06-24"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-system-defined-variables
    title: System-defined variables
    date: "2024-04-26"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-table-ext-object
    title: Table extension object
    date: "2024-04-17"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-table-keys
    title: Table keys
    date: "2026-09-22"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-table-object
    title: Table object
    date: "2026-06-12"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/analyzers/uicop
    title: UICop analyzer
    date: "2026-10-01"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-using-access-modifiers
    title: Using Access Modifiers in AL
    date: "2022-09-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-using-code-analysis-tool
    title: Using the code analysis tool
    date: "2026-08-25"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-complextypes
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-control-statements
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reference-overview
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-error-handling
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-simple-statements
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dev-faq
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-programming-in-al
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-using-access-modifiers
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-methods
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-using-labels
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-xml-comments
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development
    - topic/dev-itpro/development/the-al-programming-language/variables-types-and-operators
    - topic/dev-itpro/development/the-al-programming-language/objects
    - topic/dev-itpro/development/the-al-programming-language/preprocessor-directives-in-al
    - topic/dev-itpro/development/the-al-programming-language/code-analysis
  localizations: []
  videos:
    - video/qlFEdXPjX6A
  posts:
    - post/gerardorenteria-blog/10701
    - post/nataliekarolak-com/3653
    - post/stefanmaron-com/https-stefanmaron-com-posts-al-language-tests-executable-spec--79efdf9030
  guidelines: []
learn_toc_path:
  - Development
  - The AL programming language
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development
children:
  - topic/dev-itpro/development/the-al-programming-language/variables-types-and-operators
  - topic/dev-itpro/development/the-al-programming-language/objects
  - topic/dev-itpro/development/the-al-programming-language/preprocessor-directives-in-al
  - topic/dev-itpro/development/the-al-programming-language/code-analysis
coverage:
  learn: 45
  code: 0
  video: 1
  blog: 3
  guideline: 0
bc_forms: []
member_hash: dc77893b4664aae97ffd100f26ecf3c5de655899ad5186dcfe50dc0d23450399
narrative: generated
---

# The AL programming language

> The AL programming language section covers language fundamentals for Business Central extensions: statements, methods, error handling, labels, access modifiers and XML comments. It also covers variables and types, object types, preprocessor directives and code analysis. It answers how to write, structure and extend AL code.

Path: [Development](../development.md) > The AL programming language · tier official · system development · narrative reviewed (checked by Opus)

## Overview

This section documents AL, the language used to build Business Central extensions. The hub's own pages cover the core constructs: simple and control statements, methods, complex return types, labels, access modifiers, error handling and XML comments. "Programming in AL" gives the general fundamentals, including variable declarations, triggers and code reuse.

Subtopics go deeper. Variables, types, and operators covers declaration, scoping, system variables such as Rec and CurrPage, operator precedence and type conversion. Objects describes each AL object type and how to extend it. Preprocessor directives covers conditional compilation, regions and pragmas. Code analysis is a further subtopic.

Start with "Programming in AL" for the basics, then move to the statements and methods pages. Use the Objects subtopic when working on a specific object type. The AL development environment reference overview and the FAQ help with object, property and trigger lookups and with tooling questions.

## Key points

- Control statements: if-then-else, case, for, foreach, while and repeat-until.
- Simple statements: assignment (including compound assignment operators), method statements and AssertError for tests.
- Access modifiers (internal, local, protected, public) control visibility at compile time. The internalsVisibleTo setting is also covered.
- Error handling: error dialogs, try methods, error collection, the ErrorInfo data type and error telemetry.
- Labels are translatable string constants with Comment, Locked and MaxLength parameters, used for captions, tooltips and messages.
- Objects subtopic covers codeunits, tables, pages, queries, reports, XMLports, enums, control add-ins and permission sets.
- Preprocessor directives: #if/#else/#elif/#endif, #define/#undef, #region, and #pragma warning and implicitwith.
- XML comments with triple slashes enable IntelliSense and autogenerated documentation with ALDoc.

## Subtopics

- [Variables, types, and operators](the-al-programming-language/variables-types-and-operators.md) (8 pages)
- [Objects](the-al-programming-language/objects.md) (16 pages)
- [Preprocessor directives in AL](the-al-programming-language/preprocessor-directives-in-al.md) (3 pages)
- [Code analysis](the-al-programming-language/code-analysis.md) (7 pages)

## More Learn pages

- [AL complex types](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-complextypes): With AL complex types, you can return most types from procedures in AL for Business Central
- [AL control statements](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-control-statements): Compound, conditional, and repetitive control statements in AL for Business Central.
- [AL development environment reference overview](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-reference-overview): Overview of the objects in the AL Language development environment.
- [AL error handling](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-error-handling): Deal with unexpected situations that occur when code is run in AL for Business Central.
- [AL simple statements](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-simple-statements): Describes the simple, single-line statements in AL for Business Central with examples
- [FAQ for Developing in AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-dev-faq): Overview of frequently asked questions for development using the AL language.
- [Programming in AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-programming-in-al): AL is the programming language used for manipulating data such as retrieving, inserting, and modifying records in a Business Central database. It controls the execution of the various application objects, such as pages, reports, or codeunits.
- [Using Access Modifiers in AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-using-access-modifiers): Describes how the AL access modifiers can be used in code.
- [Working with AL methods](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-methods): Methods also known as procedures are a fundamental programming element in AL for Business Central.
- [Working with Labels in AL for Business Central](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-using-labels): Learn how to work with labels in AL, the translatable string constants that Business Central displays as captions, descriptions, and messages.
- [XML comments in code](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-xml-comments): Learn about adding documentation to AL code by including XML elements in a special syntax.

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [AL Language extension for Microsoft Dynamics 365 Business Central version 15.0.1433841 (New version)](../../../posts/gerardorenteria-blog/10701.md) (community post): "The AL Language extension version 15.0 introduces implicit conversion between Record and RecordRef"
- [Docs: What’s new in BC 27 for developers](../../../posts/nataliekarolak-com/3653.md) (community post): "New AL methods for GUID creation, truncate operations, text manipulation"
- [AL Language Tests: An Executable Spec for How BC Actually Behaves](../../../posts/stefanmaron-com/https-stefanmaron-com-posts-al-language-tests-executable-spec--79efdf9030.md) (community post): "executable specification of AL language behavior by running tests"
- [What's New: AL Language (2025 release wave 2)](../../../videos/qlFEdXPjX6A.md) (video): "AL Language (2025 release wave 2). Topics: al language; allowing customizations; mask type"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
