---
id: guideline/microsoft/skills/review/al-service-review
type: guideline
title: AL service review
summary: Reviews AL extensions of service management processes against BCQuality guidance.
tier: official
language: en
tags:
  - review-skill
system: development
review:
  state: derived
  by: null
  at: null
  flags: []
generated:
  at: "2026-12-14T00:16:23.065Z"
  pipeline: 0.2.0
  prompts: {}
  input_hash: ea1b11cf24a1be436e6ead0f66ecc082e0cb52db
evidence:
  - kind: guideline
    url: https://github.com/microsoft/BCQuality/blob/main/microsoft/skills/review/al-service-review.md
    title: "microsoft/BCQuality: AL service review"
    date: "2026-12-10"
    commit: f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7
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
    - change/bcquality/294
  related:
    - to: object/table/5907
      title: table 5907 "Service Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5908
      title: table 5908 "Warranty Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5965
      title: table 5965 "Service Contract Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5980
      title: codeunit 5980 "Service-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5988
      title: codeunit 5988 "Serv-Documents Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5912
      title: codeunit 5912 "ServLedgEntries-Post"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5964
      title: table 5964 "Service Contract Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5940
      title: table 5940 "Service Item"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5901
      title: table 5901 "Service Item Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5902
      title: table 5902 "Service Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/5987
      title: codeunit 5987 "Serv-Posting Journals Mgt."
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/codeunit/22
      title: codeunit 22 "Item Jnl.-Post Line"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/32
      title: table 32 "Item Ledger Entry"
      label: possibly related
      why: a code span in the rule names it
      by: code
    - to: object/table/5900
      title: table 5900 "Service Header"
      label: possibly related
      why: a code span in the rule names it
      by: code
repo_path: microsoft/skills/review/al-service-review.md
layer: microsoft
kind: skill
domain: null
bc_version:
  - all
technologies:
  - al
countries:
  - w1
application_area:
  - all
examples: 0
identifiers:
  - ServContractManagement
  - OnAfterInitItemLedgEntry
  - OnAfterPostServiceDoc
  - PreviewMode
  - OnBeforeServLedgerEntrySaleInsert
  - OnServLedgEntryToServiceLineOnBeforeServLineInsert
  - ServiceLedgerEntry
  - ServiceLedgerEntryParm
  - OnCreateServiceLedgerEntryOnBeforeServLedgEntryInsert
  - OnBeforeCreateInvoice
  - OnAfterCreateInvoice
---

# AL service review

> Reviews AL extensions of service management processes against BCQuality guidance.

