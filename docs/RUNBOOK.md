# Runbook

Operational notes. Provisioning lives in `infra/mini/`; the nightly in `.github/workflows/nightly.yml`.

## Daily

- The nightly runs at 00:00 UTC on the Mac Mini runner (label `bcobs`). Check the run report in
  `data/manifest/_runs/<date>.json` or the workflow summary.
- `runner-health.yml` opens a pinned issue when the runner is offline or the nightly failed; it closes it again.
  It judges the last real nightly: the 06, 12 and 18 UTC runs that stop at once, and derives, never count as healthy.
- Derived data (D81). A push to main that touches `pipeline/link|render|lib/**`, `schemas/**` or `config/**` runs
  `nightly` with stages `derive` on the Mini: the render block only (digests, sources, indexes, graph), no ingest, no
  LLM, no run report, about 4 minutes on the Mini (npm ci, render, leak gate); it commits `content: derive <date> (<sha>)` when something
  changed. By hand: Actions → nightly → Run workflow → stages `derive`, or `gh workflow run nightly -f stages=derive`.
  A change to the orchestrator itself is not a trigger path: start a derive by hand after one.

## Daily run (D135)

The daily run handles the repository's open issues (`.claude/skills/bcobs-daily/SKILL.md`, `docs/specs/daily-run.md`).
It is a Claunes schedule on the owner's Mac, not a workflow: it needs his Claude subscription, his `gh` login and a
local site build, and this repository has no secrets.

- **What it reads.** `npx tsx scripts/daily-status.ts` prints, per open issue, the next step (verify, spec, approval,
  build, merge, publish, post_merge, reply, close, cleanup, done), who it waits for and why, plus the site size of the
  latest Pages run, the last `pr-validate` on `main` and the cleanup test per `issue/<n>-*` branch. `--json` gives the
  same as one object, `--issue <n>` one issue. Read-only: its one side effect is a `git fetch`.
- **The owner's labels**, on an issue: `daily-approved` (build the draft spec, merge it, ship it), `daily-publish-ok`
  (do the one publish or post the one reply the status issue lists; the run removes it after acting), `daily-skip` (the
  run ignores the issue). `daily-status` marks the one pinned status issue the run rewrites; never apply it to another.
- **The schedule**, in Claunes (Scheduled, "BC Observatory daily"): cron `30 8 * * *` local time, mode `auto`, model
  `sonnet`, this repository's folder, the prompt of `docs/specs/daily-run.md` section 4. The account needs "Start and
  message sessions without asking" on, or every nested session waits for a card. Schedules run only while Claunes runs;
  a missed slot gives one catch-up run after launch or wake.
- **Pause it**: the schedule's screen, **Pause** (and **Resume**). One issue only: `daily-skip` on it. To take an issue
  over by hand: remove `daily-approved` from it, then `/sdd-build <spec>`.
- **Run it by hand**: **Run now** on the schedule's screen, or a session started with the schedule's prompt.
- **Where its work lives**: branch `issue/<n>-<slug>`, worktrees `../waldo.BCObservatory-issue-<n>-<phase>`, scratch
  `/tmp/bcobs-issue-<n>/`; the run's own detached checkout `../waldo.BCObservatory-daily` and `/tmp/bcobs-daily/`. The
  run removes an issue's worktrees and branches only on the cleanup test (the pull request merged by the API, nothing
  uncommitted, nothing unpushed); what fails it is listed under "Problems" in the status issue and left alone.

## Provisioning the Mac Mini

Run from the laptop; each script is idempotent and prints what it will do before any gated step.

```bash
infra/mini/00-preflight.sh        # read-only report
infra/mini/10-brew.sh             # uv only by default (no shared-library upgrades)
infra/mini/20-worker-user.sh      # sudo: creates bcobs
infra/mini/30-claude.sh           # installs claude for bcobs; asks for the setup-token (owner pastes)
infra/mini/35-tools.sh            # sudo: yt-dlp, deno, graphify-al for bcobs via uv (keeps Jarvis's brew libraries untouched)
infra/mini/40-runner.sh --name <runner> --label <label>   # sudo; registration token in LC_BCOBS_REG_TOKEN, never replaces a registration
infra/mini/50-daemon.sh           # sudo: LaunchDaemon com.bcobservatory.runner
infra/mini/60-vault.sh            # clones the private vault with the deploy key
infra/mini/65-snapshots.sh        # sudo: carries the BC23 to BC27 snapshots from another Mini (export there, import here)
infra/mini/70-power.sh            # sudo: pmset -a autorestart 1
infra/mini/80-verify.sh           # end-to-end self-check
```

