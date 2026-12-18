---
issue: 69
status: implemented
---

# Microsoft's test apps as pages: test codeunits, their handlers and the Library codeunits, with links to the lines

Status: implemented, 2026-12-17 (branch `build/microsoft-test-apps`, section 12). Decision: D134 (reserved, appended to `docs/DECISIONS.md` at ship time). Milestone: M66. Owner: waldo.
Scope: the code pillar's config and job (a third snapshot kind `tests` beside `w1` and `apps`), the object pages, the
object, symbol and file indexes, the site and the MCP as readers of those pages. Every claim below was verified against
the tree at `77ae7ed2f` (origin/main, nightly of 2026-12-17) on 2026-12-17; upstream numbers come from a sparse clone of
microsoft/BCApps `main` at `eafc2a1` (2026-12-17), covering exactly the scope of section 1, and from the GitHub API for
the sandbox history. Not in scope: test source text and procedure bodies (D10, section 3), tests of the first-party apps
and of the country layers, test diffs between versions, "tested by" on product object pages (all in section 8).

## 1. Goal

Issue #69 says the Observatory does not include Microsoft's test apps. It is right.

- `config/versions.json:76-100` lists what the code job extracts from BCApps: Base Application (`src/Layers/W1/BaseApp`),
  System Application (`src/System Application/App`), Business Foundation (`src/Business Foundation/App`), the first-party
  apps (`"apps": "src/Apps/W1/*/app"`, line 91) and the country layers. The comment on line 75 says the first-party
  apps carry "no tests, no demo data"; the sandbox-history entry (line 102) says each app sits "next to a Test folder
  that must not be extracted".
- The committed data holds no test codeunit: `git grep '"Subtype":"Test"' -- data/code/<major>` finds 0 objects for every
  snapshot major (BC23 to BC30). The only `"Subtype":"TestRunner"` objects are two tooling codeunits inside Base
  Application, in BC28, BC29 and BC30: Codeunit 130400 "CAL Test Runner" and Codeunit 130402 "CAL Command Line Test
  Runner" (`data/code/30/w1/objects-codeunit-2.jsonl`).
- A search for the best-known test library, `bc_search "Library - Sales"` (object_type codeunit), finds no keyword match
  and returns five unrelated Sales Line Suggestions codeunits by meaning (2026-12-17). Codeunit 130509 "Library - Sales"
  is upstream at `src/Layers/W1/Tests/ApplicationTestLibrary/LibrarySales.Codeunit.al:4`.
- bc-code-atlas is not a substitute today: its `bcatlas_search` has an `include_tests` flag (default false), but two
  probes with it set (a "Library - Sales" query, and one with `paths: ["*Test*"]`) returned only base-application objects
  whose names contain "Test" (Test Report-Print, Sales Document - Test), no test app. Whether another country or version
  corpus holds them is not verified (section 9).
- What readers get about tests today is prose: 20 BCQuality testing rules (`content/guidelines/microsoft/knowledge/testing/`,
  D126) and pull request summaries (`content/changes/bcapps/*`). Neither shows what a Microsoft test looks like.