[Skill on GitHub](https://github.com/microsoft/BCQuality/blob/main/microsoft/skills/review/al-service-review.md) · microsoft layer · review skill · BC all · tier official · derived

Reviews AL source changes against the `service` knowledge domain in BCQuality. This is a leaf action skill composed by `al-code-review`.

## Source

Use READ's **Bounded retrieval for review skills** workflow with `-Domain service`. Consume every catalog page across enabled layers before applying this leaf's Relevance and Worklist; preserve each exact catalog path and open complete bodies only for exact paths selected by the Worklist. If the helper or prepared index is unavailable or invalid, use READ's explicit path-discovery and bounded native-read fallback.

## Relevance

Apply READ's frontmatter matching rules against the task context. Use the target version from `app.json` when available and `[al]` for technologies. Retain conditionally applicable files only when configured; cap resulting confidence at `medium` and name every unknown dimension in the finding message.

Return `not-applicable` when the input contains none of the following: table extensions of service document, posted service document, `Service Ledger Entry`, `Warranty Ledger Entry` or `Service Contract Header`, or event subscribers to `Service-Post`, `Serv-Documents Mgt.`, `ServLedgEntries-Post` or `ServContractManagement`. Also review inputs that extend `Service Contract Line`, `Service Item`, `Service Item Line` or `Service Line`, or subscribe to `Serv-Posting Journals Mgt.`, `Service Item Line` or `Service Line`.

Before returning `not-applicable`, also admit a subscriber to `Item Jnl.-Post Line` that uses service context, such as a service order check or a lookup on `Service Item Line` or `Service Item`. For example, an `OnAfterInitItemLedgEntry` subscriber that only copies an inventory journal field to `Item Ledger Entry` does not qualify on its own.

## Worklist

Match relevant entries against the changed objects and subscribers named in Relevance. The following targeted checks cover the reviewable `service` articles:

- A subscriber to `OnAfterPostServiceDoc` declares a `PreviewMode` parameter, calls an external service directly or calls `Commit`, or code reads the posted service document with `Get` from an event raised before `Finalize` — `mirror-service-fields-and-follow-up-after-service-posting`.
- A field added to `Service Ledger Entry` is missing from one of the ordinary service-document insert paths required by the input, or service or warranty ledger entries are modified after posting — `carry-service-fields-to-service-and-warranty-ledger-entries`. Do not flag usage-only coverage when only usage entries need the field. Review contract-created entries against `service-contract-invoices-are-built-from-contract-service-ledger-entries`.
- A subscriber to `OnBeforeServLedgerEntrySaleInsert` reads `Service Contract Line` or is meant to fill contract invoice entries, an `OnServLedgEntryToServiceLineOnBeforeServLineInsert` subscriber reads `ServiceLedgerEntry` instead of `ServiceLedgerEntryParm`, a contract-line value is copied only in `OnCreateServiceLedgerEntryOnBeforeServLedgEntryInsert` when prepaid contracts are in scope, a per-contract value is written to `Service Header` when invoices can be combined, or logic in `OnBeforeCreateInvoice` / `OnAfterCreateInvoice` is expected to run for batch contract invoicing — `service-contract-invoices-are-built-from-contract-service-ledger-entries`.
- A `Service Item` field is mirrored on item, resource or journal tables with no copy on `Service Item Line` and `Service Line`, or a posting subscriber looks up the service item by the order number — `carry-service-item-fields-through-service-item-lines-and-posting`.

Resolve layer conflicts per READ. When no service knowledge exists, emit `no-knowledge`; when knowledge exists but no article matches the changed code, emit `completed` with no findings.

## Action

Evaluate every worklist article against the changed objects and the subscribers that touch the process.

- Emit `major` for a subscriber that modifies posted ledger entries, that performs external side effects during posting preview, that declares a parameter the publisher does not have, or that subscribes to an event that does not exist or is not available to the app's target.
- Emit `minor` for a missing copy path, a mismatched field number or a copy-and-modify subscriber on posted document tables.
- Do not emit applicability-only information.

Set confidence to `high` when the table extensions and subscribers involved are all visible, and `medium` when the source table extension or the target table is outside the input. Domain-scoped agent findings follow DO's precision bar and remain capped at `minor`/`medium`.

Provide `suggested-code` only for a complete, local replacement. Otherwise set `suggested-code-omission-reason`.

Outcome selection follows DO: `completed`, `no-knowledge`, `not-applicable`, `partial`, or `failed`.

## Output

Output conforms to the DO findings-report contract. Every finding this skill emits MUST set `findings[].domain` to `"Service"`. A populated example:

```json
{
  "skill": {
    "id": "al-service-review",
    "version": 1
  },
  "outcome": "completed",
  "summary": {
    "counts": {
      "blocker": 0,
      "major": 1,
      "minor": 0,
      "info": 0
    },
    "coverage": {
      "worklist-size": 1,
      "items-evaluated": 1
    }
  },
  "findings": [
    {
      "id": "microsoft/knowledge/service/carry-service-fields-to-service-and-warranty-ledger-entries.md",
      "severity": "major",
      "message": "The custom field is copied to Service Ledger Entry after posting by a modify loop. ServLedgEntries-Post builds the entries field by field, so the value should be set through its events during posting.",
      "location": {
        "file": "src/Service/ServiceZonePosting.Codeunit.al",
        "line": 16
      },
      "references": [
        {
          "path": "microsoft/knowledge/service/carry-service-fields-to-service-and-warranty-ledger-entries.md"
        }
      ],
      "confidence": "high",
      "domain": "Service",
      "suggested-code-omission-reason": "each ledger entry type needs its own event subscriber"
    }
  ],
  "suppressed": []
}
```

When no applicable knowledge is available, the report is:

```json
{
  "skill": {
    "id": "al-service-review",
    "version": 1
  },
  "outcome": "no-knowledge",
  "summary": {
    "counts": {
      "blocker": 0,
      "major": 0,
      "minor": 0,
      "info": 0
    },
    "coverage": {
      "worklist-size": 0,
      "items-evaluated": 0
    }
  },
  "findings": [],
  "suppressed": []
}
```

### Before returning

Validate the draft report before returning it. Save it to a temporary file and run
`tools/Validate-FindingsReport.ps1 -ReportPath <draft> -SourceRoot <review root> -SourcePaths <reviewed files> -RetrievedArticlePaths <every article path whose complete body Get-KnowledgeArticles returned>`
from the BCQuality root. If it reports errors, correct the draft and validate again; never return a report that fails.
Common corrections:

- Always include `suppressed`; emit `[]` when nothing was suppressed.
- Never emit `sub-results` or `skipped-sub-skills` from a leaf, not even as empty arrays.
- Omit optional fields instead of emitting empty or guessed values. Omit `suggested-code` and set `suggested-code-omission-reason` when there is no safe replacement. Omit `references[].sha` unless you were given the BCQuality commit SHA; never use a helper's content `sha256`.
- Keep `location.range.start-line` equal to `line`, and `items-evaluated` at most `worklist-size`.

If the validator cannot run, check these rules and the DO contract by hand. Either way this check is self-attestation; the consumer still validates the returned report.

## Names

- [table 5907 "Service Ledger Entry"](../../../../objects/table/5907.md) (possibly related: a code span names it)
- [table 5908 "Warranty Ledger Entry"](../../../../objects/table/5908.md) (possibly related: a code span names it)
- [table 5965 "Service Contract Header"](../../../../objects/table/5965.md) (possibly related: a code span names it)
- [codeunit 5980 "Service-Post"](../../../../objects/codeunit/5980.md) (possibly related: a code span names it)
- [codeunit 5988 "Serv-Documents Mgt."](../../../../objects/codeunit/5988.md) (possibly related: a code span names it)
- [codeunit 5912 "ServLedgEntries-Post"](../../../../objects/codeunit/5912.md) (possibly related: a code span names it)
- [table 5964 "Service Contract Line"](../../../../objects/table/5964.md) (possibly related: a code span names it)
- [table 5940 "Service Item"](../../../../objects/table/5940.md) (possibly related: a code span names it)
- [table 5901 "Service Item Line"](../../../../objects/table/5901.md) (possibly related: a code span names it)
- [table 5902 "Service Line"](../../../../objects/table/5902.md) (possibly related: a code span names it)
- [codeunit 5987 "Serv-Posting Journals Mgt."](../../../../objects/codeunit/5987.md) (possibly related: a code span names it)
- [codeunit 22 "Item Jnl.-Post Line"](../../../../objects/codeunit/22.md) (possibly related: a code span names it)
- [table 32 "Item Ledger Entry"](../../../../objects/table/32.md) (possibly related: a code span names it)
- [table 5900 "Service Header"](../../../../objects/table/5900.md) (possibly related: a code span names it)

## Changed by

- [#314 Measure and improve how agents discover knowledge (ADO 663696)](../../../../changes/bcquality/314.md), 2026-12-10
- [#294 Add AL guidance for Service, Subscription Billing and Shopify](../../../../changes/bcquality/294.md), 2026-12-08

---

From microsoft/BCQuality at f42e458, MIT License, Copyright (c) 2026 Microsoft Corporation ([license](../../../LICENSE-BCQuality.txt)).