## Moving the runner to another Mini (D137)

Two Minis can each hold a runner; the one with the label `bcobs` gets the jobs. `infra/mini/move.sh setup` sets up
`waldoMacMini2` (`macmini2-bcobs`) with the waiting label `bcobs-new` and leaves `waldoMacMini1` (`macmini-bcobs`)
alone. It first checks that the new Mini has `node@22` and `uv` and that FileVault is off, and it sets the restart
after a power cut. The jobs run on `macmini2-bcobs` since 2026-12-30; `macmini-bcobs` is the spare. `infra/mini/move.sh undo` removes it again, and refuses while it has the label `bcobs`.

The nightly pushes its vault checkout but never pulls it. So **before every switch, in either direction**, bring the
vault on the Mini that takes over up to date, after the last nightly and before the next one; a stale vault makes the
nightly's push fail. Then, with no run active:

```bash
ssh -t mac-mini2 'sudo /bin/bash ~/bcobs-provision/60-vault.sh --yes'   # the Mini that takes over; mac-mini to go back
R=repos/waldo1001/waldo.BCObservatory/actions/runners
gh api $R --jq '.runners[]|"\(.id) \(.name) \(.status) busy=\(.busy) \([.labels[].name]|join(","))"'
# take the label off the old one first: a job then waits in the queue, and two Minis can never both run one
gh api -X DELETE $R/<old id>/labels/bcobs && gh api -X POST $R/<new id>/labels -f 'labels[]=bcobs'
gh workflow run mini-selfcheck.yml -R waldo1001/waldo.BCObservatory   # proof; then the next nightly
```

## Budget guard

`npm run guard -- --dry-run` prints the decision as JSON: `go`, `skip` (a window at or above 60 % for 5 hours or
70 % for 7 days) or `reduced` (usage unreadable). Without `--dry-run` it exits 0 / 3 / 4. Headroom is the number of
percentage points left before the nearer limit; `config/budget.json` maps it to a quota factor (`headroom_scale`).
Only LLM quotas scale; captions and code jobs do not. The `guidelines` pillar (BCQuality rules) is deterministic since
D126 and has no quota: its items go `fetched` to `published` in the same run. The token is `BCOBS_USAGE_OAUTH_TOKEN` (scope `user:profile`);
a `claude setup-token` token returns `unavailable:scope`.

## Source stage previews (D60)

- The nightly's `preview-probe` phase GETs up to `quotas.preview_probes` (80) published posts with no record or a
  record older than `preview_ttl_days` (30); a failed probe is retried after 3 days and keeps the record it had.
  Records live in `data/preview/posts/<source>/<key>.json`, the host summary in `data/preview/hosts.json`. The run
  report's `previews` field counts them; a host whose framing went from allowed to refused is named in the plan note.
- Backfill or re-probe outside the nightly: `npm run probe:previews -- [--limit N] [--source id] [--force]`. It
  writes records only, unless a vault checkout is present: a render without the vault skips the repeat check (D55).
  The next nightly renders every post whose page preview no longer matches its record (`pendingPreviewPages`).
- Channel avatars (`data/preview/channels.json`) are asked from yt-dlp once per channel every 30 days in the same
  phase; `data/preview/icons.json` (favicon or avatar per source, opt-outs applied) is rewritten every run and is
  what the site reads. `npm run probe:previews -- --limit 0` refreshes avatars and icons only; `--no-channels` skips yt-dlp.
- An author asks not to be framed or previewed: `embed: false` on their entry in `sources.yaml`. A host or a single
  video the operator turns off: `data/overrides/embeds.yaml` (`hosts: { example.com: { frame: false, poster: false,
  reason, at } }`, `videos: [{ id, reason, at }]`). Both are applied when pages render, so no re-probe is needed:
  the next nightly re-renders the video pages and every post whose preview no longer matches.

## Code changes (D61)

- Token: the nightly workflow passes the Actions token as step env `GITHUB_TOKEN` (1,000 requests an hour, no secret).
  Manual and backfill runs read `BCOBS_GITHUB_TOKEN` from the Mini env file (a fine-grained PAT, public read only,
  optional). Without a token the limit is 60 an hour: enough for a normal night, not for a backfill. An exhausted
  limit holds the items (no attempt counted) and leaves the listing cursor; the next run continues by itself.
