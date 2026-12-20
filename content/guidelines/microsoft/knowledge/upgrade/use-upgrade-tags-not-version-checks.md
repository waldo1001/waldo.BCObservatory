---
id: guideline/microsoft/knowledge/upgrade/use-upgrade-tags-not-version-checks
type: guideline
title: Control upgrade execution with upgrade tags, not version checks
summary: An upgrade tag records completion of a migration per company or database, not progress within it. Subsequent upgrades see the tag and skip the work. Hand-rolled if MyApp.DataVersion().Major < N then ...
tier: official
language: en
tags:
  - upgrade-tag
  - version-check
  - dataversion
  - has-upgrade-tag
  - set-upgrade-tag
  - control-flow
  - commit
  - transaction
  - retry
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
  input_hash: d1745a5c3d73a3f9d5ec66f288141eede6077ea0
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/upgrade/use-upgrade-tags-not-version-checks.md
    title: "microsoft/BCQuality: Control upgrade execution with upgrade tags, not version checks"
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
    - change/bcquality/322
    - change/bcquality/174
repo_path: microsoft/knowledge/upgrade/use-upgrade-tags-not-version-checks.md
layer: microsoft
kind: rule
domain: upgrade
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
  - HasUpgradeTag
  - SetUpgradeTag
---

# Control upgrade execution with upgrade tags, not version checks

> An upgrade tag records completion of a migration per company or database, not progress within it. Subsequent upgrades see the tag and skip the work. Hand-rolled if MyApp.DataVersion().Major < N then ...

[Rule on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/upgrade/use-upgrade-tags-not-version-checks.md) · microsoft layer · upgrade · BC all · tier official · derived

## Description

An upgrade tag records completion of a migration per company or database, not progress within it. Subsequent upgrades see the tag and skip the work. Hand-rolled `if MyApp.DataVersion().Major < N then ...` chains are the wrong tool: they are version-coupled, accumulate stale branches over time, and break when a tenant skips a version.

## Best Practice

Give each independent migration its own tag. For a per-company step, exit if `HasUpgradeTag` is true. Otherwise, call `SetUpgradeTag` only after all the work succeeds. By default, keep the writes and the tag in the same [transaction](../performance/understand-implicit-transaction-boundary.md) so they commit or roll back together.

Consider intermediate commits only if the execution context permits them and partial results are safe to expose. For [checkpointed batches](../performance/avoid-commit-inside-loops.md), persist progress in the same transaction as each chunk so retries skip completed work.

Without a checkpoint, verify that the entire operation can safely repeat after any intermediate commit. Check that source values remain stable and replay cannot duplicate side effects. One idempotent assignment does not establish either condition, and even safe replay does not hide partial results.

See sample: [`use-upgrade-tags-not-version-checks.good.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/upgrade/use-upgrade-tags-not-version-checks.good.al).

## Anti Pattern

Branching on `MyApp.DataVersion().Major > N`, or chains of `< N` / `< M` to decide which upgrade step to run. Such code becomes unmaintainable after a few releases and silently does the wrong thing on tenants that skip versions.

See sample: [`use-upgrade-tags-not-version-checks.bad.al`](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/upgrade/use-upgrade-tags-not-version-checks.bad.al).

An intervening `Commit()` in the migration or a helper is a reason to inspect retry behavior, not a defect by itself. An [ignored or rejected commit](../security/commitbehavior-attribute-scopes-explicit-commits.md) does not persist the writes. If the writes commit but the upgrade fails before the tag commits, `HasUpgradeTag` returns false on retry. Look for changes that would compound on replay: an in-place conversion from dollars to cents, for example, could multiply the same amount by 100 twice.

## See also

- `first-install-dataversion-zero-check.md` — the one situation where reading `DataVersion()` is the right call.
- `register-upgrade-tags-with-subscribers.md` — how to make a tag known to the platform.

## References

- [Using upgrade tags to control upgrade code](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-upgrading-extensions#using-upgrade-tags-to-control-upgrade-code) and [the System Application's tag insert](https://github.com/microsoft/BCApps/blob/0df5cd7b68b96380d52903cf1fa41e2e0db7aaef/src/System%20Application/App/Upgrade%20Tags/src/UpgradeTagImpl.Codeunit.al#L328-L336)
- [Database.Commit()](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/methods-auto/database/database-commit-method) and [CommitBehavior](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/attributes/devenv-commitbehavior-attribute)

## Examples

- [Good: use-upgrade-tags-not-version-checks.good.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/upgrade/use-upgrade-tags-not-version-checks.good.al)
- [Bad: use-upgrade-tags-not-version-checks.bad.al](https://github.com/microsoft/BCQuality/blob/main/microsoft/knowledge/upgrade/use-upgrade-tags-not-version-checks.bad.al)

## Changed by

- [#322 Clarify transaction boundaries and retry safety for upgrade tags](../../../../changes/bcquality/322.md), 2026-12-18
- [#174 Make BCQuality documentation easier for partners to get started](../../../../changes/bcquality/174.md), 2026-09-09

---

From microsoft/BCQuality at 1fee36f, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