Where the tests live, measured on the clone (script: `python3 -I measure.py <clone> <data dir>`, regex based, so counts
are close, not exact; the extractor's own counts replace them in phase 1):

| measure (BC30, scope below) | value |
|---|---|
| `.al` files, size | 2,297 files, 103.5 MB (`src/Layers/W1/Tests` 1,858 files 98.8 MB; `src/System Application/Test` and `Test Library` 431 files 4.5 MB; `src/Business Foundation/Test` and `Test Library` 8 files 0.2 MB) |
| objects | 2,279: 1,977 codeunits, 106 tables, 67 permission sets, 64 pages, 25 enum extensions, 14 page extensions, 9 reports, 8 xmlports, 5 enums, 3 queries, 1 table extension |
| codeunit `Subtype` | Test 1,625 (1,624 `Test`, 1 `test`), Normal 334 (the Library codeunits among them), TestRunner 9, Install 5, Upgrade 4 |
| attributes (lines starting `[Name`) | `[Test]` 45,195; `[HandlerFunctions]` 18,028; `[ModalPageHandler]` 3,262; `[TransactionModel]` 1,731; `[RequestPageHandler]` 1,295; `[ConfirmHandler]` 1,168; `[MessageHandler]` 865; `[PageHandler]` 578; `[StrMenuHandler]` 200; `[SendNotificationHandler]` 199; `[TestPermissions]` 70 |
| procedures per test codeunit (1,623 codeunits, 96,040 procedures) | median 32, mean 59, p95 216, max 624 |
| object ids | 128000 to 149202; 0 duplicate `type/id` inside the scope; 0 of the 2,279 collide with the 27,697 BC30 objects already in `data/code/30` |
| BC30 objects already in the id range 130000 to 149999 | 45, in Base Application, CoreLocalizationPack, IntrastatIT, LibraryNoTransactions and others (the two CAL test runners and `LibraryNoTransactions` are among them) |

The upstream tree has 5,203 `.al` files (273.6 MB) in test folders across all layers and apps; that figure comes from
the GitHub tree API, which returned `truncated: true`, so it is a lower bound. It is the reason section 3 rejects storing
test source.

**Expected storage**, measured on 2026-12-17 unless marked "estimate". The site's budget is the tight one: the latest Pages
run (run 50048467910, step "Size budget") reports **756.9 MB tar of 900 MB, headroom 143.1 MB, warning from 800 MB**; the
`objects` section is 460.9 MB in 51,984 files. The site grew from 695.3 MB (`docs/HANDOFF.md:394`, 2026-10-12) to 756.9 MB
(2026-12-17), about 28 MB a month.

| where | growth | basis |
|---|---|---|
| `data/code/30/tests/` (committed JSONL) | **30.4 MB**, 2,295 objects, 101,396 procedures, 0 parse errors, 2.4 MB gzipped | the real extractor (`EXTRACTOR_VERSION` 5) run on the clone, 7.9 s |
| `data/code/28/tests/`, `data/code/29/tests/` | about 30 MB each (estimate) | BC29 has the same upstream layout; BC28 reads another source and is measured in phase 1 |
| markdown pages in `content/objects/` (committed) | about 30 MB (27 to 33) | 2,310 existing W1 codeunit pages fit `2,922 + 189 bytes x procedures`, applied to 1,978 test codeunits; the 317 other objects at the mean size of their type |
| indexes (`data/index/`, also in the site) | about 2 MB (`pages-objects` +1.4 MB at 591 bytes a row; `symbols-procs` +0.35 MB for the 4,309 global procedures of non-test codeunits; `files.json` about 1 MB, estimate) | existing bytes per row; the 45,195 `[Test]` procedures stay out of `symbols-procs`, which would add 4.7 MB and drown `proc:` search |
| **repository working tree** | **about +125 MB** (snapshots 91 + pages 30 + indexes 3) | sum of the rows above; about +15 MB compressed in git history (estimate) |
| **Pages tar, proposed: markdown twin for all 2,295 objects, HTML only for the 240 Library codeunits** | **about +35 MB, to about 792 MB**: 8 MB under the warning line, 108 MB of headroom | pages +33 MB (HTML is 2.5 times its markdown twin: 13.3 KB against 5.3 KB on 5,751 built codeunit pages), indexes +2 MB |
| Pages tar, if every test object also got an HTML page (rejected, section 3) | +96 to +125 MB, to 855 to 885 MB | the same fit; leaves 15 to 45 MB to the 900 MB failure line, about one month of growth |
| the same proposal with compact procedure rows (fallback, task 9) | about +19 MB, to about 776 MB (estimate: 70 bytes a procedure, not yet rendered) | |

Choosing BC28 to BC30 over BC30 alone costs +61 MB in the repository and nothing on the site: pages are keyed by object, not
by version. At 28 MB a month the proposal moves the runway to the 900 MB line from about 5 months to about 4.

Two claims of the issue need a correction. "Data-driven tests": there is no `InlineData`-style attribute in the scope
(`grep -rE 'InlineData|\[TestHandler|\[DataSet'` over the clone finds none); the data-driven pattern that exists is the AI
Test Toolkit's, `Codeunit "Test Input Json"` with `AITTestContext.GetQuery()` (`src/Business Foundation/Test/NoSeriesCopilot/src/NoSeriesCopilotAccuTests.Codeunit.al:29-39`).
"Test handlers" are the handler attributes in the table above. And the Observatory can show how tests are structured, which
handlers and Library codeunits are declared, but not how `asserterror` is combined with them: that is inside bodies (section 3).

After this change:
- The tests of the W1 core (Base Application, System Application, Business Foundation, plus their Test Library apps) are
  object pages for BC28, BC29 and BC30: every test codeunit with its `[Test]` procedures, its handler attributes and its
  `TestPermissions`; every Library codeunit with its public procedure signatures; the supporting tables, pages and enums.
- Each procedure row links to the exact line on GitHub at the commit the snapshot was built from.
- They are found through `bc_search`, `bc_get_object`, `bc_cat` and the site search, flagged as test code, and kept out of
  every W1, first-party-app and country count, diff, narrative, deprecation list and the galaxy.
- No source text and no procedure body is stored: D10 and `CONTENT-NOTICE.md` row "source code: metadata only" hold.

## 2. Reader- and agent-facing behaviour, after

**Object page of a test codeunit** (page key `codeunit/132940`, same path scheme as every object):

```
# Codeunit 132940 "External Doc. No. Tests-Sales"

Test code in app Tests-ERM-Sales. Present in BC28, BC29, BC30. [Source on GitHub](https://github.com/microsoft/BCApps/blob/<sha>/src/Layers/W1/Tests/ERM-Sales/ExternalDocNoTestsSales.Codeunit.al)

## Tests (3)
| Procedure | Line | Handlers |
| ExternalDocNoNotificationForInvoice | 24 | RecallNotificationHandler, SendNotificationHandler |
| ExternalDocNoNotificationForOrder   | 60 | RecallNotificationHandler, SendNotificationHandler |
| ExternalDocNoNotificationForCrMemo  | 96 | RecallNotificationHandler, SendNotificationHandler |

## Other procedures (7)
Initialize, EnableShowExternalDocAlreadyExistNotification, ... SendNotificationHandler (handler, line 175) ...
```

(Real record, `src/Layers/W1/Tests/ERM-Sales/ExternalDocNoTestsSales.Codeunit.al:1-185` at `eafc2a1`; the app name is the
`name` of that app's `app.json` and is verified at build time, section 4.) Handler functions are listed as a procedure
role (`handler`) when their name is named in some `[HandlerFunctions]` of the same codeunit. The existing sections that
apply (properties, events, "Ask your agent", version timeline) render as for any object; the sections that do not apply
to tests (Neighbourhood galaxy ring, localizations, Obsolete radar) are absent.

**Object page of a Library codeunit** (Codeunit 130509 "Library - Sales"): the same page; its procedures table carries
the full signature (`CreateSalesHeader(var SalesHeader: Record "Sales Header"; DocumentType: Enum "Sales Document Type";
SellToCustomerNo: Code[20])`, line 762) and the line link. This answers "which Library codeunit creates a sales header and
with what parameters" without leaving the Observatory.

**Frontmatter**: one new optional field on object pages, `test_role`: `test` (codeunit `Subtype = Test`), `runner`
(`Subtype = TestRunner`), `library` (codeunit that is not a test and lives in a test-library app, or whose name starts
`Library`), `support` (any other object in a test app). Absent on product objects. `app` already exists and holds the test
app (for example `Tests-ERM`).

**Search**: test objects are search records of type `object` (D86 symbol search covers their procedures and
`event:` symbols as for any object); `bc_search(app: "Tests-ERM")` already filters by app. No new MCP parameter. (Corrected at build time: the
pages do need two section keys in `packages/mcp/src/sections.ts`, so there is an MCP release, 0.15.3; section 12.)

**Site**: every test object has its markdown twin (`/objects/codeunit/132940.md`), which is what the MCP reads
(`packages/mcp/src/server.ts:109`). Only `test_role: library` objects (240 codeunits, 4,527 procedures) also get an HTML page;
for `test`, `runner` and `support` objects the HTML route is not generated, so they are reached through `bc_search`,
`bc_get_object`, `bc_cat` and the markdown twin, not through the site search. The HTML page header shows a "Test code" chip.
No new section, no new nav entry; test objects are excluded from the galaxy and the heatmap and from the type counts shown on
the home page. This is a storage decision (section 1, "Expected storage"), reversible by one condition in
`site/src/pages/objects/[...id]/index.astro`.

## 3. Decisions

**D134 (draft text).** Microsoft's W1 core tests are indexed as structure with pointers, never as source (2026-12-17,
M66). The code job gets a third snapshot kind `tests` (`data/code/<major>/tests/`, beside `w1` and `apps`) so that W1 and
first-party-app snapshots, diffs, counts and narratives do not change. Test objects get object pages with test and handler
attributes, Library signatures and links to the lines at the snapshot commit. Procedure bodies are not stored (D10),
and `CONTENT-NOTICE.md` row "source code" is unchanged. Scope: BC28, BC29, BC30, the W1 core apps. A key collision
between a test object and a W1, app or country object gives the test page the key `<type>/<id>-test`.

Rejected, with the reason:
- **Store test source** (the issue's literal ask): reverses D10 and the "never source text" policy, and at least 273.6 MB
  of test `.al` across all layers (103.5 MB for the W1 core in BC30 alone, three majors) does not fit the Pages budget:
  143.1 MB of headroom to 900 MB on 2026-12-17 (section 1). bc-code-atlas already exists for bodies (D67).
- **An HTML page for every test object**: +96 to +125 MB on the site, 855 to 885 MB in total, past the 800 MB warning line
  and within 15 to 45 MB of the 900 MB failure. The markdown twin is what agents read; HTML is kept for the 240 Library
  codeunits only.
- **Test procedures in `symbols-procs`**: +4.7 MB and 45,195 `[Test]` names in `proc:` search, next to the product procedures
  they test.
- **Curated excerpts of exemplar tests** (full source of a hand-picked set): carves an MIT exception out of D10 and needs a
  curation file the owner maintains. Section 8 keeps it as the follow-up if structure turns out not to be enough.
- **Test objects inside the `w1` snapshot**: every W1 count, diff, narrative, the heatmap and the deprecation radar would
  change, and W1 diffs of BC28 to BC30 would mix product and test changes. The `apps` snapshot was split off for the same
  reason (`config/versions.json:75`, "kept out of W1 so version diffs compare like with like").
- **One page per test app or folder instead of per object**: cheaper, but a Library codeunit's signature table is the
  thing readers need, and `bc_get_object`, `bc_cat` and `bc_search` resolve objects by `type/id`.
- **Atlas only** (document `include_tests=true` and stop): the two probes above found no test app in the default corpus.

## 4. Contract

Config, `config/versions.json` under `code.<source>.tests` (new key; schema is the existing `ConfiguredApp` shape):

```jsonc
"bcapps": { /* existing keys */
  "tests": {
    "glob": "src/Layers/W1/Tests/*",
    "apps": [
      { "path": "src/System Application/Test" },
      { "path": "src/System Application/Test Library" },
      { "path": "src/Business Foundation/Test" },
      { "path": "src/Business Foundation/Test Library" }
    ]
  }
},
"sandbox-history": { /* existing keys */
  "tests": {
    "glob": "Tests-*",
    "apps": [
      { "path": "Application Test Library" },
      { "path": "System Application Test" },
      { "path": "System Application Test Library" },
      { "path": "Business Foundation Tests" },
      { "path": "Business Foundation Test Libraries" }
    ]
  }
}
```

(BC28 `releases/28.x` of BCApps has no `Layers` folder, `config/versions.json` `bcapps_has_baseapp: false`, so BC28 reads the
sandbox history like every other BC28 snapshot: `snapshot_source: "sandbox-history"`.)

Functions, files:
- `pipeline/code/diff.ts:375`: `export const TESTS = "tests";` beside `APPS`.
- `pipeline/code/job.ts` `expandApps` (line 73): a `*` inside a segment (`Tests-*`) matches the prefix, only directories
  are returned (today a loose file such as `src/Layers/W1/Tests/InstallCodeunit.Codeunit.al` or `AppTests.code-workspace`
  would be returned as an "app"). The app name of a glob hit is the `name` in its `app.json` (verified:
  `src/Layers/W1/Tests/ERM/app.json` is "Tests-ERM", and the BC28 history folder `Tests-ERM` carries the same name), the
  folder name when there is no `app.json`. Entries of `apps` are named by `app.json` too. The folder names differ between
  sources (`ERM` and `Tests-ERM`); the app names do not.
- `pipeline/code/job.ts:275` (sparse paths) gets the test paths; `:309-312` (apps snapshot write) gets a sibling that writes
  `country: "tests"`, `layer: "base"`, manifest `apps`, `files`, `parse_errors`, and extracts with `docs: false`.
- Test snapshots are written only when the config has `tests`; majors without a manifest (BC23 to BC27, diff-only) are
  skipped as `apps` is.
- `pipeline/render/object.ts:103` and `:120` (the `["w1", APPS]` part lists) take `TESTS` as a third part, with the
  `apps` fallback pattern of line 120 (a missing manifest falls back, no throw); `:178` (country list) and
  `pipeline/code/diff.ts:371`, `pipeline/code/files-index.ts:30` exclude `TESTS` from the country list as they exclude
  `APPS`. `pipeline/render/objects-index.ts:65`, `symbols-index.ts:61` and `files-index.ts:41` iterate `TESTS` too.
- `pipeline/render/symbols-index.ts:71` and `:148` (global procedures into `symbols-procs`): a procedure of a `TESTS` object
  is indexed only when its object's `test_role` is `library`; `test`, `runner` and `support` procedures are not (section 1,
  storage table).
- `site/src/pages/objects/[...id]/index.astro` (`getStaticPaths`): skips objects whose `test_role` is `test`, `runner` or
  `support`; `site/src/pages/objects/[...id].md.ts` (the markdown twin) keeps all of them.
- `pipeline/code/diff.ts:325-339` (the parts a version diff reads) does not take `TESTS`: the W1, apps and country diffs
  are unchanged. `present_in`, `changed_in` and `first_version` of a test page come from its own snapshots (hash per major),
  as for any object, with no diff artifact (section 8).
- `pipeline/code/callgraph.ts` does not run on `TESTS` in this spec (section 8).
- `EXTRACTOR_VERSION` stays 5: the extractor already records `properties.Subtype`, `properties.TestPermissions` and, per
  procedure, `attributes[{name, args}]` (record of Codeunit 130400 in `data/code/30/w1/objects-codeunit-2.jsonl`:
  `"attributes":[{"name":"Scope","args":["'OnPrem'"]}]`). A handler list arrives as one string argument
  (`HandlerFunctions('RecallNotificationHandler,SendNotificationHandler')`), split on `,` at render time.
- `pipeline/render/test-role.ts` (new): `testRole(o: AlObject, appName: string): "test" | "runner" | "library" | "support"`
  and `handlersOf(proc): string[]`, pure functions.
- `schemas/frontmatter.object.json`: optional `test_role` (enum of the four), no other change.
- Key collision: `objectPageKey` of a test object that equals a key already taken by a W1, apps or country object gets
  `-test` appended (the `ownPageKey` precedent, `pipeline/render/object.ts:69`); the renderer writes the collisions to the
  run report. Measured today: none in BC30 (table in section 1); BC28 and BC29 are measured in phase 1.

GitHub link: `https://github.com/microsoft/BCApps/blob/<commit>/<file>#L<line>` for a BCApps snapshot (`commit` and `file`
are in the object record), and `https://github.com/StefanMaron/MSDyn365BC.Sandbox.Code.History/blob/<commit>/<file>#L<line>`
for BC28 (`config/versions.json` `repos`). BC28's link points at a community mirror, not at Microsoft; the page says so.

Example record (`data/code/30/tests/objects-codeunit-1.jsonl`, abbreviated; same `al-object@1` schema, `country: "tests"`):

```json
{"schema":"al-object@1","version":"30","country":"tests","layer":"base","app":"Tests-ERM-Sales","type":"codeunit","id":132940,
 "name":"External Doc. No. Tests-Sales","file":"src/Layers/W1/Tests/ERM-Sales/ExternalDocNoTestsSales.Codeunit.al",
 "properties":{"Subtype":"Test","TestPermissions":"Disabled"},
 "procedures":[{"name":"ExternalDocNoNotificationForInvoice","scope":"global","params":[],"returns":null,
   "attributes":[{"name":"Test","args":[]},{"name":"HandlerFunctions","args":["'RecallNotificationHandler,SendNotificationHandler'"]}],"line":24}]}
```

## 5. Test plan (write first)

Unit tests, `tests/unit/test-apps.test.ts` and additions to existing files; fixtures are tiny AL files in
`tests/fixtures/test-apps/`, no network, no LLM.
1. `expandApps(root, "Tests-*")` on a fixture root with folders `Tests-ERM/`, `Tests-SCM/`, `Other/` and a loose file
   `Tests-readme.md` returns the two directories sorted, not the file. `expandApps(root, "src/Layers/W1/Tests/*")` on a
   fixture with a loose `InstallCodeunit.Codeunit.al` and `AppTests.code-workspace` returns directories only.
2. App naming: a folder `ERM/` whose `app.json` says `"name": "Tests-ERM"` yields app `Tests-ERM`; a folder without
   `app.json` yields its folder name.
3. `testRole`: Subtype Test gives `test` (also `test`, lower case, as in the clone: 1 of 1,625); TestRunner gives
   `runner`; Codeunit "Library - Sales" in app "Application Test Library" gives `library`; a table in a test app gives
   `support`; a codeunit `Normal` named "Foo" in app "Tests-ERM" gives `support`.
4. `handlersOf`: `[HandlerFunctions('A,B')]` gives `["A","B"]`; two `[HandlerFunctions]` attributes on one procedure give the
   union; no attribute gives `[]`.
5. Snapshot isolation (golden): extract a fixture with W1, apps and tests; the `w1` and `apps` snapshot files, the version
   diff and the country list are byte-identical to the run without the `tests` config key.
6. Collision: a test object with the same `type/id` as a W1 object gets page key `<type>/<id>-test` and appears in the run
   report; no collision leaves the key unchanged.
7. Page render of a fixture test codeunit: lists `[Test]` procedures with line and handlers, lists handler functions as
   `handler`, renders the line link with the manifest commit, has `test_role: test`, and has no Neighbourhood, localizations
   or Obsolete sections. A Library codeunit renders the full signature of a public procedure.
8. BC28 link: a page built from a `sandbox-history` snapshot links to `StefanMaron/MSDyn365BC.Sandbox.Code.History` and says
   it is a community mirror; a BCApps snapshot links to `microsoft/BCApps`.
9. Schema: `frontmatter.object.json` accepts `test_role` and rejects a fifth value; `npm run validate:content` passes on a
   test page.
10. HTML gating: the static paths of `site/src/pages/objects/[...id]/index.astro` omit an object with `test_role` `test`, `runner` or
    `support` and keep one with `library` or none; the markdown twin paths keep all of them.
11. Symbol index: a `[Test]` procedure of a `test` codeunit is absent from `symbols-procs`; a global procedure of a `library`
    codeunit is present.
12. Counts: the home page type counts and the heatmap input exclude `TESTS` objects (a fixture with one test object changes
    neither).

## 6. Tasks

**Phase 1: snapshots (no page changes, nothing visible yet).**
1. Gate: read the size table of the latest Pages run (`gh run view <id> --repo waldo1001/waldo.BCObservatory --log`, job
   `build`, step "Size budget") and write the tar MB and the headroom to 900 MB into section 12 "Built, deviations". On
   2026-12-17 it was 756.9 MB and 143.1 MB. If headroom is under 100 MB at build time, stop and ask the owner before phase 2
   (the proposal costs about 35 MB, the rejected all-HTML variant about 100 to 130 MB).
2. Write the tests of section 5 (1 to 6), run them red.
3. `expandApps` (prefix `*`, directories only), `app.json` naming, `TESTS`, the config keys, the sparse paths, the snapshot
   write. Add `tests` to `config/versions.json` for `bcapps` and `sandbox-history` (the BC23 to BC27 diff-only majors have
   no snapshot, so they are skipped as for `apps`).
4. Run the code job for BC30 on the Mini's checkout; measure with the extractor: objects, procedures, `data/code/30/tests/`
   bytes. Measured on 2026-12-17 with the real extractor on a clone of `eafc2a1`: 2,295 objects, 101,396 procedures, 30.4 MB,
   0 parse errors (scratch script, not in the repo); a ceiling of 40 MB per major. Above it, keep only procedures that carry
   an attribute or are global, and write that down as a deviation. Then BC29 and BC28 (not measured yet).
5. Measure collisions for BC28 and BC29 (BC30: none). If any, the `-test` rule of section 4 applies; record the count.
6. Commit the three snapshots as one `content:`-style data commit (they are generated; never hand-edited).

**Phase 2: pages and indexes (one large content commit: about 2,300 markdown object pages, 240 of them with an HTML page).**
7. Tests 5 to 10 red; then `test-role.ts`, the object renderer (tests table, handler role, line links, mirror notice),
   `frontmatter.object.json`, the three index files, the country-list exclusions, the "Test code" chip, the home counts and
   heatmap exclusions.
8. `npm run nightly -- --stages derive` locally; `git status` must show new files under `content/objects/` and `data/index/`
   and `data/code/*/tests/` only, plus changed index manifests and shards; no changed W1, apps or country page (section 7).
9. `npm run build` in `site/`, then `npx tsx scripts/site-size.ts site/dist`; the growth against task 1 must be at most 45
   MB tar (expected about 35) and the total at most 800 MB. Above that, switch the test pages to compact procedure rows (one
   line per procedure, expected about 19 MB) and write it down; if still above, the HTML pages of the Library codeunits go
   too. Never raise the ceiling inside the build: it is an owner decision.

**Phase 3: documents and the plugin note.**
10. `CONTENT-NOTICE.md`, `docs/RUNBOOK.md` (the code job's new snapshot and its size), `AGENTS.md` (sections list and the
    `tests` snapshot), the object-page "Ask your agent" paragraph for tests: say the Observatory has structure and links, and
    that bodies are on GitHub.

## 7. Verification

- `npm run typecheck && npm test && npm run validate:content && npm run check:leak`.
- Isolation: before phase 2, `git stash`-free check on a clean worktree: `npm run nightly -- --stages derive` on `main`, copy
  `data/` and `content/` aside, run it again on the branch, `diff -rq`: the only differences are new test pages, new rows in
  `data/index/*`, `data/code/*/tests/`, the three index manifests and `files.json` (new entries). Zero changed bytes in
  `content/objects/<type>/<id>.md` for any product object, in `data/code/diffs/`, and in `content/localizations/`.
- Real data: `python3 -I measure.py` numbers of section 1 against the extractor's output for BC30 (objects 2,279 +/- 2%,
  `[Test]` procedures 45,195 +/- 2%, Subtype Test codeunits 1,625). A larger gap means the extractor or the regex is wrong;
  find out which before shipping.
