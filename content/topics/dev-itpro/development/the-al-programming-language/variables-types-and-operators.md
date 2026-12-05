---
id: topic/dev-itpro/development/the-al-programming-language/variables-types-and-operators
type: topic
title: Variables, types, and operators
summary: Variables, data type conversion, and operators in the AL language for Business Central. It answers questions about declaring and scoping variables, system-defined variables such as Rec and CurrPage, operator types and precedence, and how AL converts types in expressions.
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
  input_hash: f9629816510bf08cd9ad773fb83b126ef8c3055888dbd5aa33582e74ecfc860b
evidence:
  - kind: learn
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-operators
    title: AL operators
    date: "2026-11-11"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-protected-variables
    title: Protected variables
    date: "2024-05-24"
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
    url: https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-system-defined-variables
    title: System-defined variables
    date: "2024-04-26"
    commit: null
    t: null
    quote: null
links:
  learn:
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-operators
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-type-conversion-expressions
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-variables
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-arithmetic-operators
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-boolean-operators
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-protected-variables
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-relational-operators
    - https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-system-defined-variables
  objects: []
  features: []
  topics:
    - topic/dev-itpro/development/the-al-programming-language
  localizations: []
  videos: []
  posts: []
  guidelines: []
learn_toc_path:
  - Development
  - The AL programming language
  - Variables, types, and operators
toc_file: dev-itpro/TOC.md
parent: topic/dev-itpro/development/the-al-programming-language
children: []
coverage:
  learn: 8
  code: 0
  video: 0
  blog: 0
  guideline: 0
bc_forms: []
member_hash: cbfd1875e6981d4ef5fbc4fa5c70213e9ce9ed2d1a6a52058604191a6d9e4ce8
narrative: generated
---

# Variables, types, and operators

> Variables, data type conversion, and operators in the AL language for Business Central. It answers questions about declaring and scoping variables, system-defined variables such as Rec and CurrPage, operator types and precedence, and how AL converts types in expressions.

Path: [Development](../../development.md) > [The AL programming language](../the-al-programming-language.md) > Variables, types, and operators · tier official · system development · narrative **unreviewed** (model text not yet checked)

## Overview

This section covers the building blocks of AL expressions: variables and operators. The variable pages explain user-defined and system-defined variables, naming rules, automatic initialization, and the protected keyword, which lets table, page and report extensions access variables of the base object.

The operator pages start with an overview of all AL operators (arithmetic, comparison, logical, conditional, compound assignment) and their hierarchy. Separate pages then detail arithmetic operators, relational operators, and boolean operators (not, and, or, xor), including valid data type combinations and resulting types.

The type conversion page explains how the compiler automatically promotes values to more general types when operands are mixed or assigned. Start with AL variables and AL operators, then use the detailed operator pages and the type conversion page when you need exact behavior for specific data types.

## Key points

- AL variables can be user-defined or system-defined, with naming rules and automatic initialization.
- System-defined variables include Rec, xRec, CurrPage, CurrReport, RequestOptionsPage, and CurrFieldNo, giving access to current records, pages, and reports.
- Protected variables use the protected keyword to share variables between tables and table extensions, pages and page extensions, and reports and report extensions.
- AL operators cover arithmetic, comparison, logical, conditional, and compound assignment types, with a defined operator hierarchy.
- Arithmetic operators (+, -, *, /, DIV, MOD) have type conversion rules for unary and binary use, with notes on overflow and concatenation.
- Relational operators return boolean values and include an in-range operator, with rules for comparing different data types.
- Boolean operators are not, and, or, and xor, working on boolean expressions and returning booleans.
- The compiler automatically converts types in expressions, using numeric and string type hierarchies to promote to the more general type.

## Learn pages

- [AL operators](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-operators): Describes the operators you can use in AL for Business Central.
- [AL type conversion in expressions](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-type-conversion-expressions): Description of how AL types can be converted.
- [AL variables](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-variables): Description of AL user-defined and system-defined variables.
- [Arithmetic operators](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-arithmetic-operators): Description of the arithmetic operators in AL for Business Central.
- [Boolean operators](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-boolean-operators): Description of the Boolean operators in AL for Business Central.
- [Protected variables](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-protected-variables): The protected keyword can be used to make variables accessible between tables and table extensions, pages and page extensions and report and report extensions.
- [Relational operators](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-al-relational-operators): Description of the relational operators in AL and how they are used to compare expressions, as well as valid uses of relational operators.
- [System-defined variables](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/devenv-system-defined-variables): Describes the system-defined variables that are automatically declared and initialized in AL for Business Central.

Source: Microsoft Learn (CC BY 4.0). Descriptions are Learn's own.