- State: `data/state/github-prs.json` (cursor and ETag per source and branch, and per activity list). Delete a source's
  entry to list it again from the backfill horizon.
- Backfill (three months, about 1,400 merged pull requests on BCApps, 1,100 items, a few hundred Haiku calls): one
  dispatched run, `gh workflow run nightly -f pillars=change -f only=bcapps-prs,al-go-prs,bcquality-prs -f unlimited=true`,
  or on the Mini `BCOBS_GITHUB_TOKEN=... npm run nightly -- --pillars change --only bcapps-prs --unlimited --commit --push`.
  Without it the nightly quotas (`change_fetch` 60, `changes` 40) take about a month.
- A pull request classified wrongly: the rules are constants in `pipeline/changes/classify.ts`, each with a test;
  bump `CHANGE_VERSION` in `pipeline/ingest/github-prs.ts` to re-fetch every change after a rule change.
- The weekly narrative (`data/changes/narratives/<week>.json`) is one Sonnet call when a week's changes move
  (`quotas.change_narrative`); delete the file to have it written again.

## Microsoft's test apps (D134)

- What: a third snapshot kind, `data/code/<major>/tests/` (`country: "tests"`, not a country), for BC28 to BC30: the test and
  Test Library apps of the W1 core. Config: `code.bcapps.tests` (BC29 `releases/29.x`, BC30 `main`) and
  `code.sandbox-history.tests` (BC28, the StefanMaron mirror) in `config/versions.json`, each a `glob` plus the `apps`
  (folder names; the name in the app's `app.json` is what the page shows). Adding a test app is one line there.
- Readers: every reader of the folders under `data/code/<major>/` skips `tests` (`TESTS` in `pipeline/code/diff.ts`); a new
  reader that lists them must do the same, or a "tests" country appears.
- Pages: `renderCodePages` writes one page per test object (`content/objects/<type>/<id>.md`, `test_role` set); a page key a
  W1, app or country page already has gets `-test` and the run report names it (`code.pages.test_collisions`, expected
  absent; none exist in BC28 to BC30). An object with neither id nor name (the `dotnet` pseudo-objects) has no page.
- Size, measured on 2026-12-17: snapshots 30.6, 31.4 and 31.7 MB for BC28, BC29, BC30 (ceiling 40 MB per major); 2,286 pages,
  27.9 MB of markdown; the Pages tar grew 33.1 MB (756.9 to 790.0 MB). Only `library` objects have an HTML page. Read
  the step "Size budget" of the Pages run after a change here; the warning starts at 800 MB.
- Memory: extraction of the test apps adds 247 to 269 MB heap per major (measured on a developer Mac, not on the Mini).
  On the Mini, the nightly of 2026-12-18 peaked at 1,078 MB against 1,065 MB for the same extraction before the tests
  (+1.2%); above +10% the test extraction would become its own job item (spec risk 5).
- Files: `data/code/<major>/files.json` has entries for test files (`cc: "tests"`), so a pull request that touches a test
  lists its test page. Existing change records are not re-joined by this (the join commit does not move).

## Re-extraction after an extractor bump

- A new `EXTRACTOR_VERSION` (`pipeline/code/extract.ts`) changes every code item's `input_hash` (`<sha>:x<n>`), so
  the next ingest marks each one stale. One code item is one major: W1, the first-party apps and every country.
  `code_jobs: 1` runs one a night, in id order (`code/bcapps/29`, `code/bcapps/30`, `code/sandbox-history/23` ...
  `28`); items a major does not use (`code/bcapps/28`, `onprem-history`, `sandbox-history/29-30`) never compete.
  Extractor 4 (D65, page controls) therefore takes about eight nights, with the D62 backfill of BC23-28; a night
  on which `bcapps/30` (BCApps `main`) or `bcapps/29` moved goes to that item first.
- Progress: `data/manifest/code/<source>/<major>.json` (`state`, `input_hash` ending in `:x4`), and
  `data/code/<major>/<cc>/manifest.json` `extractor` (`"4"`) and `parse_errors` (not above the previous manifest).
  For extractor 4: `grep -c '"controls":\[{' data/code/30/apps/objects-page-1.jsonl` is about 1,400 (BC30 apps, measured on a scratch run).
- Until a major is re-extracted its records lack the new members; readers must not depend on them. Version and
  country diffs ignore page controls and actions, so they do not churn while majors are at different extractors.
- Extractor 5 (D131, members in a `#if` region after the global variables) changes procedure lists and therefore
  object hashes, unlike extractor 4. At nightly pace a version diff between a major at 5 and one at 4 lists the newly
  visible procedures as added or removed until both are at 5. Check: `data/code/<major>/w1/manifest.json`
  `extractor` is `"5"` for all eight majors, and
  `grep -c '"name":"GetLastSyncStartDateTime"' data/code/29/w1/objects-codeunit-*.jsonl` finds it.
- **`unlimited=true` is not a code-only switch.** `-f pillars=code` limits which items run; the linking and review
  phases after them run in every full run, and `unlimited` lifts their quotas and both spend caps too. The extractor
  5 rollout of 2026-11-30 (`pillars=code unlimited=true`, run 46381089339) re-extracted the eight majors in 20
  minutes and rebuilt three call graphs in 73, then cleared the whole link backlog: 675 roadmap link calls, 327 Learn
  confirm calls, 29 topic link calls and reviews of 220 hubs, before it was cancelled at 10:31Z in its last phase.
  Nothing after its last checkpoint (09:22Z) was committed. So: an extractor bump goes at nightly pace (one major a
  night, mixed extractors meanwhile), or as an unlimited run that the owner starts knowing it also spends on the
  backlog, and that is left to finish.
- **A derive run does not finish a code rollout.** `-f stages=derive` rebuilds the indexes and the graph only. The
  version diffs, the deprecation radar, the timelines and the object pages are written by a full run
  (`code-derived`, `code-pages`): `gh workflow run nightly.yml --ref main -f pillars=code` with normal quotas does
  it in about 40 minutes when no major needs extracting.

## Call graph (D67, graphify-al)

- The code pillar's `linked` stage runs `graphify update` (the fork pinned in `config/tooling.json` `graphify_al`) on
  the snapshot checkout in the cache and writes `data/code/graph/<major>/calls.json` + `manifest.json`. One graph a
  night (`quotas.graph_jobs`, lane `cpu`), 29 before 28 before 30; `graphify-out/` stays in the cache.
- Scope: `config/versions.json` `callgraph.apps` (true = W1 app folders + `src/Apps/W1/*/app`, false = W1 only) and
  the static rules in `config/graphify.ignore`. Changing either, bumping the pin or `CALLGRAPH_VERSION` puts every
  published snapshot item back at `linked` on the next ingest (no re-extraction). A run with unchanged inputs does
  not start graphify. Numbers per run: `data/code/graph/<major>/manifest.json` (wall, max RSS, graph.json bytes) and
  the run summary line "Call graph: ...". Without graphify on PATH the item is held, not failed.
- Move the pin: update `graphify_al.ref` and `.spec`, regenerate `tests/fixtures/graphify/graph.json`, then on the
  Mini `infra/mini/35-tools.sh --yes` and the `mini-selfcheck` workflow (`ok graphify-al: graphify <v> @ <sha>`).

## Local development (developer Mac)

```bash
uv tool install --python 3.12 "graphifyy[al] @ git+https://github.com/StefanMaron/graphify-al@<ref>"   # spec from config/tooling.json
uv tool list --show-version-specifiers | grep graphify   # shows the pinned rev
BCOBS_CACHE_DIR=$HOME/.cache/bcobs npm run nightly -- --dry-run --pillars code   # the fetch stage creates the sparse checkout
uv tool uninstall graphifyy   # to remove
```

Panel list sweep (D78): after a change to `site/src/scripts/galaxy.ts`, `Galaxy.astro`, `explorer.ts` or the panel CSS,
build the site (Node 22) and run `node scripts/ui-sweep.mjs`. It serves `site/dist` on port 4188, visits 15 galaxy
panel states at 1440 and 390 px and fails on any row label squeezed into the marker column. Playwright is not a
dependency: point `PLAYWRIGHT_DIR` at a `node_modules` that holds it (default: the npx cache); without it the sweep
skips with exit 0.

Galaxy density probe (D92): after a change to the canvas captions or plot labels, the ports or the galaxy bar, build
the site (Node 22) and run `node scripts/galaxy-density.mjs`. It serves `site/dist` the way the ui-sweep does (port
`SWEEP_PORT`, default 4189) and counts overlapping captions, plot labels, ports and stars per system at system and star
level at 1440 and 1024 px (and the four busiest systems at 1280), plus the galaxy bar's rows and bottom at five widths
and the first Tab stop. Pass another build's `site/dist` as its argument for a before and after; `PARTS=bar` or
`PARTS=states` runs one half. The ui-sweep now reads its lens states from the galaxy's Lenses menu (23 per width).

## Atlas in your own Claude Code

- `claude mcp add --transport http bc-code-atlas https://bc-code-atlas.stefanmaron.dev/mcp` (user scope);
  `claude mcp remove bc-code-atlas` undoes that hand-added server. Or install the plugin, which connects it next to
  `bc-observatory`: a plugin's servers come and go with the plugin, and `/mcp` turns one off per project
  (`plugin/README.md`). VS Code:
  `.vscode/mcp.json` with `{"servers": {"bc-code-atlas": {"type": "http", "url": "https://bc-code-atlas.stefanmaron.dev/mcp"}}}`.
- Etiquette (D67 decision 1): it is one person's server. Resolve, don't search; one or two calls per question; never
  `bcatlas_request_version` unasked. Nothing scheduled (nightly, selfcheck, workflows) ever calls it.
- Microsoft Learn MCP (D96): the plugin connects it as `microsoft-learn`. Without the plugin:
  `claude mcp add --transport http microsoft-learn https://learn.microsoft.com/api/mcp` (user scope); remove that
  hand-added server with `claude mcp remove microsoft-learn`. No auth. The observatory server never calls it; skills route a Learn hit's url
  to `microsoft_docs_fetch`.

## Pages (D76)

- The `pages` workflow's step "Size budget" runs `npx tsx scripts/site-size.ts site/dist --json site-size.json` and
  writes a table to the run summary: tar bytes (what `upload-pages-artifact` uploads, computed exactly: headers,
  512-byte blocks, long names, directories), apparent bytes (sum of file sizes), files, headroom to 900 MB, and the
  ten largest sections. MB = 2^20 bytes. Run the same line locally after `npm run site:build`.
- Thresholds: under 800 MB nothing; from 800 MB a `::warning::` annotation (the build still deploys); from 900 MB
  the step fails and nothing deploys. GitHub refuses a published site above 1 GB.
- Triggers (`docs/specs/site-size.md` 4.4, 4.5, also in HANDOFF): tar bytes above 850 MB means phase 3, the object
  markdown twins served from `raw.githubusercontent.com` at the build's commit (about 120 MB, 25,600 files); above
  900 MB after that, or a bandwidth notice from GitHub, means a new host (Cloudflare Pages paid, or object storage
  behind a CDN): write that spec then.
- Before adding a component to every object page, keep its `<style>` `is:global` under one wrapper class (D53,
  D76): a scoped style puts a `data-astro-cid-*` attribute on every element it covers, on 25,000 pages.

## Usage counts (D110)

The published MCP sends one `Obs.ToolCall` event per tool call to the Observatory's own Application Insights resource,
`cloud_RoleName` `bc-observatory-mcp`, the way BC Telemetry Buddy counts its MCP. Spec: `docs/specs/mcp-usage-telemetry.md`.

- **Secret.** `publish-mcp` bakes the repository secret `AI_CONNECTION_STRING` into the bundle at build time (esbuild
  `define` in `packages/mcp/build.ts`). It holds the Observatory resource's connection string:
  `gh secret set AI_CONNECTION_STRING -R waldo1001/waldo.BCObservatory` (it prompts; never paste it in a chat or a file).
  Local builds, tests and `pr-validate` have no secret: their bundles send nothing.
- **Daily cap.** The resource was created with a 100 GB per day cap; the connection string is public in the bundle,
  so set it to about 1 GB (Usage and estimated costs > Daily cap). One event is under 1 KB.
- **Region and retention.** The privacy notice and the stderr line say West Europe and 90 days
  (`packages/mcp/src/telemetry.ts`, both READMEs, `site/src/pages/mcp/index.astro`, `site/src/lib/mcp.ts`). They must
  match the resource; if they do not, change the text in all five places before publishing.
- **Rotation.** Regenerate the connection string in Azure, set the secret again, publish
  (`gh workflow run publish-mcp.yml --ref main`, D40).
- **Emergency off for everyone.** Remove the secret (`gh secret delete AI_CONNECTION_STRING -R waldo1001/waldo.BCObservatory`),
  bump the MCP version and publish: the new bundle carries `""`. Users on the old version keep sending until `@latest`
  refreshes their npx cache.
- **After a publish.** In the portal (Logs): `customEvents | where name == "Obs.ToolCall" | take 5`. Since 0.12.0
  (D111) expect `user_Id` a UUID, `client_City` and `client_CountryOrRegion` filled, `client_IP` `0.0.0.0`, or `::` for a client on IPv6 (both masked by the
  resource), `cloud_RoleInstance` `obs`. A real address in `client_IP` means IP masking was switched off on the resource:
  turn it back on, the notice promises the address is not stored. 0.11.0 sends no user id and no location.
  Since 0.14.0 (D127): `customEvents | where name == "Obs.Resource" | take 5` shows `user_Id` and `session_Id` empty,
  `client_City` and `client_CountryOrRegion` empty and every timestamp on the hour. A filled city means the
  `ai.location.ip` tag did not stick: switch counting off for everyone (below) and fix it. These events carry no
  `client`, so the `release-check` filter does not apply: a release check reads a missing page (nothing is sent).

```kusto
// calls and sessions per day
customEvents | where timestamp > ago(30d) and name == "Obs.ToolCall"
| summarize calls = count(), sessions = dcount(session_Id) by bin(timestamp, 1d) | order by timestamp asc
// per tool, with failure and no-match rates
customEvents | where timestamp > ago(30d) and name == "Obs.ToolCall"
| extend tool = tostring(customDimensions.tool), outcome = tostring(customDimensions.outcome)
| summarize calls = count(), nomatch = countif(outcome == "nomatch"), errors = countif(outcome == "error"),
    p50ms = percentile(todouble(customMeasurements.ms), 50) by tool | order by calls desc
// by client
customEvents | where timestamp > ago(30d) and name == "Obs.ToolCall"
| summarize users = dcount(user_Id), sessions = dcount(session_Id) by client = tostring(customDimensions.client) | order by users desc
// unique users per day and per week (D111, 0.12.0 and later; the Usage > Users blade shows the same)
customEvents | where timestamp > ago(30d) and name == "Obs.ToolCall" and isnotempty(user_Id)
| summarize dailyUsers = dcount(user_Id) by bin(timestamp, 1d) | order by timestamp asc
customEvents | where timestamp > ago(90d) and name == "Obs.ToolCall" and isnotempty(user_Id)
| summarize weeklyUsers = dcount(user_Id) by startofweek(timestamp) | order by timestamp_startofweek asc
// by country and city
customEvents | where timestamp > ago(30d) and name == "Obs.ToolCall" and isnotempty(user_Id)
| summarize users = dcount(user_Id), calls = count() by client_CountryOrRegion, client_City | order by users desc
// top 25 resources this week (D127, 0.14.0 and later; unlinked, so no users or places here)
customEvents | where timestamp > ago(7d) and name == "Obs.Resource"
| extend resource = tostring(customDimensions.resource) | where resource != "other"
| summarize hits = count() by resource | top 25 by hits
// by kind of page
customEvents | where timestamp > ago(30d) and name == "Obs.Resource"
| extend resource = tostring(customDimensions.resource)
| extend kind = case(resource startswith "https://learn.", "learn", resource == "other", "other", tostring(split(resource, "/")[0]))
| summarize hits = count() by kind | order by hits desc
// found vs read: shown as a search hit, and read with bc_cat, bc_get_object, bc_localization or bc_brief
customEvents | where timestamp > ago(30d) and name == "Obs.Resource"
| extend resource = tostring(customDimensions.resource), tool = tostring(customDimensions.tool)
| summarize found = countif(tool == "bc_search"), read = countif(tool in ("bc_cat", "bc_get_object", "bc_localization", "bc_brief")) by resource
| where resource != "other" | top 25 by read
```

**Dashboard.** `infra/telemetry/dashboard-bc-observatory.json` is the Azure Data Explorer dashboard over these events
(dataexplorer.azure.com > Dashboards > New dashboard > Import from file). The base query `Obs` filters on the
dashboard's Time range parameter (default 30 days), so every tile follows it. The data source holds `<subscription-id>`
in place of the real one (the repository is public): after import, set it in Data sources > BCObs. Export it again
after a change in the portal, put the placeholder back and commit it here.

## Recovery

- Nightly aborted mid-run: the next run validates and commits the partial tree first ("recover partial run").
- Runner offline: `ssh -t mac-mini2 'sudo launchctl kickstart -k system/com.bcobservatory.runner'`
  (`mac-mini` instead when the label `bcobs` is back on `macmini-bcobs`).
- Budget guard says `unavailable`: the run continues in `reduced` mode (half quotas). Check the usage token in the
  env file; see `docs/PLAN.md` section 4.5.
- A community author asks for removal: set `enabled: false` (or delete the entry) in `sources.yaml`; the next nightly
  removes derived pages; rewrite history on request with `git filter-repo` on the vault.
