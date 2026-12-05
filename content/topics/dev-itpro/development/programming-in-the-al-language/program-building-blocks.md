---
id: topic/dev-itpro/development/programming-in-the-al-language/program-building-blocks
type: topic
title: Program building blocks
summary: "Program building blocks in AL: statements, operators, system-defined variables, access modifiers, and XML comments. It answers questions about AL syntax, expressions, branching and looping, symbol visibility, and inline documentation."
tier: official
language: en
system: development
review:
  state: unreviewed
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-05T01:04:19.775Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: 090190c1276af06cd7a6108237569c3bb5516bae131384677661c5a305d4b5a6
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-control-statements
    title: AL control statements
    date: "2026-12-04"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-simple-statements
    title: AL simple statements
    date: "2025-01-24"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-using-access-modifiers
    title: Using Access Modifiers in AL
    date: "2022-09-27"
    commit: null
    t: null
    quote: null
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-xml-comments
    title: XML comments in code
    date: "2024-12-09"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-operators
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-system-defined-variables
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-using-access-modifiers
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-xml-comments
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language
    - topic/dev-itpro/development/programming-in-the-al-language/program-building-blocks/statements
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Development
  - Programming in the AL language
  - Program building blocks
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language
children:
  - topic/dev-itpro/development/programming-in-the-al-language/program-building-blocks/statements
coverage:
  learn: 6
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: aed8ffed3b8c1bae3d55bb7ded6548eadb463b5c9a144631cce30ce05d032c08
narrative: generated
---

# Program building blocks

> Program building blocks in AL: statements, operators, system-defined variables, access modifiers, and XML comments. It answers questions about AL syntax, expressions, branching and looping, symbol visibility, and inline documentation.

Path: [Development](../../development.md) > [Programming in the AL language](../programming-in-the-al-language.md) > Program building blocks · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers the basic elements used to write AL code. Statements are the core: simple statements (assignment, method calls, AssertError) and control statements (if-then-else, case, for, foreach, while, repeat-until). Operators are used inside expressions for arithmetic, comparison, logical, conditional and compound operations.

The other pages cover the context and structure around the code. System-defined variables such as Rec, xRec, CurrPage, CurrReport and RequestOptionsPage give access to the current record, page or report. Access modifiers control the visibility of objects and members. XML comments document code inline.

Start with Statements and AL operators to learn the syntax. Then read system-defined variables for runtime context. Use access modifiers and XML comments when designing APIs and documenting them.

## Key points

- Statements include simple ones (assignment, method calls, AssertError) and control ones (if-then-else, case, for, foreach, while, repeat-until).
- AL operators include arithmetic, comparison, logical, conditional and compound assignment operators. The page also covers operator hierarchy and data type conversion rules.
- System-defined variables include Rec, xRec, CurrPage, CurrReport, RequestOptionsPage and CurrFieldNo.
- Access modifiers are internal, local, protected and public. They control visibility of tables, fields, codeunits and queries at compile time.
- The internalsVisibleTo setting lets other modules see internal members.
- XML comments use triple slashes and supported XML tags on codeunits, tables, interfaces and methods.
- XML comments feed IntelliSense and autogenerated help with ALDoc.

## Subtopics

- [Statements](program-building-blocks/statements.md) (2 pages)

## More Learn pages

- [AL operators](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-operators): Describes the operators you can use in AL for Business Central.
- [System-defined variables](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-system-defined-variables): Describes the system-defined variables that are automatically declared and initialized in AL for Business Central.
- [Using Access Modifiers in AL](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-using-access-modifiers): Describes how the AL access modifiers can be used in code.
- [XML comments in code](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-xml-comments): Learn about adding documentation to AL code by including XML elements in a special syntax.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
