---
id: topic/dev-itpro/development/programming-in-the-al-language/program-building-blocks/statements
type: topic
title: Statements
summary: "AL statements cover the building blocks that make up AL code: simple statements (assignment, method calls, AssertError) and control statements (if-then-else, case, for, foreach, while, repeat-until). It answers questions about statement syntax, compound assignment operators, test assertions, and how to branch or loop."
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
  input_hash: 86c9d54ac96266feccb5d724a3c0a797161debb947fd59636b75c04df3408c21
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-control-statements
    title: AL control statements
    date: "2026-12-04"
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
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-control-statements
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-simple-statements
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/programming-in-the-al-language/program-building-blocks
  localizations: []
  videos:
    - video/9-eo7b2xg8Q
  posts: []
  guidelines: []
  changes:
    - change/bcquality/161
learn_toc_path:
  - Development
  - Programming in the AL language
  - Program building blocks
  - Statements
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/programming-in-the-al-language/program-building-blocks
children: []
coverage:
  learn: 2
  code: 0
  video: 1
  blog: 0
  guideline: 0
bc_forms: []
member_hash: feb88a96df85ca6ff7f9fcc121d3da411f12dc2849711dcb8503edca09bce7b3
narrative: generated
---

# Statements

> AL statements cover the building blocks that make up AL code: simple statements (assignment, method calls, AssertError) and control statements (if-then-else, case, for, foreach, while, repeat-until). It answers questions about statement syntax, compound assignment operators, test assertions, and how to branch or loop.

Path: [Development](../../../development.md) > [Programming in the AL language](../../programming-in-the-al-language.md) > [Program building blocks](../program-building-blocks.md) > Statements · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

Statements are the basic units of executable code in AL. This section has two pages, split by whether a statement changes the flow of execution.

AL simple statements run sequentially and do not alter code flow. The page covers assignment statements, method statements, compound assignment operators and AssertError statements used in tests. AL control statements cover conditional execution, loops and statement grouping, with programming conventions and examples. The control statements page lists a 2023 release wave 1 version.

Start with simple statements if you need assignment or method call syntax. Go to control statements when you need to choose between branches or repeat code.

## Key points

- Simple statements are assignment, method, and AssertError statements, and they run sequentially without changing code flow.
- Compound assignment operators are described on the simple statements page.
- AssertError statements are used for test assertions.
- Conditional execution uses if-then-else and case statements.
- Loops are available as for, foreach, while, and repeat-until.
- Control statements can also group statements, and the page gives programming conventions and examples.
- The control statements page references 2023 release wave 1.

## Learn pages

- [AL control statements](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-control-statements): Compound, conditional, and repetitive control statements in AL for Business Central.
- [AL simple statements](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-simple-statements): Describes the simple, single-line statements in AL for Business Central with examples

## Videos, posts and code changes

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [#161 AL methods limited during write transactions (RunModal, Codeunit.Run)](../../../../../changes/bcquality/161.md) (code change): "how to structure code to avoid triggering the runtime error"
- [The "Continue" Keyword Finally Comes to AL — 3 Practical Examples (BC 2025 Wave 1)](../../../../../videos/9-eo7b2xg8Q.md) (video): "continue keyword in AL"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
