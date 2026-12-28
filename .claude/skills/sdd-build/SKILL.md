---
name: sdd-build
description: Build one spec from docs/specs/ by path, tests first, and do the ship-time edits (DECISIONS, PLAN, HANDOFF; the spec's Built, deviations and status implemented). Use for "/sdd-build docs/specs/<slug>.md", "build the open spec", "pick up development". One flow, two modes - a manual session with the owner, and unattended mode (started by the daily run, bcobs-daily, for an issue labelled daily-approved).
---

# Building a spec

`/sdd-build <path>` builds one spec, given by its repo-relative path (`docs/specs/<slug>.md`), the way a manual
coding session builds one from HANDOFF "Open specs". Read `AGENTS.md` first, and the spec whole. The spec is the
contract; when it is unclear you ask or stop (section 6), you never guess.

## 0. Mode, and may I start

**Unattended mode** when your prompt says you are the daily run of BC Observatory or were started by it in unattended
mode (`CLAUDE.md` "Unattended mode"; there is no environment variable). Nobody answers: no `AskUserQuestion`. Network,
`gh` and push are available. Anything else = a **manual session**.

Read the spec's frontmatter (`issue:`, `status:`; the first word of `status`). `implemented`: stop, the spec is built.

Read-only claim check, both modes, then build only if nothing else is building it:

```bash
git fetch -q origin
gh issue view <issue> --json labels --jq '.labels[].name'     # daily-approved: the daily run builds it
gh pr list --state open --json number,headRefName --jq '.[] | select(.headRefName | startswith("issue/<issue>-"))'
git branch -r --list 'origin/issue/<issue>-*'
git worktree list                                             # another session on it
```

- **Unattended mode:** the issue must carry `daily-approved`. Without it, stop and report `not approved`; never apply
  the label. An open pull request or a branch `issue/<issue>-*` that is not yours from this run means another session
  holds it: stop and report it.
- **Manual session:** `daily-approved` on the issue, an open pull request from `issue/<issue>-*` or such a branch means
  the daily run is building it or will at its next run: stop and tell the owner; do not start a second build. The owner
  hands it to you by removing the label or by saying so. Tell the owner not to apply `daily-approved` to an issue you
  are building by hand.

## 1. Set up and plan

A worktree no other session uses, from `origin/main`, with the names the daily run's cleanup globs on:

```bash
git worktree add -b issue/<issue>-<slug> ../waldo.BCObservatory-issue-<issue>-build origin/main
```

Scratch goes under `/tmp/bcobs-issue-<issue>/` only. Never reset, check out over or pull into a worktree holding
another session's uncommitted files, and never edit the main checkout's working tree. Run `npm ci` in the worktree (a
symlinked `node_modules` cannot resolve the workspace packages).

Read `docs/PLAN.md` (the milestone row), the tail of `docs/DECISIONS.md` and the HANDOFF entry. Confirm the spec's
reserved Dnn and Mnn are still free (the number command of `.claude/skills/bcobs-spec/SKILL.md` section 5). If another
entry holds one, renumber the spec's own reservation before building and say so in the report.

Then the plan (a manual session shows it to the owner), with a **blast-radius rating** for this repository:

| Rating | What the spec touches |
|---|---|
| `safe` | docs, skills, tests, tool and skill text; no behaviour change |
| `low-risk` | `packages/mcp`, `packages/search`, `site/`, `pipeline/render/` and `pipeline/link/`, each with tests, and no rewrite of `content/` or `data/` |
| `risky` | `pipeline/orchestrator/`, `pipeline/lib/llm.ts`, budget or `config/`, `infra/`, `.github/`, `schemas/` (any change to a schema that content or data is validated against), or a change that rewrites `content/` or `data/` on the next derive |
| `breaking` | a removed or renamed MCP tool or parameter, changed page URLs or ids, an `npm` publish or a release script (`**/CHANGELOG.md`, `scripts/release*`) |

The highest row any task touches is the rating. `safe` and `low-risk`: continue. `risky` and `breaking`: a manual
session shows the plan and asks the owner before editing any code. In unattended mode the build does not stop: the
owner gave `daily-approved` on a spec that carries the measured blast radius. Write the rating into the pull request
body either way.

## 2. Red first

Section 5 of the spec is the test plan. Write those tests first and run them: `npm test` (and `npm run typecheck`)
must fail for the stated reason; keep the failing test names and messages as your red evidence for the report. A test
that passes before the change proves nothing: fix the test. Where the spec changes only docs or skills there is no
test to write: say so in the report and do not invent one.

## 3. Green, in the spec's order

Do section 6 (Tasks) in order, one phase at a time; a phase that ships alone is its own commit. Rules, both modes:

- Generated `content/` and `data/` are never hand-edited (`data/overrides/*.yaml`). A local probe that regenerates them
  is discarded before every commit: `git checkout -- data content && git clean -fdq data content`.
- LLM calls go through `pipeline/lib/llm.ts` only; no API key; the pipeline stays deterministic first.
- Stable ids, never title matching; community text derived only (`CONTENT-NOTICE.md`); secrets only on the Mini.
- Commands, unattended mode: `npm ci`, `npm test`, `npm run typecheck`, and what the spec's section 7 requires that
  runs on this machine (a `package.json` script, a local site build with `scripts/site-size.ts`, read-only `gh` and
  `git`). Never: an install outside the worktree, an `infra/mini` script, ssh, a nightly dispatch, a deploy, a publish,
  a release script, a label, a comment on an issue.
- A change that does not match the spec is a deviation: record it (section 4), never hide it in the diff.
- **Diagnostics live under `/tmp/bcobs-issue-<issue>/` only.** A probe test, a dump of a test run, a script that reads
  output the shell truncates: all of it goes there, never under `tests/` (the runner picks it up) and never at the repo
  root. Nothing created for diagnosis survives into a commit; emptying such a file with a "safe to delete" note is not
  removing it. (PR #6 committed `probe-out.txt` and `tests/unit/zz-probe.test.ts`; the review had to strip them.)
- **"Do X, or Y if X is impossible" means attempt X first.** Try X; only when it fails take Y, and record in "Built,
  deviations" what failed and how (the command, the error). A fallback taken without the attempt is a deviation the
  spec did not allow. (PR #6 copied `editDistance` locally while `@bc-observatory/search` was already bundled.)

**What the spec needs that you may not do** (an install on the Mini, `infra/mini/*.sh`, a nightly dispatch, a deploy, a
publish, a command outside the list): build the code, and write each such step into "Built, deviations" and into the
HANDOFF entry as an owner step with the exact command. A publish is the owner's gate: the daily run does it after
`daily-publish-ok` (`bcobs-daily`). The outcome is `built` with a note naming them. When the spec cannot be
meaningfully built without one of them, end `needs-answer` with the one question.

## 4. Ship-time edits (the spec's section 12, applied)

Last, once tests and verification pass (section 5), in the same branch. The builder edits its own spec in both modes.
A spec whose tasks continue after the merge (a publish, a nightly, a check on real data) keeps `status: draft` until
those are done; say in the pull request body which edits wait and for what.

- **The spec:** insert `## 12. Built, deviations (<date>)` before the old section 12, which becomes
  `## 13. Proposed edits to other files (applied <date>, see section 12)`. Section 12 says what was built and in which
  commits, what was verified (commands and results), a spec-versus-measured table where the spec had numbers, every
  deviation or "none", and the owner steps still open. Tick the Definition of Done; an unticked item is a deviation.
- **`docs/DECISIONS.md`:** append the spec's Dnn text (the reserved number), with measured numbers and deviations
  written in.
- **`docs/PLAN.md`:** the Mnn row from `proposed` to `shipped <date>`.
- **`docs/HANDOFF.md`:** move the entry from "Open specs" to "Where things stand" as a shipped bullet: what readers see
  now, what still needs a nightly or a derive, the owner steps. If it was the last one, "Open specs" reads `None open.`
  **Every command you write into HANDOFF or RUNBOOK comes from a documented procedure in this repository**, with the
  decision or doc cited next to it (an MCP release is `gh workflow run publish-mcp.yml --ref main`, D40). Never write
  what a tool usually does: PR #6's HANDOFF said `npm publish -w packages/mcp`, which this repo never runs. When the
  spec says "as the last release was" and you cannot find how, that is an owner step, named as such, not a command.
- Whatever the spec's sections 12 and 13 name (`AGENTS.md`, `CLAUDE.md`, `docs/RUNBOOK.md`, pointer lines in related
  specs).
- **Status:** frontmatter `status: implemented`, and the body line becomes `Status: implemented, <date> (section 12
  records what was built and where it differs). Decision: Dnn (appended <date>). Milestone: Mnn. Owner: waldo.` Keep
  `issue:` as it is. Only when the outcome is `built`; for `needs-answer` and `failed` the status stays.
- Nothing else. `tests/unit/specs-frontmatter.test.ts` checks that the two status lines agree.

## 5. Verify

`npm run typecheck && npm test`, then every command of the spec's section 7 that you may run (section 3; the others
are owner steps), then `git diff --stat origin/main -- content data` against what the spec says it changes.
`pr-validate` is the CI of a pull request; it also runs `validate:content`, `validate:sources`, `lint:workflows` and
`check:leak -- --policy-only`: run them when the spec touches what they check. Report a failure with its output. A
check you skipped is a skipped check, not a pass. Failing tests you cannot fix: outcome `failed`, status stays, no
ship-time edits.

## 6. Ambiguity

- **Unattended mode:** take the default the spec's section 9 gives and record it under "Built, deviations". A
  question the spec has no default for, and that changes behaviour: commit finished phases only, nothing half-done, and
  end `needs-answer` with the one concrete question; the daily run lists it in the status issue.
- **Manual session:** `AskUserQuestion`, one decision per question, your recommendation first. A hard stop (a failing
  check you cannot fix, a collision you cannot resolve) is reported, not asked about.
- A spec claim that no longer matches the tree (a moved file, a shifted line number) is not ambiguity: re-verify
  against the tree, build what the spec means, list the correction under "Built, deviations". A contradiction that
  changes behaviour is ambiguity.

## 7. Git and outcome

Stage files by name, never `git add -A`. Conventional prefixes (`feat:`, `fix:`, `docs:`, `pipeline:`, `infra:`); the
commit body names the spec, Dnn and Mnn. No force push, no history rewrite.

- **Unattended mode:** `git push -u origin issue/<issue>-<slug>`, then one pull request from that branch
  (`gh pr create`; the body names the spec, the rating, the red and green evidence, the deviations and the owner
  steps). Never push to `main`, never merge: the daily run merges after `sdd-review`, on its merge test. End with the
  outcome for the daily run: `built` (everything in the spec's tasks done and verified; owner steps listed, pull
  request number), `needs-answer` (section 6, or the spec cannot be built without an owner step), `failed` (red
  evidence missing, a check failing that you cannot fix, or a spec that contradicts the tree beyond a deviation).
  Leave the worktree: the daily run removes it after the merge, on its cleanup test.
- **Manual session:** show the owner the diff summary and ask before pushing, unless they said to ship. Either open a
  pull request from the branch as above (the owner or `sdd-review` takes it from there; the worktree goes after the
  merge, on the checks of `AGENTS.md` "Worktrees are temporary"), or push to `main`:
  1. `gh run list --workflow nightly --limit 1`: a push touching `pipeline/render|link|lib` starts a derive, and a
     live nightly on the Mini loses a push race; a docs-only push is safe, still avoid the last minutes of a run.
  2. `if git rebase origin/main >/tmp/bcobs-issue-<issue>/rb.log 2>&1; then echo ok; else echo "rebase conflict: resolve, do not push"; fi`,
     reading the exit status directly (never piped through `tail`). A conflict in `docs/PLAN.md`, `docs/HANDOFF.md` or
     `docs/DECISIONS.md` means another session took your numbers: keep both sides, renumber yours, say so in the commit.
  3. `npm run typecheck && npm test` on the rebased tree, then `git push origin HEAD:main`.
  4. Remove the worktree, the branch and `/tmp/bcobs-issue-<issue>/`; tell the owner what needs a nightly
     (`gh workflow run nightly -f stages=derive`) before readers see the change. A branch that was squash-merged is
     not an ancestor of `main`: decide "merged" from `gh pr view <n> --json state,mergedAt`, never from ancestry.