- Site build, then `scripts/site-size.ts`: tar MB recorded in "Built, deviations", growth at most 45 MB, total under 800 MB
  (the warning line) or a recorded owner decision. The markdown twin of a test codeunit exists under `site/dist/objects/`
  and its HTML does not (`site/dist/objects/codeunit/132940/index.html` absent, `.../130509/index.html` present).
- MCP, against the built data: `bc_search "Library - Sales"` returns Codeunit 130509; `bc_get_object` of `codeunit 130509`
  shows `CreateSalesHeader` with its line link; `bc_search` with `app: "Tests-ERM"` returns test objects; `bc_search
  "NoSeriesCopilotAccuTests"` returns the AI Test Toolkit example. `bc_get_object` of Codeunit 80 "Sales-Post" is
  byte-identical before and after.
- Nightly: one full nightly after the merge; the run report shows the collision list (expected empty) and no new errors.

## 8. Later, not in this spec

- **Tested by / Library usage**: object pages of product code gain "Tested by" and test pages gain "Uses Library
  codeunits", from the call graph (D67) run over `TESTS`. It answers "which Library codeunits do the tests use for
  fixtures" from the issue, which this spec only answers by name search. Needs a spike: whether graphify-al takes the extra
  1,977 codeunits within the Mini's memory budget (the nightly has run out of heap before, `docs/HANDOFF.md:625-641`).
