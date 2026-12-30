import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { ROOT } from "../../pipeline/lib/paths.js";

/** The jq filter of runner-health.yml, run with the real jq on made-up run lists: which problem it names, if any. */

const step = parse(readFileSync(join(ROOT, ".github/workflows/runner-health.yml"), "utf8")).jobs.health.steps[0];
interface Run { event: string; status: string; conclusion: string; createdAt: string; updatedAt: string; url: string }
const run = (url: string, createdAt: string, minutes: number, over: Partial<Run> = {}): Run => ({
  event: "schedule", status: "completed", conclusion: "success", createdAt: `2026-12-${createdAt}:00Z`,
  updatedAt: new Date(Date.parse(`2026-12-${createdAt}:00Z`) + minutes * 60_000).toISOString().replace(".000Z", "Z"), url, ...over,
});
const waiting = { status: "queued", conclusion: "" };
const problem = (now: string, runs: Run[]) =>
  execFileSync("jq", ["-r", "--argjson", "now", String(Date.parse(`2026-12-${now}:00Z`) / 1000), step.env.FILTER], { input: JSON.stringify(runs), encoding: "utf8" }).trim();

const good = run("good", "30T00:11", 64);

test("a good night is healthy, with or without the short runs after it", () => {
  assert.equal(problem("30T06:25", [good]), "");
  assert.equal(problem("30T18:26", [run("noop", "30T12:04", 1), run("noop", "30T06:15", 1), good]), "");
});

test("a failed night stays a problem after a scheduled run that stopped at once, a derive and a short manual run", () => {
  const failed = run("bad", "31T00:11", 30, { conclusion: "failure" });
  const after = [run("noop", "31T06:15", 1), run("derive", "31T08:28", 3, { event: "push" }), run("hand", "31T09:00", 4, { event: "workflow_dispatch" })];
  assert.equal(problem("31T06:25", [after[0], failed, good]), "The last nightly ended with 'failure': bad");
  assert.equal(problem("31T12:27", [...after, failed, good]), "The last nightly ended with 'failure': bad");
});

test("a full run by hand after a failed night is healthy again", () => {
  assert.equal(problem("31T12:27", [run("hand", "31T09:00", 30, { event: "workflow_dispatch" }), run("bad", "31T00:11", 30, { conclusion: "failure" })]), "");
});

test("a failed derive counts", () => {
  assert.match(problem("30T12:27", [run("derive", "30T08:28", 3, { event: "push", conclusion: "failure" }), good]), /'failure': derive/);
});

test("an offline runner: the oldest waiting run counts, not the newest", () => {
  const queue = [run("new", "31T06:15", 0, waiting), run("old", "31T00:11", 0, waiting), good];
  assert.match(problem("31T06:25", queue), /queued for 374 minutes.* old$/);
  assert.equal(problem("31T00:40", [run("old", "31T00:11", 0, waiting), good]), "");
});

test("a run that waits behind a busy one is no problem", () => {
  assert.equal(problem("31T02:00", [run("derive", "31T00:20", 0, { event: "push", ...waiting }), run("busy", "31T00:11", 0, { status: "in_progress", conclusion: "" }), good]), "");
});

test("no real nightly for more than 36 hours, whatever the short runs say", () => {
  assert.equal(problem("31T18:26", [run("noop", "31T18:01", 1), good]), "No successful nightly for 41 hours. Last one: good");
});
