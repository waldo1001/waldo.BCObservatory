---
issue: 64
status: implemented
---

# Procedures in a #if region after the global variables are extracted

Status: implemented, 2026-11-30 (section 12 records what was built and where it differs). Decision: D131 (appended
2026-11-30). Milestone: M64. Owner: waldo. Scope: `pipeline/code/extract.ts` (one helper, two call sites, `EXTRACTOR_VERSION` 5), one
input of the timelines stamp in `pipeline/code/diff.ts`, a fixture and tests, three lines in `docs/RUNBOOK.md`. Every
claim below was verified against the tree at `7f146053d22` on 2026-11-29. Not in scope: a tree-sitter-al major bump,
the `al-object@1` schema (unchanged), the call graph, any page template, the MCP and the plugin (no release).

Reported by Radek Zebrowski in issue #64, with the cause and a working fix; this spec confirms both and widens the
count.

## 1. Goal

**The problem.** In AL, a `#if ... #endif` region often follows an object's global `var` block and holds obsoleted
procedures. tree-sitter-al 4.4.1 (the pinned grammar, `package.json:40`) parses such a region as part of the variable
block: a `preproc_conditional_var` node inside the `var_section`'s `var_body`, with the `attribute_item`, `comment` and
`procedure` nodes inside it. The extractor never looks there:

- `procedures()` walks `flat(body)`, the object body's direct children with preprocessor regions flattened
  (`pipeline/code/extract.ts:241-251`). A `var_section` is one of those children; nothing descends into it.
- `triggers` is `named(body).filter(trigger_declaration)` (`extract.ts:389`), the same walk.
- The object is not marked: `parse_error` stays false, because the grammar accepts the construct.

So those procedures are in no snapshot, whichever branch applies. Everything read from the snapshots misses them: the
object page, the symbol search, the version and country diffs, the timelines and the deprecation radar, which is the
one that hurts, since these regions are where Microsoft parks what it is about to remove.

**Evidence, committed data.** Codeunit 7106 "O365 Bidirectional Sync" has 23 procedures in `data/code/28/w1`,
`data/code/29/w1` and `data/code/30/w1`, none named `GetLastSyncStartDateTime`
(`grep -h '"id":7106,' data/code/29/w1/objects-codeunit-*.jsonl`). `grep -c GetLastSyncStartDateTime
data/code/deprecations/29.json content/objects/codeunit/7106.md` gives 0 and 0. All three W1 manifests say
`extractor: "4"`, `grammar: "4.4.1"`, `parse_errors: 0`.

**Evidence, measured.** A read-only probe with the repository's own parser over a BCApps checkout of `releases/29.x`
at `4c1c1638` (2026-10-28), all of `src/Layers`, `src/Apps`, `src/System Application` and `src/Business Foundation`:
28,252 `.al` files, 16,200 object-level var sections.

| What | Count |
|---|---|
| Procedures inside a `var_body` | 59, in 30 files, 30 objects |
| Of those, in the branch the shipped build takes | 59 (all in `#if not CLEANnn`: CLEAN27 45, CLEAN28 6, CLEAN29 6, CLEAN26 2) |
| With an `[Obsolete]` attribute | 41 |
| Event publishers or subscribers | 9 |
| With a name the object's record lacks today | 51 (the other 8 are overloads of an extracted name) |
| By place | W1 BaseApp 13 (10 files), System Application 8, `src/Apps` W1 4, CZ 4, NA 1; layers GB 18, NA 6, NO 2, BE 1, IT 1, RU 1 |
| By object type | codeunit 23, page 16, table 13, reportextension 3, tableextension 2, report 2 |
| Triggers inside a `var_body` | 0 |

The issue counts 8 procedures in 6 files of W1 BaseApp on another checkout; this one has 13 in 10 files (it adds
codeunit 7102, 99000854, 2114 and reports 108 and 113). The W1 objects: codeunit 7102, 7106, 1302, 2114, 99000854,
table 334, 7118, tableextension 99000759, report 108, 113.

