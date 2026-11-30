---
id: topic/dev-itpro/development/programming-in-the-al-language/program-building-blocks/statements
type: topic
title: Statements
summary: "AL statements in Business Central: simple statements (assignment, method, AssertError) and control statements (compound, if-then-else, case, for, foreach, while, repeat-until). Use it for questions about statement syntax, code flow, loops and compound assignment operators."
tier: official
language: en
system: development
review:
  state: reviewed
  by: opus
  at: "2026-11-30T15:09:01.785Z"
  flags: []
generated:
  at: "2026-11-30T15:09:09.787Z"
  pipeline: 0.2.0
  prompts:
    hub-topic: 1
  input_hash: b36d39d0ab4c63469b476189e393673eab99860347a8c1c33f48905dea2faf26
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-control-statements
    title: AL control statements
    date: "2025-03-26"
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

> AL statements in Business Central: simple statements (assignment, method, AssertError) and control statements (compound, if-then-else, case, for, foreach, while, repeat-until). Use it for questions about statement syntax, code flow, loops and compound assignment operators.

Path: [Development](../../../development.md) > [Programming in the AL language](../../programming-in-the-al-language.md) > [Program building blocks](../program-building-blocks.md) > Statements · tier official · system development · narrative reviewed (checked by Opus)

## Overview

Statements are the building blocks that make up AL code. This section has two pages that split them by how they affect execution: simple statements that run one after another, and control statements that change the flow of code.

The simple statements page covers assignment statements, method statements and AssertError statements, including compound assignment operators and the use of AssertError in test code. The control statements page covers compound statements, conditional structures (if-then-else, case) and repetitive structures (for, foreach, while, repeat-until).

Start with the simple statements page for basic syntax, then move to control statements when you need branching or loops.

## Key points

- Simple statements run sequentially and do not alter code flow.
- Simple statement types: assignment, method and AssertError.
- Compound assignment operators are described on the simple statements page.
- AssertError statements are used for test assertions.
- Control statements manage code flow with compound, conditional and repetitive structures.
- Conditional statements: if-then-else and case.
- Loops: for, foreach, while and repeat-until.
- The control statements page lists 2023 release wave 1.

## Learn pages

- [AL control statements](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-control-statements): Compound, conditional, and repetitive control statements in AL for Business Central.
- [AL simple statements](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-simple-statements): Describes the simple, single-line statements in AL for Business Central with examples

## Videos and posts

Linked by a Haiku matcher with a grounding quote from the item's summary (link/topics.ts); machine-generated.

- [The "Continue" Keyword Finally Comes to AL — 3 Practical Examples (BC 2025 Wave 1)](../../../../../videos/9-eo7b2xg8Q.md) (video): "continue keyword in AL"

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
