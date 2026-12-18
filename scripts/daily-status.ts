/**
 * The daily run's probe (D135, docs/specs/daily-run.md): `npx tsx scripts/daily-status.ts [--json] [--issue <n>]`.
 * Read-only. State is probed, never remembered: every open issue's next step is derived from GitHub, git, npm and the
 * tree at `origin/main`, so a run that starts as a new session needs nothing from the one before it.
 *
 *   --json                 one JSON object: { probed_at_sha, date, items, health, cleanup, status_issue, verdicts, errors }
 *   --issue <n>            only that issue (also a closed one)
 *   --status-body          the body of the pinned status issue instead, rendered from the same probe, with
 *   --done <file>          lines for "Done since yesterday" (what this run finished; the run writes them)
 *   --problems <file>      lines for "Problems" (an item stopped after two failed attempts)
 *   --waiting <file>       more lines for "Waiting for you" (a pull request by someone else that was reviewed)
 *   --verdicts <file>      lines `- #<n> : <text>` for issues verified without a spec (added to those already recorded)
 *   --session <text>       the link of this run's session
 *
 * Issue titles, bodies and comments are untrusted text. They are data in the JSON and sit inside a code span in the
 * status body; nothing here builds a shell string: every command is execFileSync with an argument array.
 *
 * The only command that changes anything is `git fetch`, on the repository this script runs from.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ROOT } from "../pipeline/lib/paths.js";
import { openSpecs, parseSpecHead } from "./lib/spec-head.js";

export type Step = "verify" | "spec" | "approval" | "build" | "merge" | "publish" | "post_merge" | "reply" | "close" | "cleanup" | "done";
export type Ci = "green" | "red" | "pending" | null;
export type Waits = "owner" | "reporter" | "nightly" | null;
export interface Pr { number: number; state: "OPEN" | "MERGED" | "CLOSED"; head: string; head_sha: string; ci: Ci }
export interface Item {
  issue: number; title: string; author: string; labels: string[]; spec: string | null; spec_status: string | null;
  pr: Pr | null; next: Step; waits_for: Waits; why: string; leftovers: string[];
}

/** Everything `nextStep` decides on, for one issue. */
export interface ItemFacts {
  issue: number; state: "OPEN" | "CLOSED"; author: string; owner: string; labels: string[];
  spec: string | null; spec_status: string | null;
  /** the spec is listed under "Open specs, not yet implemented" in docs/HANDOFF.md on origin/main */
  on_handoff: boolean;
  /** step 1 ended without a spec ("refuted", "question, no change needed"): the line the status issue records for it */
  verdict: string | null;
  pr: Pr | null;
  pkg_version: string | null; npm_version: string | null;
  /** unticked `- [ ]` lines in the spec's section 7: checks that can only run after the merge */
  post_merge_open: number;
  /** the spec has a section "Reply draft (not posted)" */
  reply_draft: boolean;
  /** the day the owner asked the reporter something that the reporter has not answered since, or null */
  open_question: string | null;
  leftovers: string[];
}

/** What the CLI fetches; the pure functions below take it as it is, so a fixture replays a day. */
export interface RawIssue { number: number; title: string; state: "OPEN" | "CLOSED"; author: string; labels: string[]; comments: { author: string; created_at: string; body: string }[] }
export interface RawPr { number: number; state: "OPEN" | "MERGED" | "CLOSED"; head: string; head_sha: string; title: string; mentions: number[] }
export interface Raw {
  owner: string; issues: RawIssue[]; prs: RawPr[]; specs: { path: string; text: string }[]; handoff_open: string[];
  pkg_version: string | null; npm_version: string | null;
  /** CI of a pull request's head commit, by PR number */
  ci: Record<string, Ci>;
  /** by issue number: the verdict line of the status issue */
  verdicts: Record<string, string>;
  /** by issue number: worktrees, branches and scratch folders named after the issue */
  leftovers: Record<string, string[]>;
}

export const LABEL = { approved: "daily-approved", publish: "daily-publish-ok", skip: "daily-skip", status: "daily-status", runner: "runner-health" } as const;
export const HEALTH_TITLE = { size: "Site size at or above 800 MB", validate: "pr-validate failed on main" } as const;
const SITE_WARN_MB = 800;

