---
id: guideline/microsoft/knowledge/xmlport/xmlport-run-import-argument-must-match-direction
type: guideline
title: The `Import` argument of `Xmlport.Run` must match the XMLport's `Direction`
summary: Xmlport.Run(Number [, RequestWindow] [, Import] [, Record]) takes an optional Import argument that says whether the XMLport imports or exports, and its default is true.
tier: official
language: en
tags:
  - xmlport
  - xmlport-run
  - direction
  - import
  - export
  - requestwindow
  - runtime-error
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-17T00:11:31.754Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: a233e54e3256f964deca760b3925db229d67f226
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/xmlport/xmlport-run-import-argument-must-match-direction.md
    title: "microsoft/BCQuality: The `Import` argument of `Xmlport.Run` must match the XMLport's `Direction`"
    date: "2026-12-10"
    commit: 63d8cb1e909872e161bea39de2bd92a54fb92bd0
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
    - change/bcquality/314
    - change/bcquality/277
repo_path: microsoft/knowledge/xmlport/xmlport-run-import-argument-must-match-direction.md
layer: microsoft
kind: rule
domain: xmlport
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
  - RequestWindow
---

# The `Import` argument of `Xmlport.Run` must match the XMLport's `Direction`

> Xmlport.Run(Number [, RequestWindow] [, Import] [, Record]) takes an optional Import argument that says whether the XMLport imports or exports, and its default is true.

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/xmlport/xmlport-run-import-argument-must-match-direction.md) · microsoft layer · xmlport · BC all · tier official · derived

## Description

`Xmlport.Run(Number [, RequestWindow] [, Import] [, Record])` takes an optional `Import` argument that says whether the XMLport imports or exports, and its default is `true`. When the XMLport's `Direction` property is `Import` or `Export`, the argument must agree with that direction or the call fails at run time. The consequence is easy to miss: running an export-only XMLport as `Xmlport.Run(Id, false)` leaves `Import` at its default of `true`, which contradicts `Direction = Export`. The call compiles, and the mismatch appears only when the code runs.

The argument selects the direction only when `Direction` is `Both` and no request page is shown. With a request page, it sets the default of the direction option the user sees.

## Best Practice

When calling `Xmlport.Run` on an XMLport with `Direction = Export`, pass `false` for `Import` explicitly. For `Direction = Import`, the default is already correct; passing `true` documents the intent. For `Direction = Both`, always pass the argument so the direction does not depend on a default.

See sample: [`xmlport-run-import-argument-must-match-direction.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/xmlport/xmlport-run-import-argument-must-match-direction.good.al).

## Anti Pattern

`Xmlport.Run(Xmlport::"Customer Export", false);` against an XMLport declared with `Direction = Export`. The author suppressed the request page and assumed the declared direction would be used; the omitted third argument defaults to import and the call raises a run-time error. Reviewer signal: a two-argument `Xmlport.Run` whose target XMLport is export-only.

Do not report a two-argument call when the target's `Direction` is `Import`, and do not infer the direction from the XMLport's name when its definition is not available. A three-argument call such as `Xmlport.Run(Id, false, false)` is the compliant shape for an export-only XMLport, not a violation: the second argument is `RequestWindow` and the third is `Import`, so `Import` is already passed as `false`.

See sample: [`xmlport-run-import-argument-must-match-direction.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/xmlport/xmlport-run-import-argument-must-match-direction.bad.al).

## References

[Xmlport.Run method](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/methods-auto/xmlport/xmlport-run-method) and [Direction property](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/developer/properties/devenv-direction-property).

## Examples

- [Good: xmlport-run-import-argument-must-match-direction.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/xmlport/xmlport-run-import-argument-must-match-direction.good.al)
- [Bad: xmlport-run-import-argument-must-match-direction.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/xmlport/xmlport-run-import-argument-must-match-direction.bad.al)

## Changed by

- [#314 Measure and improve how agents discover knowledge (ADO 663696)](../../../../changes/bcquality/314.md), 2026-12-10
- [#277 knowledge: translations, assisted setup, API queries, and a new xmlport domain](../../../../changes/bcquality/277.md), 2026-11-19

---

From microsoft/BCQuality at 63d8cb1, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