- **`asserterror` and other body facts** as per-procedure booleans derived at extraction (facts, not text, as D67's edges
  are): `uses_asserterror`, `calls_commit`. Needs the extractor to read bodies for tests only (`EXTRACTOR_VERSION` 6).
- **Curated excerpts** of exemplar tests (rejected above; the first thing to reconsider if readers ask for code).
- **First-party-app tests** (`src/Apps/W1/*/Test`, about 31 MB upstream) and **country tests** (IT 18.4 MB, RU 16.0, ES 16.3,
  NA 10.6, CZ 11.4, BE 7.7 and more): the same mechanism, one more config line each.
- **Test diffs between versions** as a version-diff artifact, a "test changes" panel and a place in the weekly digest.
- **BC23 to BC27 test snapshots**: they are diff-only today, so no snapshot to hang tests on.

## 9. Risks and open questions

Each question has the default the coder takes when nobody answers.
1. **Numbers reserved without a lock**: D134 and M66 were taken from the local view of the tree at `77ae7ed2f` after a
   `git fetch` and a scan of `origin/main` plus every worktree (highest D133, M65). Re-run the `bcobs-spec` section 5 command
   at approval. Default: renumber the later spec on conflict.
2. **BC28 and BC29 collisions are not measured**: only BC30 (BCApps `main`) is. Default: the `-test` page-key rule of
   section 4 handles them; the run report lists them.