A synthetic file (the fixture of section 5) shows the rest of the shape: several consecutive regions after the
variables all land in the `var_body`; a `#if ... #else ... #endif` there keeps its `preproc_if` and `preproc_else`
markers; a region nested inside one is a plain `preproc_conditional`; a trigger in such a region is swallowed too; the
first member outside a region ends the var block, and from there on everything is a direct child of the body again.
`var_section` exposes its `var_body` as field `body`.

**After this change:**

- A procedure or trigger in a `#if` region that follows the global variables is in the object's record, in source
  order, with its attributes, its `///` doc (MIT sources), its `[Obsolete]` state and the region's CLEAN guards, exactly
  as one in a region elsewhere in the object.
- Branch selection is unchanged: the branch the shipped build compiles is taken, the other is not.
- Once every major is re-extracted (section 7), the deprecation radar lists them, the object pages and the symbol
  search show them, and the version diffs and timelines see them appear and disappear.

## 2. Reader- and agent-facing behaviour, after

No wording, template or tool changes. What changes is what the existing surfaces hold:

- Object pages of the affected objects (about 30 per BC29, measured; 28 and 30 not measured) list the procedures they
  lacked. Codeunit 7106 lists `GetLastSyncStartDateTime`.
- `data/code/deprecations/<major>.json` gains a row per such procedure that is obsolete or CLEAN-guarded: in BC29 all
  59, as every one sits in a `#if not CLEANnn` region.
- `bc_search` and `bc_get_object` return them (`data/index/symbols-*.json` is derived from the snapshots).
- Version diffs between two re-extracted majors show a procedure that entered or left such a region as added or
  removed. Until now such a change was invisible.
- The 9 events become visible as events, among them `OnBeforeCalculateSalesTaxStatistics` on pages 143 and 144 (NA)
  and `OnDefineDeferralAccountNo` on codeunit 5389.

## 3. Decisions

**D131 (draft).** The extractor reads object members out of a var block's preprocessor regions. tree-sitter-al 4.4.1
parses a `#if` region that follows an object's global variables as part of the `var_section` (`preproc_conditional_var`
in `var_body`), procedures, attributes and triggers included. `members(body)` is `flat(body)` with, after each
`var_section`, the flattened nodes of its `var_body`, each carrying the section's CLEAN guards plus its own;
`procedures()` and the trigger list read `members(body)`. Branch selection and guards are the ones `flatList` applies
everywhere else. `EXTRACTOR_VERSION` 5 re-extracts every major; affected objects get a new hash, which is correct: a
procedure is a declaration. The timelines stamp takes each W1 manifest's `extractor`, as the version diffs and the
radar already do, so a re-extraction at an unchanged commit and object count still rewrites them. Measured on
`releases/29.x` at `4c1c1638`: 59 procedures in 30 objects, 41 obsolete, 9 events. Rollout: one catch-up run of the
code pillar, so no night has majors at two extractors.

Rejected:

- **Bump tree-sitter-al to 5.x** (5.4.0 on npm, 2026-11-18). Not verified to parse this differently, and a major bump
  can rename nodes under the whole extractor; `config/tooling.json` pins major 4 deliberately. Section 8.
- **Search the whole object for `procedure` nodes.** Loses branch selection and CLEAN guards, and would pick up
  whatever a later grammar nests elsewhere. The var block is the one measured place.
- **No `EXTRACTOR_VERSION` bump.** A snapshot would heal only when its branch moves; the history branches of BC23-28
  rarely do, and the manifests could not tell a healed major from a stale one.
- **Keep the hash as it was**, as D65 did for page controls. Controls were a new member left out of the hash;
  procedures are in it by definition, and the diffs must see these.
- **A guard that holds diffs and timelines while two majors are at different extractors.** More code for a state the
  one catch-up run avoids; section 9 says what the mixed state looks like if it happens anyway.

## 4. Contract

