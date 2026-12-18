import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { ROOT } from "../../pipeline/lib/paths.js";
import { openSpecs, parseSpecHead, type SpecHead } from "../../scripts/lib/spec-head.js";

/**
 * Spec frontmatter for the daily run (docs/specs/*.md, `scripts/daily-status.ts`): the probe reads a spec only through a
 * YAML block with `---` on line 1, needs `issue:` (a number) and reads `status:` by its first word. The human `Status:`
 * line in the body stays in step: draft <-> proposed, implemented <-> implemented. Specs without frontmatter (the
 * implemented ones) are left alone; the specs still open in docs/HANDOFF.md must have it.
 */

const STATUSES = ["draft", "approved", "in-progress", "implemented", "failed"];
const BODY_STATUS: Record<string, string> = { draft: "proposed", implemented: "implemented" };

/** What is wrong with a spec's head; empty when it is fine. A spec without frontmatter is only wrong when `required`. */
export function specHeadProblems(h: SpecHead, required: boolean): string[] {
  if (!h.frontmatter) return required ? ["no frontmatter: `---` must be line 1"] : [];
  const out: string[] = [];
  if (!h.issue || !/^\d+$/.test(h.issue)) out.push(`issue must be a number, got ${h.issue ?? "nothing"}`);
  if (!h.status || !STATUSES.includes(h.status)) out.push(`status must start with one of ${STATUSES.join(", ")}, got ${h.status ?? "nothing"}`);
  else if (BODY_STATUS[h.status] && h.bodyStatus !== BODY_STATUS[h.status]) out.push(`status ${h.status} but the body line says "Status: ${h.bodyStatus ?? "(none)"}", expected "${BODY_STATUS[h.status]}"`);
  return out;
}

const SPECS = join(ROOT, "docs/specs");

test("1: parseSpecHead reads issue and the first word of status, ignoring inline comments", () => {
  const h = parseSpecHead("---\nissue: 12\nstatus: draft   # waiting for waldo\n---\n\n# T\n\nStatus: proposed, 2026-10-15. Decision: D97.\n");
  assert.deepEqual(h, { frontmatter: true, issue: "12", status: "draft", bodyStatus: "proposed" });
  assert.equal(parseSpecHead("---\nissue: 3\nstatus: Implemented, 2026-10-15\n---\n# T\n").status, "implemented");
});

test("2: a file without `---` on line 1 has no frontmatter", () => {
  assert.equal(parseSpecHead("\n---\nissue: 1\nstatus: draft\n---\n").frontmatter, false);
  assert.equal(parseSpecHead("# T\n\nStatus: implemented, 2026-10-08.\n").frontmatter, false);
});

test("3: problems: missing or bad issue, unknown status, body line out of step", () => {
  const p = (t: string) => specHeadProblems(parseSpecHead(t), true);
  assert.deepEqual(p("---\nissue: 5\nstatus: draft\n---\n\nStatus: proposed, 2026-10-15.\n"), []);
  assert.deepEqual(p("---\nissue: 5\nstatus: implemented\n---\n\nStatus: implemented, 2026-10-15.\n"), []);
  assert.match(p("---\nstatus: draft\n---\n\nStatus: proposed.\n")[0], /issue must be a number/);
  assert.match(p("---\nissue: #5\nstatus: draft\n---\n\nStatus: proposed.\n")[0], /issue must be a number/);
  assert.match(p("---\nissue: 5\nstatus: ready\n---\n\nStatus: proposed.\n")[0], /status must start with/);
  assert.match(p("---\nissue: 5\nstatus: draft\n---\n\nStatus: implemented, 2026-10-15.\n")[0], /expected "proposed"/);
  assert.match(p("---\nissue: 5\nstatus: implemented\n---\n\nStatus: proposed, 2026-10-15.\n")[0], /expected "implemented"/);
  assert.match(p("---\nissue: 5\nstatus: draft\n---\n\nNo status line.\n")[0], /\(none\)/);
});

test("4: approved, in-progress and failed leave the body line alone (no body wording is tied to them)", () => {
  for (const s of ["approved", "in-progress", "failed"]) assert.deepEqual(specHeadProblems(parseSpecHead(`---\nissue: 5\nstatus: ${s}\n---\n\nStatus: proposed.\n`), true), [], s);
});

test("5: a spec without frontmatter is wrong only when it is required to have one", () => {
  const h = parseSpecHead("# T\n\nStatus: implemented, 2026-10-08.\n");
  assert.deepEqual(specHeadProblems(h, false), []);
  assert.deepEqual(specHeadProblems(h, true), ["no frontmatter: `---` must be line 1"]);
});

test("6: every committed spec that has frontmatter is valid", () => {
  const bad: string[] = [];
  for (const f of readdirSync(SPECS).filter((n) => n.endsWith(".md"))) {
    const problems = specHeadProblems(parseSpecHead(readFileSync(join(SPECS, f), "utf8")), false);
    if (problems.length) bad.push(`${f}: ${problems.join("; ")}`);
  }
  assert.deepEqual(bad, []);
});

test("7: every spec listed under 'Open specs, not yet implemented' in HANDOFF has frontmatter", () => {
  const listed = openSpecs(readFileSync(join(ROOT, "docs/HANDOFF.md"), "utf8"));
  // the entries are list items (`- **name** (...`): a pattern that misses that prefix lists nothing and checks nothing
  assert.deepEqual(openSpecs("## Open specs, not yet implemented\n\n- **A, D1** (`docs/specs/a-b.md`, M1, issue #1). Text.\n**B** (`docs/specs/c.md`)\n\n## Where things stand\n- **C** (`docs/specs/d.md`)\n"), ["docs/specs/a-b.md", "docs/specs/c.md"]);
  const bad: string[] = [];
  for (const path of listed) {
    const problems = specHeadProblems(parseSpecHead(readFileSync(join(ROOT, path), "utf8")), true);
    if (problems.length) bad.push(`${path}: ${problems.join("; ")}`);
  }
  assert.deepEqual(bad, []);
});

test("8: no League entry point is left: .league.json is gone, and the skills, AGENTS.md and CLAUDE.md do not name its markers", () => {
  // built from parts, so that this file never contains the markers as one string a grep would report
  const markers = ["JARVIS" + "_OPERATOR", "league" + "/", "spec" + "-approved", "docs" + "/built"];
  const files = [join(ROOT, "AGENTS.md"), join(ROOT, "CLAUDE.md")];
  const walk = (dir: string) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) walk(join(dir, e.name));
      else files.push(join(dir, e.name));
    }
  };
  walk(join(ROOT, ".claude/skills"));
  const bad: string[] = [];
  for (const f of files) {
    const text = readFileSync(f, "utf8");
    for (const m of markers) if (text.includes(m)) bad.push(`${relative(ROOT, f)}: ${m}`);
  }
  assert.deepEqual(bad, []);
  assert.equal(existsSync(join(ROOT, ".league.json")), false, ".league.json still exists");
});