3. **Site size**: 756.9 MB of 900 MB on 2026-12-17, 43.1 MB below the 800 MB warning line. The proposal (markdown twin for
   all, HTML for 240 Library codeunits) costs about 35 MB and ends near 792 MB, so the warning line is 8 MB away and the
   runway to 900 MB shrinks from about 5 to about 4 months at 28 MB a month. The page figures are a fit on existing pages
   (`2,922 + 189 bytes x procedures`, 2,310 pages), not a render: test codeunits have a median of 32 and a mean of 59
   procedures. Default: task 1 reads the headroom, task 9 enforces 45 MB and 800 MB, with the compact-row fallback. A
   standing consequence the owner should know: site search (Pagefind) does not find the 2,055 test objects without an HTML
   page; `bc_search` does.
4. **Repository size**: about +125 MB in the working tree (91 MB of snapshots, 30 MB of pages, 3 MB of indexes) and about +15
   MB in compressed history (estimate), in a repository whose clone was already 1.1 GB (`docs/HANDOFF.md:72`). BC28 and BC29
   snapshots are projected, not measured. Default: ship, and apply the 40 MB per major ceiling of task 4. Keeping BC28 out
   saves 30 MB here and nothing on the site; it is one config line.
5. **The nightly's memory**: the code job adds 2,297 files per major to a checkout that already peaks at 763 MB heap for
   BCApps with country apps (`docs/HANDOFF.md:641`). Default: measure in task 4; if the heap grows more than 10%, run the
   test extraction as its own job item.