`pipeline/code/extract.ts`:

```ts
export const EXTRACTOR_VERSION = "5"; // 5: members in a #if region after the global variables (D131). 4: ...

/**
 * flat(body) plus what tree-sitter-al parsed into a var block: a #if region that follows an object's global
 * variables becomes part of the var_section (preproc_conditional_var in var_body), procedures, attributes and
 * triggers included (D131). Each var_section is followed by the flattened nodes of its body, guards merged.
 */
function members(body: Node | null): Flat[] {
  const out: Flat[] = [];
  for (const f of flat(body)) {
    out.push(f);
    if (f.node.type !== "var_section") continue;
    for (const m of flat(field(f.node, "body"))) out.push({ node: m.node, clean: [...f.clean, ...m.clean] });
  }
  return out;
}
```

- `procedures()` (`extract.ts:244`) iterates `members(body)` instead of `flat(body)`. Nothing else in it changes: a
  `variable_declaration` is one more node that is neither attribute, comment nor procedure, so it resets the pending
  attributes and comments, as the `var_section` itself does today.
- The trigger list (`extract.ts:389`) becomes
  `members(body).filter((c) => c.node.type === "trigger_declaration").map((c) => text(field(c.node, "name")))`.
- `properties`, `fields`, `values`, `keys`, `controls` and `actions` keep `flat(body)` / `named(body)`: none of their
  node types was found in a var block.
- `members` is not exported. The file's header comment gets one sentence on the var block.
- `al-object@1` is unchanged: same members, more rows. Example, codeunit 50000 of the fixture:

```json
{ "name": "Old1", "scope": "global", "params": [], "returns": null,
  "attributes": [{ "name": "Obsolete", "args": ["'gone'", "'27.0'"] }], "event": null, "subscribes_to": null,
  "obsolete": { "state": "Pending", "tag": "27.0", "reason": "gone" }, "doc": null, "line": 7, "clean": ["CLEAN27"] }
```

`pipeline/code/diff.ts:352`, the timelines stamp:

```ts
const inputs = [DERIVED_VERSION, ...all.map((m) => { const mw = manifestOf(dataDir, m, "w1")!; return [m, mw.commit, mw.extractor, mw.objects]; })];
```

Today it is `[m, mw.commit, mw.objects]`: a re-extraction at the same commit that changes hashes but not the object
count (this one) would leave the timelines as they are. The version diff (`diff.ts:303`) and the radar (`diff.ts:318`)
already carry the extractor. `DERIVED_VERSION` is not bumped: the new stamp differs from the committed one, which
rewrites the timelines once.

New fixture `tests/fixtures/al/var-region.al` (parses without error on 4.4.1; verified):

```al
codeunit 50000 X
{
    var
        A: Integer;
#if not CLEAN27
    [Obsolete('gone', '27.0')]
    procedure Old1() begin end;

    /// <summary>Doc of Old2.</summary>
    [IntegrationEvent(false, false)]
    local procedure OnOld2() begin end;
#endif
#if CLEAN28
    procedure NotShipped() begin end;
#else
    procedure Shipped() begin end;
#endif
#if not CLEAN29
        B: Integer;
#if not CLEAN30
    procedure Nested() begin end;
#endif
#endif

    procedure After() begin end;
#if not CLEAN27
    trigger OnRun() begin end;
#endif
}
table 50001 T
{
    var
        A: Integer;
#if not CLEAN27
    trigger OnInsert() begin end;
#endif
    procedure After() begin end;
}
```

Today this extracts `procedures: ["After"], triggers: ["OnRun"]` for the codeunit and `["After"]`, `[]` for the table.
The expected values of section 5 were produced by a scratch copy of `extract.ts` with exactly the change above, run on
this fixture; they are observed, not predicted.

## 5. Test plan (write first)

In `tests/unit/code-extract.test.ts`, all on `var-region.al` unless said otherwise. Tests 1-5 fail before the change.

