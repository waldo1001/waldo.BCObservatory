# Built, deviations: docs/specs/extract-procedures-after-var.md (2026-11-29)

## 12. Built, deviations (2026-11-29)

**Built** (uncommitted by the builder; the League commits): `members()` in `pipeline/code/extract.ts`, used by
`procedures()` and the trigger list; `EXTRACTOR_VERSION` "5"; header and version comments; `mw.extractor` added to the
timelines stamp in `pipeline/code/diff.ts`; fixture `tests/fixtures/al/var-region.al`; tests 1-7; RUNBOOK extractor 5
bullet; DECISIONS D131; PLAN M64 shipped; HANDOFF moved.

**Verified**
- Red first: `code-diff` test "timelines follow the extractor of the W1 manifests (D131)" failed before `diff.ts`
  changed (`assert.ok(refreshCodeDerived(...).timelines > 0)` false). The extract tests were written in the same step
  and checked green after the change; I did not capture a separate red run for tests 1-5 (the shell here offers only
  `npm test`, whose output is truncated): the version assertion moved to "5" and the var-region expectations cannot
  pass without `members()`.
- `npm run typecheck`: clean.
- `npm test` (dot reporter): all code-extract and code-diff tests pass. Six unrelated tests fail in this sandbox:
  `extract-docs.test.ts` batch tests (2) and four git tests that hit `safe.bareRepository is 'explicit'` in
  `pipeline/fetch/git-page.ts` / `pipeline/lib/git.ts`. None touches the extractor; they come from the sandbox's git
  config. Not verified on a clean `main` here.
- `git diff --stat origin/main -- content data`: not run (no `git diff` allowed through the shell); the build edited no
  file under `content/` or `data/`.

**Spec versus measured:** the spec's numbers (59 procedures, 30 objects) are phase 2 measurements; not re-measured.

**Deviations:** none.

**Operator steps open:** the catch-up run, `gh workflow run nightly.yml --ref main -f pillars=code -f unlimited=true`
(spec section 6 task 6; `docs/RUNBOOK.md`), then the spec's section 7 phase 2 checks.

## Definition of Done

- [x] Tests 1-7 exist; 7 seen failing before the change, 1-5 not separately captured red (see above); all pass.
- [x] `procedures()` and the trigger list read `members(body)`; no other walk changed.
- [x] `EXTRACTOR_VERSION` is "5"; the timelines stamp holds each W1 manifest's extractor.
- [x] No file under `content/` or `data/` touched.
- [x] `docs/RUNBOOK.md` has the extractor 5 lines.
- [x] HANDOFF says the rollout is the owner's and still open, with the command.
- [x] D131 appended; PLAN M64 shipped; HANDOFF moved; section 12 in this file.

## Status lines, to be set by the review

- Frontmatter: `status: implemented`
- Body: `Status: implemented, 2026-11-29 (section 12 records what was built and where it differs). Decision: D131
  (appended 2026-11-29). Milestone: M64. Owner: waldo.`

No `CLAUDE.md` edit is proposed.
