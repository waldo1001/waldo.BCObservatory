---
id: guideline/microsoft/knowledge/security/reset-keeps-the-company-selected-by-changecompany
type: guideline
title: Reset keeps the company selected by ChangeCompany
summary: On a company-specific table, ChangeCompany redirects subsequent reads on that record variable. Reset() clears filters and restores the primary key, but the variable still points to the selected company.
tier: official
language: en
tags:
  - changecompany
  - reset
  - company-isolation
  - record
  - cross-company
  - current-company
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-20T00:11:39.830Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: 3a1e892557cd3c52dc6718d76d2f0ce2b4cd3771
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/security/reset-keeps-the-company-selected-by-changecompany.md
    title: "microsoft/BCQuality: Reset keeps the company selected by ChangeCompany"
    date: "2026-12-18"
    commit: 1fee36f98688c11fd9067b00fcb597804ae8023e
    t: null
    quote: null
links:
  learn: []
  objects: []
  features: []
  topics: []
  localizations: []
  videos: []
  posts: []
  guidelines: []
  changes:
    - change/bcquality/325
repo_path: microsoft/knowledge/security/reset-keeps-the-company-selected-by-changecompany.md
layer: microsoft
kind: rule
domain: security
bc_version:
  - all
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 2
identifiers:
  - ChangeCompany
---

# Reset keeps the company selected by ChangeCompany

> On a company-specific table, ChangeCompany redirects subsequent reads on that record variable. Reset() clears filters and restores the primary key, but the variable still points to the selected company.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/security/reset-keeps-the-company-selected-by-changecompany.md) · microsoft layer · security · BC all · tier official · derived

## Description

On a company-specific table, `ChangeCompany` redirects subsequent reads on that record variable. `Reset()` clears filters and restores the primary key, but the variable still points to the selected company. When a customer number exists in both companies, a subsequent `Get` may succeed and return a different customer's name.

## Best Practice

Trace which company each lookup must use and who may receive the result. A service may have permission to read a partner company solely to check eligibility while its caller may receive only current-company details. Use a separate record variable for the local lookup or call `ChangeCompany()` without an argument before reading local data on the redirected variable.

Report a security finding when the returned value or side effect crosses an evidenced company boundary. Identify the intended company, the selected company and the data exposed. `ChangeCompany` respects the user's access rights. A wrong-company value alone establishes a correctness issue. Claim unauthorized disclosure only when the code or supplied context establishes the restriction on the recipient.

See sample: [`reset-keeps-the-company-selected-by-changecompany.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/security/reset-keeps-the-company-selected-by-changecompany.good.al).

## Anti Pattern

A service checks eligibility in a partner company, calls `Reset()` and uses the same variable to return a name that the caller may receive only from the current company. The partner's name can escape even though the eligibility check was permitted.

Do not flag a reset between two intentionally remote reads or a lookup on a separate local variable. If the intended scope is unknown, do not infer a security boundary from the method sequence alone.

See sample: [`reset-keeps-the-company-selected-by-changecompany.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/security/reset-keeps-the-company-selected-by-changecompany.bad.al).

## References

- [Record.ChangeCompany and the current company](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/methods-auto/record/record-changecompany-method)
- [Record.Reset and its effects on the record variable](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/methods-auto/record/record-reset-method)

## Examples

- [Good: reset-keeps-the-company-selected-by-changecompany.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/security/reset-keeps-the-company-selected-by-changecompany.good.al)
- [Bad: reset-keeps-the-company-selected-by-changecompany.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/security/reset-keeps-the-company-selected-by-changecompany.bad.al)

## Changed by

- [#325 Clarify company selection after Reset and test intentional remote reads](../../../../changes/bcquality/325.md), 2026-12-18

---

From microsoft/BCQuality at 1fee36f, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