1. **Procedures in var regions, in source order.** `codeunit/50000`, `docs: true`:
   `procedures.map((p) => [p.name, p.clean ?? null])` equals
   `[["Old1", ["CLEAN27"]], ["OnOld2", ["CLEAN27"]], ["Shipped", null], ["Nested", ["CLEAN29", "CLEAN30"]], ["After", null]]`.
   `NotShipped` is absent.
2. **Attributes, scope, event, doc and line travel with them.** `Old1`: `obsolete` is
   `{ state: "Pending", tag: "27.0", reason: "gone" }`, `line` 7, `doc` null. `OnOld2`: `scope` `"local"`, `event`
   `"integration"`, `doc` `"Doc of Old2."`, `obsolete` null. With `docs: false`, `OnOld2.doc` is null.
3. **Triggers.** `codeunit/50000`: `triggers` equals `["OnRun"]` (unchanged). `table/50001`: `triggers` equals
   `["OnInsert"]` and `procedures.map((p) => p.name)` equals `["After"]`.
4. **The hash sees them.** The codeunit extracted from the fixture, and from the same text with the line
   `    procedure Old1() begin end;` and its attribute line removed, have different `hash` values.
5. **Version.** `EXTRACTOR_VERSION` is `"5"` (the existing assertion at `code-extract.test.ts:79` moves from `"4"`).
6. **Nothing else moves.** The existing tests stay green unedited apart from that assertion and the fixture list at
   `code-extract.test.ts:147`, which becomes
   `["objects.al", "preproc.al", "broken.al", "pages.al", "var-region.al"]` with `[0, 0, 1, 0, 0]`. Every record of
   `var-region.al` passes `al-object@1` (the validator the first test of the file uses).

In `tests/unit/code-diff.test.ts`, next to "refresh writes diffs, timelines and radar once, and again only when a
snapshot changes" (line 98):

7. **Timelines follow the extractor.** After a refresh that wrote nothing, change only `extractor` in one W1
   `manifest.json` of the test's data dir (commit and `objects` as they were) and refresh again: `timelines > 0` and
   `code/timelines/_inputs.json` holds the new extractor. Fails before the change.

## 6. Tasks

Phase 1, the build (one PR, no generated files):

1. Add `tests/fixtures/al/var-region.al` and tests 1-7; run `npm test` and see 1-5 and 7 fail.
2. `extract.ts`: add `members()`, use it in `procedures()` and for `triggers`, set `EXTRACTOR_VERSION` to `"5"`,
   extend the version comment and the header comment.
3. `diff.ts:352`: add `mw.extractor` to the timelines stamp.
4. `docs/RUNBOOK.md`, "Re-extraction after an extractor bump": add the extractor 5 lines of section 12.
5. Ship-time edits (section 12).

