---
name: bcobs-issue
description: Handle a GitHub issue of BC Observatory from first read to shipped, in gated steps - verify the claim, propose a solution with acceptance criteria, measure the blast radius (storage first), then hand over to bcobs-spec, sdd-build and sdd-review. Use when the owner says "handle the issue", "pick up issue N", "work the issue on github", "what do we do with this issue", or gives an issue number or URL to act on. Manual sessions only; waldo.Jarvis's League drafts specs from issues with sdd-draft, which asks nothing.
---

# Handling an issue

One issue, eight steps, three owner gates. The point of the order is that the owner sees the solution, its acceptance
criteria and its consequences before a spec exists. Nothing is committed, pushed, labelled or posted on the issue before
the gate that allows it.

Operator mode (`JARVIS_OPERATOR=1`, the League): do not use this skill. `sdd-draft` turns the issue into a draft spec
without questions; its section 9 carries what steps 2 and 3 would have asked.

## 1. Verify the issue (no gate unless refuted)

- `gh issue view <n> --json title,body,comments,labels,state`. Look for an existing spec (`grep -l "issue: <n>" docs/specs/*.md`)
  and for another open issue on the same thing.
- Check every claim against **`origin/main`** after `git fetch`, never the working tree: the main checkout can be hundreds of
  commits behind. Read with `git show "origin/main:<path>"` and `git grep <pattern> origin/main -- <paths>`; quote the ref
  as `"${R}:path"` in zsh, `$R:path` is a modifier and fails.
- Claims about data are checked on the committed `data/` and `content/`; claims about the MCP with one live `bc_search`.
- Output: verdict (confirmed, partly, refuted) and the corrections to the claim, each with the file, line or command that
  shows it. Refuted or answered by existing behaviour: draft a reply for the owner and stop.

## 2. Propose a solution and acceptance criteria (gate 1)

- Two or three options, the cheapest first, each with what it gives up. Respect the repository rules in
  `bcobs-spec` section 6 (deterministic first, no API key, community text derived, generated files never hand-edited) and
  `CONTENT-NOTICE.md`; an option that reverses a decision (`docs/DECISIONS.md`) says so and names it.
- Acceptance criteria: 3 to 6 statements a command or a query can pass or fail, written with real names (an object, a page
  path, a `bc_` call), not "works".
- One `AskUserQuestion` round, at most four questions, recommendation first. This round is the scoping round of
  `bcobs-spec` section 3; do not ask a second one.

## 3. Blast radius (gate 2)

Measure each line before the owner decides; label every number **measured** or **estimate**, with the command.

| area | question | how to measure |
|---|---|---|
| Policy | which decision or notice does it touch (D10, `CONTENT-NOTICE.md`)? | grep `docs/DECISIONS.md`, `CONTENT-NOTICE.md` |
| Storage, site | growth against the 900 MB Pages budget | latest Pages run: `gh run list --workflow pages.yml --status success --limit 1`, then `gh run view <id> --log \| grep -F 'Size budget'` (tar MB, headroom, per-section MB); price pages by fitting bytes per unit on existing pages in `content/`, and HTML as 2.5 times its markdown twin (check the ratio on a built `site/dist`) |
| Storage, repo | working tree and compressed history | run the real extractor or renderer on a sample into `/tmp` (script outside the repo, `.mts`, `node_modules` symlinked in and removed after), `du`, `gzip -6` |
| Pipeline | nightly time, Mini heap, LLM quota | time the sample run; `docs/HANDOFF.md` heap notes; `config/budget.json` |
| Consumers | what else reads the thing it changes | grep every reader (`iterSnapshot`, `snapshotDir`, the index files, `site/src`, `packages/mcp/src`) and list which are touched and which must stay byte-identical |
| Contracts | schemas, MCP and plugin versions, search record shapes | `schemas/`, `tests/unit/mcp.test.ts` pins |
| Reversibility | how it is undone | one config line, or a migration |
| Parallel work | who else touches the same files | `git worktree list`, open specs in `docs/HANDOFF.md` |

Output: the table, a go or no-go, and for a no-go the cheaper variant with its numbers. A growth that leaves less than 100
MB of headroom, or crosses the 800 MB warning line, is the owner's decision, never a default.

## 4. Spec (gate 3: the owner reads it and applies `spec-approved`)

Run `bcobs-spec` with the choices made in steps 2 and 3: the step 2 round replaces its scoping round, the acceptance
criteria become the Definition of Done (section 11), the blast radius table goes into section 1 ("Expected storage") and
the risks (section 9), the rejected options into the decisions (section 3). Reserve D and M numbers, register in PLAN and
HANDOFF, push. Never write `status: approved`, never apply a label.

## 5 to 8. Build, review, ship, close

5. `sdd-build docs/specs/<slug>.md`, tests first, by hand or by the League (label `spec-approved` on the issue).
6. `sdd-review` on the PR, verifying against the spec's test plan.
7. After the merge: the nightly runs; check the real-data numbers and the site size against the spec; fill "Built,
   deviations".
8. Close the loop: reply on the issue with what shipped, with links (PR, spec, decision), and close it; the spec's "Later"
   items become issues. Posting and closing are the owner's call: draft the text, then ask.

## Mistakes this flow exists to prevent

- A spec written before the owner saw the consequences (it carried a 25 to 70 MB page estimate that a measured fit put at
  96 to 125 MB, against 143 MB of headroom).
- Verifying against a stale local `main`.
- Treating the GitHub tree API as complete: `git/trees?recursive=1` returns `truncated: true` on BCApps, so its counts are
  lower bounds.
- Asserting what an external tool serves without probing it (bc-code-atlas `include_tests`).