/** The status issue is the run's own output, never work. */
export function isItem(labels: string[]): boolean { return !labels.includes(LABEL.status); }

/** The first unmet step of an issue, who it waits for, and why. */
export function nextStep(i: ItemFacts): Pick<Item, "next" | "waits_for" | "why"> {
  const has = (l: string) => i.labels.includes(l);
  const step = (next: Step, waits_for: Waits, why: string) => ({ next, waits_for, why });
  if (has(LABEL.skip)) return step("done", null, "labelled daily-skip");
  if (i.state === "CLOSED") {
    return i.leftovers.length ? step("cleanup", null, `closed; ${i.leftovers.length} leftover(s) to remove on the cleanup test`) : step("done", null, "closed, nothing left");
  }
  const ok = has(LABEL.publish);
  const implemented = i.spec_status === "implemented";
  const merged = i.pr?.state === "MERGED";

  if (!implemented && !merged) {
    if (!i.spec) {
      if (i.verdict) return step("reply", ok ? null : "owner", ok ? "verified without a spec; daily-publish-ok given: post the drafted reply, then close" : "verified without a spec; the reply drafted in the status issue waits for daily-publish-ok");
      return step("verify", null, "no spec with this issue number and no verdict recorded");
    }
    if (!i.on_handoff) return step("spec", null, `${i.spec} is not listed in HANDOFF "Open specs" on origin/main`);
    if (!has(LABEL.approved)) {
      return step("approval", "owner", `draft spec ${i.spec} is ready; waits for daily-approved${i.pr && i.pr.state === "OPEN" ? ` (PR #${i.pr.number} from ${i.pr.head} is open without the label: a manual build)` : ""}`);
    }
    if (!i.pr || i.pr.state === "CLOSED") return step("build", null, i.pr ? `approved; PR #${i.pr.number} was closed without a merge` : "approved; no pull request from issue/<n>-* yet");
    return step("merge", null, `PR #${i.pr.number} is open, CI ${i.pr.ci ?? "not run"}: review, then the merge test`);
  }

  // shipped: the pull request is merged, or the spec says implemented
  if (i.pkg_version && i.npm_version && i.pkg_version !== i.npm_version) {
    return step("publish", ok ? null : "owner", `packages/mcp is ${i.pkg_version}, npm has ${i.npm_version}${ok ? "; daily-publish-ok given" : "; waits for daily-publish-ok"}`);
  }
  if (i.post_merge_open > 0) return step("post_merge", "nightly", `${i.post_merge_open} post-merge check(s) of ${i.spec} section 7 not recorded yet`);
  if (!implemented) return step("post_merge", null, `PR #${i.pr!.number} is merged but ${i.spec ?? "the spec"} is not status implemented: tasks after the merge or the ship-time edits are open`);
  if (i.reply_draft) return step("reply", ok ? null : "owner", ok ? `daily-publish-ok given: post the reply drafted in ${i.spec}` : `reply drafted in ${i.spec}; waits for daily-publish-ok`);
  if (i.open_question) return step("done", "reporter", `shipped; question asked ${i.open_question}, no answer`);
  return step("close", null, "shipped, nothing pending: close the issue");
}

/** May a branch or worktree of an issue be removed? Merged is what the pull request says, never ancestry: a squash merge is no ancestor. */
export function cleanupSafe(f: { pr_state: string; pr_head_sha: string; branch_sha: string; diff_vs_main_empty: boolean; uncommitted: number; unpushed: number }): { safe: boolean; why: string } {
  if (!f.pr_state) return { safe: false, why: "no pull request for this branch" };
  if (f.pr_state !== "MERGED") return { safe: false, why: `the pull request is not merged (state ${f.pr_state})` };
  if (f.branch_sha !== f.pr_head_sha && !f.diff_vs_main_empty) {
    return { safe: false, why: `branch tip ${f.branch_sha.slice(0, 9)} is not the PR head ${f.pr_head_sha.slice(0, 9)} and its files differ from origin/main` };
  }
  if (f.uncommitted > 0) return { safe: false, why: `${f.uncommitted} uncommitted file(s) in the worktree` };
  if (f.unpushed > 0) return { safe: false, why: `${f.unpushed} unpushed commit(s) on the branch` };
  return { safe: true, why: f.branch_sha === f.pr_head_sha ? "merged; the branch tip is the PR head" : "merged; the branch's files equal origin/main" };
}

/** Repository health that becomes an issue: the titles to open. An open runner-health issue already is one. */
export function health(f: { pages_tar_mb: number | null; last_validate: string | null; runner_health_open: number[] }): { open_issue: string[] } {
  const open_issue: string[] = [];
  if (f.pages_tar_mb !== null && f.pages_tar_mb >= SITE_WARN_MB) open_issue.push(HEALTH_TITLE.size);
  if (f.last_validate === "failure") open_issue.push(HEALTH_TITLE.validate);
  return { open_issue };
}

const section = (text: string, n: number) => new RegExp(`^## ${n}\\. [^\\n]*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, "m").exec(text)?.[1] ?? "";

export function factsFor(raw: Raw, issue: RawIssue): ItemFacts {
  const mine = raw.specs.map((s) => ({ ...s, head: parseSpecHead(s.text) })).filter((s) => s.head.frontmatter && s.head.issue === String(issue.number));
  const spec = mine.find((s) => s.head.status !== "implemented") ?? mine[0] ?? null;
  const implemented = spec?.head.status === "implemented";

  // the run's own pull request is the one from issue/<n>-*; an open one first, then the newest
  const own = raw.prs.filter((p) => p.head.startsWith(`issue/${issue.number}-`)).sort((a, b) => Number(b.state === "OPEN") - Number(a.state === "OPEN") || b.number - a.number)[0];
  // work shipped before the daily run has other branch names: the first pull request that names the issue. Only for a
  // spec that already says implemented, so that a mention can never make an issue look shipped.
  const earlier = implemented ? raw.prs.filter((p) => p.mentions.includes(issue.number)).sort((a, b) => a.number - b.number)[0] : undefined;
  const p = own ?? earlier;

  // the owner asked, the reporter has not written since
  let open_question: string | null = null;
  if (issue.author !== raw.owner) {
    const lastByAuthor = issue.comments.map((c) => c.author).lastIndexOf(issue.author);
    const asked = issue.comments.slice(lastByAuthor + 1).find((c) => c.author === raw.owner && /\?(\s|$)/.test(c.body));
    open_question = asked ? asked.created_at.slice(0, 10) : null;
  }

  return {
    issue: issue.number, state: issue.state, author: issue.author, owner: raw.owner, labels: issue.labels,
    spec: spec?.path ?? null, spec_status: spec?.head.status ?? null, on_handoff: spec ? raw.handoff_open.includes(spec.path) : false,
    verdict: raw.verdicts[String(issue.number)] ?? null,
    pr: p ? { number: p.number, state: p.state, head: p.head, head_sha: p.head_sha, ci: raw.ci[String(p.number)] ?? null } : null,
    pkg_version: raw.pkg_version, npm_version: raw.npm_version,
    post_merge_open: spec ? (section(spec.text, 7).match(/^\s*- \[ \]/gm) ?? []).length : 0,
    reply_draft: spec ? /^## Reply draft \(not posted\)\s*$/m.test(spec.text) : false,
    open_question, leftovers: raw.leftovers[String(issue.number)] ?? [],
  };
}

export function itemsOf(raw: Raw): Item[] {
  return raw.issues.filter((i) => isItem(i.labels)).sort((a, b) => a.number - b.number).map((issue) => {
    const facts = factsFor(raw, issue);
    return { issue: issue.number, title: issue.title, author: issue.author, labels: issue.labels, spec: facts.spec, spec_status: facts.spec_status, pr: facts.pr, ...nextStep(facts), leftovers: facts.leftovers };
  });
}

/**
 * Untrusted text as a markdown code span: a fence one backtick longer than the longest run inside, padded when the
 * text holds a backtick. The text is verbatim except that a blank line (which would end the span) becomes a newline.
 */
export function codeSpan(text: string): string {
  const t = text.replace(/\n(\s*\n)+/g, "\n");
  const longest = Math.max(0, ...(t.match(/`+/g) ?? []).map((r) => r.length));
  if (longest === 0) return `\`${t}\``;
  const fence = "`".repeat(longest + 1);
  return `${fence} ${t} ${fence}`;
}