Phase 2, the rollout (owner, after merge; not the builder's, the League has no network):

6. One catch-up run of the code pillar: `gh workflow run nightly.yml --ref main -f pillars=code -f unlimited=true`
   (inputs at `.github/workflows/nightly.yml:16-34`). `unlimited` lifts `code_jobs: 1` (`config/budget.json:43`), so
   the eight code items (`bcapps/29`, `bcapps/30`, `sandbox-history/23` to `28`) re-extract in one run and the derived
   files are computed once, with every major at extractor 5. The code pillar makes no model call. (Wrong as a
   statement about the run: see section 12, "Rollout".)
7. The run's commit rewrites the snapshot lines of the affected objects in 28, 29 and 30 (W1, apps, countries), the
   skeleton hashes of the same objects in 23-27, the version diffs, the timelines, the radar files, the symbol index
   and the object pages of those objects. One content commit, small: tens of objects per major, not every page.

## 7. Verification

Phase 1:

```bash
npm run typecheck && npm test
git diff --stat origin/main -- content data        # empty: the build changes no generated file
```

Phase 2, after the catch-up run, on `main`:

```bash
for m in 23 24 25 26 27 28 29 30; do python3 -c "import json;m=json.load(open('data/code/$m/w1/manifest.json'));print(m['major'],m['extractor'],m['parse_errors'])"; done
# every line: extractor 5; parse_errors 0 for 28, 29, 30 (as today), not above the previous manifest for 23-27
grep -c '"name":"GetLastSyncStartDateTime"' data/code/29/w1/objects-codeunit-*.jsonl   # at least one file says 1
grep -c GetLastSyncStartDateTime data/code/deprecations/29.json content/objects/codeunit/7106.md   # both above 0
python3 -c "import json;print(json.load(open('data/code/timelines/_inputs.json')))"    # every major's row holds '5'
npm run validate:content
```

The call graph does not rerun: its inputs are the snapshot commit and the graphify pin, not the extractor
(`pipeline/code/callgraph.ts:341`).

## 8. Later, not in this spec

- A tree-sitter-al 5.x bump, with a check whether it still nests these regions in the var block. If it does not,
  `members()` adds nothing and can stay.
- A nightly invariant over the checkout ("no `procedure` node of a taken branch outside the extracted ones") that
  would have caught this in 2026-10. It needs the tree a second time per file; measure before adding.
- Report and xmlport datasets and request pages, still not extracted (`extract.ts:12-14`).

## 9. Risks and open questions

- **The catch-up run does not happen, or stops half way.** Then the nightlies re-extract one major a night, about
  eight nights (`docs/RUNBOOK.md`, "Re-extraction after an extractor bump"), 29 and 30 first. Meanwhile a version diff
  between a major at extractor 5 and its neighbour at 4 lists the newly visible W1 procedures as added or removed: at
  most 21 rows per diff in BC29 terms (13 BaseApp, 8 System Application). It corrects itself when the neighbour is
  re-extracted, since the extractor is in the diff's inputs. Default: accept it; no guard is built.
- **How long the catch-up run takes** is not measured here. Default: read it from the run; it is bounded by the
  nightly's time window, and a run that stops early leaves the state of the previous bullet.
- **The full snapshots of BC23-27 live in the Mini's cache** (D62). The catch-up run rewrites them there; a diff whose
  cached snapshot is missing stays as committed, with a warning (`diff.ts:301-306`). Default: nothing to do.
- **A trigger in a var region** was not found in BC29 (0 of 16,200 var sections). Default: handle it anyway (test 3);
  it is the same walk.
- **Other constructs in a var block.** The probe found only variables, pragmas, comments, attributes and procedures
  there. Default: `members()` passes every node on and the two callers pick their types, so a field or a property that
  a later grammar puts there is still not read; that would be a new finding, not this spec.
- **Radek offers his patch and test** (issue #64, "applied as a local patch at c7462ca"). The spec does not depend on
  it. Default: build from this spec; the owner may ask for the patch to compare.
- **Numbers.** D131 and M64 were taken after a fetch on 2026-11-29, across `origin/main` and every worktree (highest
  seen: D130, M63).

## 10. Files

New: `tests/fixtures/al/var-region.al`.

Changed: `pipeline/code/extract.ts`, `pipeline/code/diff.ts`, `tests/unit/code-extract.test.ts`,
`tests/unit/code-diff.test.ts`, `docs/RUNBOOK.md`, and at ship time `docs/DECISIONS.md`, `docs/PLAN.md`,
`docs/HANDOFF.md` and this spec.

Generated, phase 2 only, by the pipeline: `data/code/**`, `data/index/symbols-*.json`, `content/objects/**` of the
affected objects.

## 11. Definition of Done

- [x] Tests 1-7 exist; 1-5 and 7 failed before the change and pass after; `npm run typecheck && npm test` green.
- [x] `procedures()` and the trigger list read `members(body)`; no other extractor function changed its walk.
- [x] `EXTRACTOR_VERSION` is `"5"`; the timelines stamp holds each W1 manifest's `extractor`.
- [x] The build's diff touches no file under `content/` or `data/`.
- [x] `docs/RUNBOOK.md` has the extractor 5 lines of section 12.
- [x] HANDOFF says the rollout (task 6) is the owner's and still open, with the command.
- [x] D131 appended to docs/DECISIONS.md; PLAN M64 marked shipped; HANDOFF entry moved from "Open specs" to "Where
      things stand"; section 12 "Built, deviations" inserted (this section kept as 13, marked applied) and status
      implemented in the frontmatter and the body. A League build leaves the spec alone and writes section 12 and the
      status lines into docs/built/extract-procedures-after-var.md; the PR's review moves them in (sdd-build section 4,
      sdd-review section 6).

## 12. Built, deviations (2026-11-30)

Built by waldo.Jarvis's League on branch `league/64-draft-spec-for-issue-64-a3` (PR #65), taken over by hand after the
League quarantined it, and reviewed on 2026-11-30 (review of PR #65). Every Definition of Done item above was ticked
by that review, on head `3746d6e19b0` plus the review commit.

**Built:** `members()` in `pipeline/code/extract.ts`, used by `procedures()` and the trigger list; `EXTRACTOR_VERSION`
`"5"`; the header and version comments; `mw.extractor` in the timelines stamp of `pipeline/code/diff.ts`; the fixture
`tests/fixtures/al/var-region.al`, byte for byte the one of section 4; tests 1-7; the RUNBOOK extractor 5 lines;
D131; PLAN M64; the HANDOFF entry.

**Verified by the review of PR #65:**

- `npm run typecheck` clean; `npm test` 846 tests, 845 pass, 0 fail, 1 skipped, on a clean install (Node 22.23.4).
  CI `pr-validate` green on `3746d6e19b0`.
- Red was real. The builder saw only test 7 fail before the change and did not capture a red run for tests 1-5. The
  review put `extract.ts` back to `origin/main` and ran `tests/unit/code-extract.test.ts`: 2 fail (the new test and
  the version assertion), 9 pass.
- The diff against the merge base touches no file under `content/` or `data/`.
- The League's commits left this spec and `CLAUDE.md` alone.
- Real data: extractor 4 and extractor 5 side by side over BCApps `releases/29.x` at `4c1c1638` (28,252 files, 28,095
  objects): 30 objects get a new hash, 55 procedures are added, 41 of them obsolete, 9 events, 0 triggers; no other
  member of any object differs; parse errors 25 before and after. Codeunit 7106 gains `GetLastSyncStartDateTime` and
  the overload of `GetContacts`.

**Deviations and corrections:**

- **The spec's count was 4 too high.** Section 1 says 59 procedures sit in a var block and all 59 are in the branch
  the shipped build takes. 59 nodes is right; 55 are in the taken branch. The other 4 are the `#else` twins of four
  obsoleted procedures in the GB layer's table 747 "VAT Report Archive", which the build does not compile and the
  extractor rightly leaves out. Cause: the spec's probe gave a whole region the condition of its `#if`. So GB adds 14,
  not 18, and the radar gains 55 rows in BC29, not 59. The obsolete and event counts (41, 9) hold. D131, PLAN and
  HANDOFF carry the corrected number.
- **Dates.** The build ran on 2026-11-30, not 2026-11-29 as the builder wrote; PLAN and HANDOFF say 2026-11-30.
- **The League quarantined the build** ("could not bring the branch up to date") while `main` failed
  `validate:content` for an unrelated reason (D132, PR #66). The branch was brought up to date by hand: one merge of
  `main`, one conflict in `docs/DECISIONS.md`, both entries kept.
- No deviation in the code.

**Rollout (2026-11-30), and where task 6 was wrong:**

- Task 6 says the catch-up run makes no model call. The code items make none, but `unlimited=true` also lifts the
  quotas and both spend caps of the linking and review phases that follow them in every full run. Run 46381089339
  re-extracted the eight majors (08:22Z to 08:42Z) and rebuilt the call graphs of 29, 28 and 30 (to 09:39Z; section
  7 said the call graph would not rerun, but all three source branches had moved). It then made 675 roadmap link
  calls, 327 Learn confirm calls, 29 topic link calls and reviewed 220 hubs. It was cancelled by hand at 10:31Z, in
  its last phase, when the unbounded review calls were noticed; nothing after its 09:22Z checkpoint was committed,
  so those link and review results are not on `main`.
- `stages=derive` (run 46400986321) rebuilt the indexes only; it does not write the diffs, the radar, the timelines
  or the object pages.
- A quota-bound `pillars=code` run (46401699531, 10:37Z to 11:16Z) wrote them. Pages deployed from `44ecb928133`.
- Phase 2 checks of section 7, on `main` at `44ecb928133`: all eight W1 manifests say extractor 5; parse errors 2, 2,
  1, 0, 0, 0, 0, 1 for 23 to 30 (BC30 went from 0 to 1 because BCApps `main` moved and brought pageextension 2510
  "Extension Subscribers", not because of the extractor); `GetLastSyncStartDateTime` is in the BC29 snapshot, the
  radar and the page of codeunit 7106; every row of `data/code/timelines/_inputs.json` holds `5`; the BC29 radar has
  838 procedure rows, 817 before.
- `docs/RUNBOOK.md` now says what `unlimited=true` covers and that a derive run does not finish a code rollout.

**Operator steps open:** none.

## 13. Proposed edits to other files (applied 2026-11-30, see section 12)

**`docs/DECISIONS.md`**, appended:

> **D131 (2026-11-29): the extractor reads object members out of a var block's preprocessor regions.** tree-sitter-al
> 4.4.1 parses a `#if` region that follows an object's global variables as part of the `var_section`
> (`preproc_conditional_var` in `var_body`), procedures, attributes and triggers included, without a parse error, so
> `procedures()` never saw them (issue #64, reported by Radek Zebrowski). `members(body)` is `flat(body)` with each
> `var_section` followed by the flattened nodes of its body, guards merged; `procedures()` and the trigger list read
> it. Measured on BCApps `releases/29.x` at `4c1c1638`: 59 procedures in 30 objects (W1 BaseApp 13, System Application
> 8, apps 9, country layers 29), 41 obsolete, 9 events, all in `#if not CLEANnn`. `EXTRACTOR_VERSION` 5; affected
> objects get a new hash. The timelines stamp now holds each W1 manifest's extractor. Rolled out with one catch-up run
> of the code pillar so no night has majors at two extractors. Rejected: a grammar major bump (unverified, renames
> nodes), a whole-object search for procedures (loses branch selection), no version bump (history branches would
> never heal), a mixed-extractor guard (the catch-up run avoids the state).

**`docs/PLAN.md`** section 5, the M64 row at ship time: `(docs/specs/extract-procedures-after-var.md, D131, shipped
<date>)`.

**`docs/HANDOFF.md`**: move the entry to "Where things stand" and add: "Rollout open until the owner ran
`gh workflow run nightly.yml --ref main -f pillars=code -f unlimited=true`; check with section 7 of the spec."

**`docs/RUNBOOK.md`**, "Re-extraction after an extractor bump", appended to the list:

> - Extractor 5 (D131, members in a `#if` region after the global variables) changes procedure lists and therefore
>   object hashes, unlike extractor 4. Run it as one catch-up of the code pillar
>   (`gh workflow run nightly.yml --ref main -f pillars=code -f unlimited=true`) so every major is at 5 before the
>   diffs and timelines are computed. At nightly pace a version diff between a major at 5 and one at 4 lists the newly
>   visible procedures as added or removed until both are at 5. Check: `data/code/<major>/w1/manifest.json`
>   `extractor` is `"5"` for all eight majors, and
>   `grep -c '"name":"GetLastSyncStartDateTime"' data/code/29/w1/objects-codeunit-*.jsonl` finds it.

`AGENTS.md` and `CONTENT-NOTICE.md`: no edit.
