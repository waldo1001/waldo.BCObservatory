# Plan: extract-procedures-after-var (issue #64, D131, M64)

Status: built 2026-11-30 by the League (PR #65), then taken over and reviewed by hand (spec section 12). Spec:
docs/specs/extract-procedures-after-var.md.

## Blast radius: risky

The code change is small (`pipeline/code/extract.ts`, `pipeline/code/diff.ts`, tests, RUNBOOK). But
`EXTRACTOR_VERSION` 4 -> 5 makes the next pipeline run rewrite `data/code/**`, `data/index/symbols-*.json` and
`content/objects/**` for every major, and the timelines stamp changes so the timelines are rewritten too. The rating
table puts "a change that rewrites content/ or data/ on the next derive" at `risky`, so the build waits for the owner.

## Steps once approved

1. Add `tests/fixtures/al/var-region.al` and tests 1-7 (spec section 5); run `npm test`, see 1-5 and 7 fail.
2. `extract.ts`: add `members()`, use it in `procedures()` and the trigger list, `EXTRACTOR_VERSION = "5"`,
   comments.
3. `diff.ts:352`: add `mw.extractor` to the timelines stamp.
4. `docs/RUNBOOK.md`: extractor 5 lines.
5. Ship-time edits: DECISIONS D131, PLAN M64, HANDOFF, and `docs/built/extract-procedures-after-var.md`
   (operator mode does not edit the spec).
6. Verify: `npm run typecheck && npm test`; `git diff --stat origin/main -- content data` empty.

## Operator step (not the builder's)

Catch-up run of the code pillar after merge: `gh workflow run nightly.yml --ref main -f pillars=code -f unlimited=true`
(spec section 6, task 6).