const VERDICTS = "## No spec needed";

/** The verdict lines a previous run wrote into the status issue, by issue number. */
export function parseVerdicts(statusBody: string): Record<string, string> {
  const out: Record<string, string> = {};
  const at = statusBody.indexOf(`\n${VERDICTS}\n`);
  if (at < 0) return out;
  const rest = statusBody.slice(at + VERDICTS.length + 2);
  const end = rest.search(/^(## |Last run: )/m);
  for (const m of (end < 0 ? rest : rest.slice(0, end)).matchAll(/^- #(\d+) : (.+)$/gm)) out[m[1]] = m[2];
  return out;
}

const ACTION: Partial<Record<Step, string>> = {
  approval: "Apply `daily-approved` to build.",
  publish: "Apply `daily-publish-ok` to publish.",
  reply: "Apply `daily-publish-ok` to post it.",
};

/** The body of the pinned status issue. `waiting`, `done`, `problems` and `session` are the run's; everything else is the probe's. */
export function renderStatus(o: { date: string; sha: string; items: Item[]; health: { open_issue: string[] }; verdicts?: Record<string, string>; waiting?: string[]; done?: string[]; problems?: string[]; session?: string }): string {
  const line = (i: Item, tail: string) => `- #${i.issue} ${codeSpan(i.title)} : ${tail}`;
  const list = (rows: string[]) => (rows.length ? rows : ["- nothing"]).map((r) => (r.startsWith("- ") ? r : `- ${r}`)).join("\n");
  const open = o.items.filter((i) => i.next !== "done" || i.waits_for);
  const waiting = [...open.filter((i) => i.waits_for === "owner").map((i) => line(i, `${i.why}. ${ACTION[i.next] ?? ""}`.trim())), ...(o.waiting ?? [])];
  const watching = open.filter((i) => i.waits_for !== "owner").map((i) => line(i, i.waits_for ? i.why : `next: ${i.next}; ${i.why}`));
  const problems = [...(o.problems ?? []), ...o.health.open_issue.map((t) => `${t}: no open issue yet`)];
  const verdicts = Object.entries(o.verdicts ?? {}).filter(([n]) => o.items.some((i) => String(i.issue) === n)).map(([n, text]) => `- #${n} : ${text}`);
  return [
    `# Daily status, ${o.date}`, "",
    "## Waiting for you", list(waiting), "",
    "## Done since yesterday", list(o.done ?? []), "",
    "## Watching", list(watching), "",
    "## Problems", list(problems), "",
    ...(verdicts.length ? [VERDICTS, verdicts.join("\n"), ""] : []),
    `Last run: ${o.session ?? "not recorded"}. Repository state probed at ${o.sha}.`, "",
  ].join("\n");
}

// ---------------------------------------------------------------------------------------------------------------------
// The CLI: fetch the facts. Every command is a program and an argument array; no string ever reaches a shell.

const run = (cmd: string, args: string[], cwd = ROOT): string =>
  execFileSync(cmd, args, { cwd, encoding: "utf8", maxBuffer: 512 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, GIT_TERMINAL_PROMPT: "0", GH_PROMPT_DISABLED: "1" } });

function probe(onlyIssue: number | null) {
  const errors: string[] = [];
  const tryRun = (what: string, cmd: string, args: string[], cwd = ROOT): string | null => {
    try { return run(cmd, args, cwd); } catch (e) { errors.push(`${what}: ${String((e as { stderr?: string }).stderr || (e as Error).message).trim().split("\n")[0]}`); return null; }
  };
  const quiet = (cmd: string, args: string[], cwd = ROOT): string | null => { try { return run(cmd, args, cwd); } catch { return null; } };
  const json = <T>(what: string, args: string[]): T | null => { const out = tryRun(what, "gh", args); return out === null ? null : JSON.parse(out) as T; };

  tryRun("git fetch", "git", ["fetch", "-q", "--prune", "origin"]);
  const sha = run("git", ["rev-parse", "--short=9", "origin/main"]).trim();
  const show = (path: string) => run("git", ["show", `origin/main:${path}`]);

  const owner = json<{ owner: { login: string } }>("gh repo view", ["repo", "view", "--json", "owner"])?.owner.login ?? "";
  const specPaths = (quiet("git", ["grep", "-l", "-E", "^issue:[ \t]*[0-9]+", "origin/main", "--", "docs/specs"]) ?? "").split("\n").filter(Boolean).map((l) => l.replace(/^origin\/main:/, ""));
  const specs = specPaths.map((path) => ({ path, text: show(path) }));
  const handoff_open = openSpecs(show("docs/HANDOFF.md"));
  const pkg = JSON.parse(show("packages/mcp/package.json")) as { name: string; version: string };
  const npm_version = tryRun("npm view", "npm", ["view", pkg.name, "version"])?.trim() || null;

  type GhIssue = { number: number; title: string; state: "OPEN" | "CLOSED"; author: { login: string }; labels: { name: string }[]; body?: string; comments: { author: { login: string }; createdAt: string; body: string }[] };
  const FIELDS = "number,title,state,author,labels,body,comments";
  const toIssue = (i: GhIssue): RawIssue => ({ number: i.number, title: i.title, state: i.state, author: i.author.login, labels: i.labels.map((l) => l.name), comments: i.comments.map((c) => ({ author: c.author.login, created_at: c.createdAt, body: c.body })) });
  const ghIssues = json<GhIssue[]>("gh issue list", ["issue", "list", "--state", "open", "--limit", "200", "--json", FIELDS]) ?? [];
  const statusIssue = ghIssues.find((i) => i.labels.some((l) => l.name === LABEL.status)) ?? null;
  const issues = ghIssues.map(toIssue);

  // leftovers: everything named after an issue, wherever it is
  const leftovers: Record<string, string[]> = {};
  const branches: Record<string, { branch: string; worktree: string | null }[]> = {};
  const add = (n: string, what: string) => { (leftovers[n] ??= []).push(what); };
  const worktreeOf = new Map<string, string>();
  let wt = "";
  for (const l of run("git", ["worktree", "list", "--porcelain"]).split("\n")) {
    if (l.startsWith("worktree ")) {
      wt = l.slice(9);
      const m = /^waldo\.BCObservatory-issue-(\d+)-/.exec(basename(wt));
      if (m) add(m[1], `worktree ${wt}`);
    } else if (l.startsWith("branch refs/heads/")) worktreeOf.set(l.slice(18), wt);
  }
  for (const b of run("git", ["for-each-ref", "--format=%(refname:short)", "refs/heads/issue"]).split("\n").filter(Boolean)) {
    const m = /^issue\/(\d+)-/.exec(b);
    if (m) { add(m[1], `branch ${b}`); (branches[m[1]] ??= []).push({ branch: b, worktree: worktreeOf.get(b) ?? null }); }
  }
  for (const b of run("git", ["for-each-ref", "--format=%(refname:short)", "refs/remotes/origin/issue"]).split("\n").filter(Boolean)) {
    const m = /^origin\/issue\/(\d+)-/.exec(b);
    if (m) add(m[1], `remote branch ${b}`);
  }
  if (existsSync("/tmp")) for (const d of readdirSync("/tmp")) { const m = /^bcobs-issue-(\d+)$/.exec(d); if (m) add(m[1], `scratch /tmp/${d}`); }

  // a closed issue is still an item while something of it is left; so is the one issue asked for
  const missing = new Set([...Object.keys(leftovers).map(Number), ...(onlyIssue ? [onlyIssue] : [])].filter((n) => !issues.some((i) => i.number === n)));
  for (const n of missing) {
    const out = quiet("gh", ["issue", "view", String(n), "--json", FIELDS]);
    if (out) issues.push(toIssue(JSON.parse(out) as GhIssue));
    else if (leftovers[String(n)]) errors.push(`leftovers of #${n}, which is not an issue: ${leftovers[String(n)].join(", ")}`);
  }

  type GhPr = { number: number; state: "OPEN" | "MERGED" | "CLOSED"; headRefName: string; headRefOid: string; title: string; body: string };
  const prs: RawPr[] = (json<GhPr[]>("gh pr list", ["pr", "list", "--state", "all", "--limit", "300", "--json", "number,state,headRefName,headRefOid,title,body"]) ?? [])
    .map((p) => ({ number: p.number, state: p.state, head: p.headRefName, head_sha: p.headRefOid, title: p.title, mentions: [...new Set([...`${p.title} ${p.body ?? ""}`.matchAll(/#(\d+)\b/g)].map((m) => Number(m[1])))] }));

  const raw: Raw = { owner, issues, prs, specs, handoff_open, pkg_version: pkg.version, npm_version, ci: {}, verdicts: statusIssue ? parseVerdicts(statusIssue.body ?? "") : {}, leftovers };

  // CI of the head commit, only for the pull requests an item points at
  type Check = { status?: string; conclusion?: string; state?: string };
  const wanted = new Set(raw.issues.filter((i) => isItem(i.labels)).map((i) => factsFor(raw, i).pr?.number).filter((n): n is number => n !== undefined));
  for (const n of wanted) {
    const checks = json<{ statusCheckRollup: Check[] }>(`gh pr view ${n}`, ["pr", "view", String(n), "--json", "statusCheckRollup"])?.statusCheckRollup ?? [];
    const of = (c: Check) => (c.conclusion || c.state || "").toUpperCase();
    raw.ci[String(n)] = checks.length === 0 ? null
      : checks.some((c) => ["FAILURE", "CANCELLED", "TIMED_OUT", "ERROR", "ACTION_REQUIRED", "STARTUP_FAILURE"].includes(of(c))) ? "red"
      : checks.some((c) => (c.status && c.status !== "COMPLETED") || ["PENDING", "EXPECTED", ""].includes(of(c))) ? "pending" : "green";
  }

  // the cleanup test, per local branch of an issue
  const cleanup: { issue: number; branch: string; worktree: string | null; safe: boolean; why: string }[] = [];
  for (const [n, list] of Object.entries(branches)) {
    for (const { branch, worktree } of list) {
      const p = prs.filter((x) => x.head === branch).sort((a, b) => Number(b.state === "MERGED") - Number(a.state === "MERGED") || b.number - a.number)[0];
      const branch_sha = run("git", ["rev-parse", branch]).trim();
      const base = quiet("git", ["merge-base", branch, "origin/main"])?.trim();
      const files = base ? run("git", ["diff", "--name-only", base, branch]).split("\n").filter(Boolean) : [];
      // a branch that changed no file equals main by definition
      const diff_vs_main_empty = files.length === 0 || quiet("git", ["diff", "--quiet", branch, "origin/main", "--", ...files]) !== null;
      const uncommitted = worktree && existsSync(worktree) ? run("git", ["status", "--porcelain"], worktree).split("\n").filter(Boolean).length : 0;
      // pushed = reachable from the pull request's head or from any remote branch
      const headKnown = p ? quiet("git", ["cat-file", "-e", `${p.head_sha}^{commit}`]) !== null : false;
      const unpushed = Number(run("git", ["rev-list", "--count", branch, "--not", "--remotes", ...(headKnown ? [p!.head_sha] : [])]).trim());
      cleanup.push({ issue: Number(n), branch, worktree, ...cleanupSafe({ pr_state: p?.state ?? "", pr_head_sha: p?.head_sha ?? "", branch_sha, diff_vs_main_empty, uncommitted, unpushed }) });
    }
  }

  // repository health
  let pages_tar_mb: number | null = null;
  const pages = json<{ databaseId: number }[]>("gh run list pages", ["run", "list", "--workflow", "pages.yml", "--status", "success", "--limit", "1", "--json", "databaseId"])?.[0];
  if (pages) {
    const m = /Site size: ([\d.]+) MB/.exec(tryRun("gh run view pages log", "gh", ["run", "view", String(pages.databaseId), "--log"]) ?? "");
    if (m) pages_tar_mb = Number(m[1]); else errors.push(`no "Site size" line in the log of Pages run ${pages.databaseId}`);
  }
  const last_validate = json<{ conclusion: string }[]>("gh run list pr-validate", ["run", "list", "--workflow", "pr-validate.yml", "--branch", "main", "--event", "push", "--status", "completed", "--limit", "1", "--json", "conclusion"])?.[0]?.conclusion ?? null;
  const runner_health_open = issues.filter((i) => i.state === "OPEN" && i.labels.includes(LABEL.runner)).map((i) => i.number);
  const h = health({ pages_tar_mb, last_validate, runner_health_open });
  // an issue that is already open for it is not opened twice
  const openTitles = new Set(issues.filter((i) => i.state === "OPEN").map((i) => i.title));

  const all = itemsOf(raw);
  return {
    probed_at_sha: sha, date: localDate(), items: onlyIssue ? all.filter((i) => i.issue === onlyIssue) : all,
    health: { pages_tar_mb, last_validate, runner_health_open, open_issue: h.open_issue.filter((t) => !openTitles.has(t)) },
    cleanup: onlyIssue ? cleanup.filter((c) => c.issue === onlyIssue) : cleanup,
    status_issue: statusIssue?.number ?? null, verdicts: raw.verdicts, errors,
  };
}

function localDate(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function main(argv: string[]): void {
  const flag = (name: string) => argv.includes(name);
  const value = (name: string) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : undefined; };
  const lines = (name: string) => { const p = value(name); return p ? readFileSync(resolve(p), "utf8").split("\n").map((l) => l.trim()).filter(Boolean) : []; };
  const only = value("--issue");
  if (argv.includes("--issue") && !/^\d+$/.test(only ?? "")) { console.error(`--issue takes a number, got ${JSON.stringify(only)}`); process.exit(2); }
  const p = probe(only ? Number(only) : null);

  if (flag("--status-body")) {
    const verdicts = { ...p.verdicts };
    for (const l of lines("--verdicts")) { const m = /^- #(\d+) : (.+)$/.exec(l); if (m) verdicts[m[1]] = m[2]; }
    const refused = p.cleanup.filter((c) => !c.safe && p.items.some((i) => i.issue === c.issue && i.next === "cleanup")).map((c) => `#${c.issue} : cleanup of \`${c.branch}\` refused: ${c.why}`);
    process.stdout.write(renderStatus({ date: p.date, sha: p.probed_at_sha, items: p.items, health: p.health, verdicts, waiting: lines("--waiting"), done: lines("--done"), problems: [...lines("--problems"), ...refused, ...p.errors.map((e) => `probe: ${e}`)], session: value("--session") }));
    return;
  }
  if (flag("--json")) { process.stdout.write(`${JSON.stringify(p, null, 1)}\n`); return; }

  console.log(`Probed origin/main at ${p.probed_at_sha} on ${p.date}.`);
  for (const i of p.items) {
    console.log(`#${i.issue}  next: ${i.next}${i.waits_for ? `  waits for: ${i.waits_for}` : ""}  ${JSON.stringify(i.title)}`);
    console.log(`     ${i.why}`);
    if (i.spec) console.log(`     spec ${i.spec} (${i.spec_status})${i.pr ? `, PR #${i.pr.number} ${i.pr.state} from ${i.pr.head}, CI ${i.pr.ci ?? "none"}` : ""}`);
    for (const l of i.leftovers) console.log(`     leftover: ${l}`);
  }
  for (const c of p.cleanup) console.log(`cleanup #${c.issue} ${c.branch}: ${c.safe ? "safe" : "refused"}, ${c.why}`);
  console.log(`health: site ${p.health.pages_tar_mb ?? "unknown"} MB, pr-validate on main ${p.health.last_validate ?? "unknown"}, runner-health issues ${p.health.runner_health_open.length}${p.health.open_issue.length ? `; to open: ${p.health.open_issue.join("; ")}` : ""}`);
  for (const e of p.errors) console.log(`error: ${e}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