6. **"Data-driven tests" in the issue** points at the AI Test Toolkit (section 1), which is also a separate app folder in
   BC28 (`AI Test Toolkit`) and is out of this scope. Default: not included; the NoSeriesCopilot example comes with the
   Business Foundation tests. Ask the reporter, in a reply on the issue, whether the AI Test Toolkit is what they meant.
7. **Whether atlas has tests in another corpus** (country or version) was not probed beyond the default w1-28. Default:
   the "Ask your agent" paragraph says nothing about atlas for test bodies.
8. **Library apps that are already first-party apps**: `LibraryNoTransactions` (and `Any`, `Library Assert`,
   `Library Variable Storage` where they sit under `src/Apps/W1/`) are in the BC30 `apps` snapshot or outside it; this spec
   does not move them. Default: they stay where they are; BC28 has no `apps` snapshot, so its `Library-NoTransactions`,
   `Library Assert` and `Library Variable Storage` stay out.
9. **BC28 links point at a community mirror** (StefanMaron's sandbox history; `CONTENT-NOTICE.md` calls it "no license"),
   not at Microsoft. Default: link it with the mirror notice; the pages carry no text from it.

## 10. Files

New: `pipeline/render/test-role.ts`; `tests/unit/test-apps.test.ts`; `tests/fixtures/test-apps/**`; the generated
`data/code/{28,29,30}/tests/**` and test pages under `content/objects/**`.

Changed: `config/versions.json` (`code.bcapps.tests`, `code.sandbox-history.tests`); `pipeline/code/diff.ts` (`TESTS`, list
exclusions); `pipeline/code/job.ts` (`expandApps`, app naming, sparse paths, snapshot write); `pipeline/code/files-index.ts`;
`pipeline/render/object.ts`; `pipeline/render/objects-index.ts`; `pipeline/render/symbols-index.ts`;
`schemas/frontmatter.object.json`; the site object header and index chip (`site/src/...`, found by grepping the page
component that prints `app`); home counts and heatmap input; `CONTENT-NOTICE.md`, `docs/RUNBOOK.md`, `AGENTS.md`.

## 11. Definition of Done

- [x] Section 5 tests 1 to 12 pass; `npm run typecheck && npm test && npm run validate:content` pass (validate:content passes since PR #71; before it, main failed it with 10 topic-link errors; `check:leak` is OK on the Mini, see section 12).
- [x] `data/code/{28,29,30}/tests/` exist, the BC30 object and `[Test]` counts match section 1 within 2%, and the collision
      count for BC28, BC29 and BC30 is written down.
- [x] The isolation check of section 7 shows no changed product object page, diff or localization page.
- [x] Codeunit 130509 "Library - Sales" and Codeunit 132940 "External Doc. No. Tests-Sales" are found by `bc_search` and
      read by `bc_cat` and `bc_get_object` from the built data, with working line links.
- [x] The site builds, `scripts/site-size.ts` reports growth of at most 45 MB and a total under 800 MB (or the owner decided
      otherwise, written down), and both are recorded next to the 756.9 MB baseline.
- [x] A test codeunit has its markdown twin and no HTML page; a Library codeunit has both.
- [x] No procedure body and no source line is stored anywhere (a grep of `content/objects` test pages for `begin` and `end;`
      finds none; `npm run check:leak` is OK on the Mini, section 12).
- [x] D134 appended to docs/DECISIONS.md; PLAN M66 marked shipped; HANDOFF entry moved from "Open specs" to "Where
      things stand"; section 12 "Built, deviations" inserted (this section kept as 13, marked applied) and status
      implemented in the frontmatter and the body. A League build leaves the spec alone and writes section 12 and the
      status lines into docs/built/microsoft-test-apps.md; the PR's review moves them in (sdd-build section 4, sdd-review section 6).

## 12. Built, deviations

Built 2026-12-17 by hand (a manual `sdd-build` session, not the League) on `build/microsoft-test-apps`, from `origin/main` at
`d1e7a6d`. Phase 1 (snapshots), phase 2 (pages, indexes, site), phase 3 (documents, ship-time edits, MCP version), with the
owner's decisions after each report.

**Measured (all numbers measured unless marked estimate).**
- Gate (task 1): Pages run 50048467910, 756.9 MB tar, headroom 143.1 MB (at least 100 MB, so phase 2 went ahead after the report).
  A local build of the same code without tests gives 756.9 MB too (identical to the run).
- Site: 790.0 MB tar with the tests, **+33.1 MB** (spec estimate +35 MB), headroom to 900 MB 110.0 MB, 10 MB under the 800 MB
  warning. By section: objects +29.6 MB (51,984 to 54,508 files), index +1.5 MB, everything else unchanged. 31,323 to 31,561
  pages built (+238 HTML pages). The compact-row fallback (task 9) was not needed; the ceilings were not touched.
- Snapshots (`data/code/<major>/tests/`): BC28 2,069 objects 30.56 MB, BC29 2,231 objects 31.4 MB, BC30 2,287 objects 31.65 MB
  (ceiling 40 MB), 0 parse errors, extraction about 7.5 s a major, heap +247 to +269 MB on a developer Mac (not measured on
  the Mini: operator step).
- Against section 1, BC30: objects 2,287 (spec 2,279, +0.4%), `[Test]` procedures 44,820 (45,195, -0.8%), `Subtype = Test`
  codeunits 1,620 (1,625, -0.3%); 238 Library codeunits (spec 240). All within 2%.
- Collisions: 0 real `type/id` collisions with a product page in BC28, BC29 and BC30 (`test_collisions` absent in the run
  report). The only shared key is the nameless `dotnet/` pseudo-object (7 in BC30 and BC29, 4 in BC28).
- Pages: 2,286 (test 1,623, runner 9, library 238, support 416), 27.9 MB of markdown (estimate was 30 MB). `data/code/29` and
  `30/files.json` gain 2,226 and 2,282 test entries; the `changes-relink` phase re-joined 0 records and re-rendered 0 change
  pages.
- Isolation: the nightly's code phases rendered with and without the tests snapshots differ only in the test pages, the indexes
  they change and timestamps; every product page is byte-identical (the scratch run also rewrites about 100 unrelated files from
  drift that main has too: those were discarded). `bc_get_object` of Codeunit 80 "Sales-Post" is byte-identical before and after.
- Site: `site/dist/objects/codeunit/132940.md` exists and `132940/index.html` does not; `130509.md` and `130509/index.html` both
  exist; all 2,286 test pages have a twin and exactly the 238 Library pages have HTML. `bc_search "Library - Sales"` returns
  Codeunit 130509, `bc_get_object` of it shows `CreateSalesHeader` with its line link, `bc_search` with `app: "Tests-ERM"`
  returns test objects, `bc_search "NoSeriesCopilotAccuTests"` returns Codeunit 133689. No test page has a `begin` or `end;` line.

**Deviations from the spec.**
1. `npm run nightly -- --stages derive` does not render object pages (it reruns change pages, digests, sources, search, objects
   and symbols indexes and the graph only), so the content commit was generated by a scratch script that runs the nightly's code
   phases in order (`refreshCodeDerived`, `refreshDocsObjects`, `renderCodePages`, `refreshRelated`, `renderAppPages`, the
   derive phases, and the `changes-relink` phase).
2. The 7 nameless `dotnet` pseudo-objects (4 in BC28) get no test page (owner decision, phase 1 report).
3. "Other procedures" is a list with one item per procedure, not the comma line of section 2: the largest test codeunits have
   1,000+ procedures (70 KB), one unsliceable row for the MCP's section budget (D93). Found by the real-pages test in
   `tests/unit/mcp-sections.test.ts`.
4. The MCP knows two more section keys, `tests` and `other_procedures`, and ignores a count in a heading (`Tests (3)`); the
   headings pin in `tests/unit/mcp-sections.test.ts` now counts 36 literals and 27 headings.
5. `pipeline/code/docs-objects.ts` also lists the folders under `data/code/<major>/`; the spec did not name it as a reader. It
   skips `tests` like the others (`tests/unit/test-apps-isolation.test.ts`).
6. The change page does not print "(TESTS layer)" for a test file it joins.
7. `content/objects/llms.txt` gets one line saying how many pages are test code; the per-type lists stay product-only.
8. The symbol rows of Library codeunits are read from the pages' major (the first of narrative_order with a W1 snapshot); a
   Library codeunit that exists only in another major has a page but no symbol rows.
9. The test pages are in the search index (`data/index/pages-objects-*`, +2,286 rows), so `bc_search` and the finder find them;
   the site's Pagefind does not (no HTML page). `objects.json`, fields and events stay product-only.
10. One name clash across the two sets: `codeunit 134099 "Purchase Documents"` (Tests-ERM-Purchase) has the name of product
    `codeunit 8066`, so `bc_get_object("codeunit", "Purchase Documents")` lists two matches. Their ids do not clash.
11. The phase 1 isolation test (`test-apps-isolation.test.ts`) now expects test pages and `cc: "tests"` file entries instead of
    byte-identical page trees; the product part is still compared byte for byte. The library rule of `test-role.ts` matches
    `/test[\s-]*librar(y|ies)/i` (the biggest library app is `Tests-TestLibraries`), which gives 238 Library codeunits.
12. **The spec's premise "no MCP release" was wrong.** `packages/mcp/src/sections.ts` changed (deviation 4), so MCP 0.15.3 is
    released: a patch, as 0.15.1 (D130, cache cleanup) and 0.15.2 (D133, a retry hint and instructions) were; minors went to a
    new tool or data layer (0.13.0, 0.14.0, 0.15.0), and no tool or parameter changed here. Places the version lives
    (`git grep -n '0\.15\.2' -- ':!package-lock.json' ':!docs/'`): `packages/mcp/package.json:3`,
    `packages/mcp/mcpb/manifest.json:5`, `packages/mcp/src/server.ts:46`, the workspace entry of `package-lock.json`, and the
    sentence in `plugin/README.md:3`. `plugin/.claude-plugin/plugin.json` (0.12.0) does not pin the server and is unchanged;
    `bc-observatory@latest` is what the configs install. Verified, not assumed: an MCP at 0.15.2 (`sections.ts` of `origin/main`)
    parses all 1,975 codeunit pages of the test apps and slices the 202 that are over the budget through every one of its section keys, with
    no answer over the budget; the only difference is that the keys carry the count (`tests_3`, `other_procedures_7`), so
    `section: "tests"` finds nothing on a server older than 0.15.3. Operator step after the merge:
    `gh workflow run publish-mcp.yml --ref main` (D40); npm has 0.15.2 on 2026-12-17.

**Verified after the merge (2026-12-18).** The nightly of 2026-12-18 (run 50190078792) extracted BC29 with the test apps (BCApps
`194aaea`, 2,232 files, 0 parse errors) and reports 2,286 test objects and no collision. Its peak heap was 1,078 MB on the Mini,
against 1,065 MB for the last nightly that extracted the same item before the tests (+1.2%): spec risk 5 is closed, the test
extraction stays in the BCApps job item. The Pages tar is 790.5 MB (run 50238606131, headroom 109.5 MB). `npm run check:leak` on the
Mini is OK: 1,320 community raw texts, 1,487,672 shingles, 37,842 files scanned (it needs `BCOBS_VAULT_DIR=$HOME/observatory/vault`).
PR #71 fixed the 10 `validate:content` topic-link errors that `main` had from the nightly of 2026-12-17.

**Not verified.** Whether bc-code-atlas holds test apps in another corpus (risk 7: the pages say nothing about atlas); the answer of the
reporter on issue #69 whether "data-driven tests" means the AI Test Toolkit (asked in the owner's comment of 2026-12-17, repeated
in the follow-up of 2026-12-18; no answer yet).

## 13. Proposed edits to other files (applied, with the corrections of section 12)

**`docs/DECISIONS.md`**, appended at ship time:

> - **D134 Microsoft's W1 core tests are indexed as structure with pointers, never as source (2026-12-17, M66).** Issue
>   #69 reported that the Observatory has no Microsoft test apps; verified: `config/versions.json` extracts no test folder
>   and the data holds no `Subtype = Test` codeunit in BC23 to BC30. A third snapshot kind `tests` (`data/code/<major>/tests/`)
>   holds the test and Test Library apps of Base Application, System Application and Business Foundation for BC28 to BC30
>   (BCApps for BC29 and BC30, the sandbox history for BC28), so W1, first-party-app and country snapshots, diffs and counts do
>   not change. Test objects get object pages: test codeunits with `[Test]` procedures and handler attributes, Library
>   codeunits with signatures, line links at the snapshot commit, and a `test_role` frontmatter field. Procedure bodies are
>   not stored (D10) and `CONTENT-NOTICE.md` is unchanged. Every test object has a markdown twin (what the MCP reads); only
>   the Library codeunits also get an HTML page, and only their procedures enter the symbol index. Storage, measured
>   2026-12-17: about +125 MB in the repository working tree, about +35 MB on the Pages tar (756.9 MB before, 900 MB limit).
>   Rejected: storing test source (at least 273.6 MB of test `.al` upstream against 143.1 MB of headroom, and D10); an HTML
>   page for every test object (+96 to +125 MB); curated excerpts (an exception to D10 and a file to maintain); test objects
>   in `w1` (every W1 count and diff would change); atlas only (no test app found in its default corpus, 2026-12-17).

**`docs/PLAN.md`** section 5, before the `v0.2+` row:

> | **M66 Microsoft's test apps** | W1 core test and Test Library apps for BC28 to BC30 as a `tests` snapshot, object pages with `[Test]` procedures, handlers and Library signatures, line links, `test_role` (`docs/specs/microsoft-test-apps.md`, D134, proposed) | days | none: no model |

**`docs/HANDOFF.md`**, "Open specs, not yet implemented", one entry:

> - **Microsoft's test apps, D134** (`docs/specs/microsoft-test-apps.md`, M66, issue #69). Status: proposed 2026-12-17, nothing
>   implemented. Start with task 1 (read the site size headroom from the latest Pages run) and the red tests of section 5.
>   Until it lands the Observatory has no Microsoft test code: readers get the 20 BCQuality testing rules and pull request
>   summaries, and upstream tests on GitHub (`microsoft/BCApps`, `src/Layers/W1/Tests`).

**`CONTENT-NOTICE.md`** row "Official: source code": add "test and Test Library apps of the W1 core are covered the same way
(names, signatures, attributes, links to lines), never source text".

**`AGENTS.md`**: in the section list, one line: "`objects/<type>/<id>` also holds the W1 core's test objects
(`test_role` set; `data/code/<major>/tests/`, D134)".

**Reply on issue #69** (not posted by this skill): thanks, confirmed; structure and line links, not source, and why (D10, the
size); ask whether "data-driven tests" means the AI Test Toolkit.
