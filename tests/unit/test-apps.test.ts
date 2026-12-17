/**
 * Microsoft's test apps (D134, M66, docs/specs/microsoft-test-apps.md section 5): the third snapshot kind `tests`.
 * Fixtures are tiny AL files in tests/fixtures/test-apps/; no network, no LLM.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { extractSource, loadParser, type AlObject } from "../../pipeline/code/extract.js";
import { codeExtracted, codeFetched, expandApps, readSnapshot, snapshotDir, testApps, type SourceCodeConfig, type TestsConfig } from "../../pipeline/code/job.js";
import { TESTS } from "../../pipeline/code/diff.js";
import { handlersOf, testRole } from "../../pipeline/render/test-role.js";
import { readJson } from "../../pipeline/lib/fsx.js";
import type { StageFn } from "../../pipeline/orchestrator/execute.js";

const FIX = resolve(import.meta.dirname, "../fixtures/test-apps");
const al = (type: string, id: number, name: string, extra = "") => `${type} ${id} "${name}"\n{\n${extra}\n}\n`;

test("1. expandApps: a * inside a segment matches the prefix, and only directories are returned", () => {
  const root = join(FIX, "expand-prefix");
  assert.deepEqual(expandApps(root, "Tests-*").map((a) => a.path), ["Tests-ERM", "Tests-SCM"], "two directories, sorted; the file Tests-readme.md and the folder Other are not apps");
  const bc = join(FIX, "bcapps");
  assert.deepEqual(expandApps(bc, "src/Layers/W1/Tests/*").map((a) => a.path), ["src/Layers/W1/Tests/ApplicationTestLibrary", "src/Layers/W1/Tests/ERM", "src/Layers/W1/Tests/SCM"],
    "InstallCodeunit.Codeunit.al and AppTests.code-workspace sit next to the folders and are not apps");
  // the existing shape keeps working: one * segment, a suffix after it, the folder name as the app
  assert.deepEqual(expandApps(bc, "src/Apps/W1/*/app"), [{ app: "Foo", path: "src/Apps/W1/Foo/app" }]);
});

test("2. app naming: the name in app.json, else the folder name", () => {
  const bc = join(FIX, "bcapps");
  const cfg: TestsConfig = { glob: "src/Layers/W1/Tests/*", apps: [{ path: "src/System Application/Test" }, { path: "src/System Application/Test Library" }] };
  assert.deepEqual(testApps(bc, cfg), [
    { app: "Application Test Library", path: "src/Layers/W1/Tests/ApplicationTestLibrary" }, // folder ApplicationTestLibrary, app.json "Application Test Library"
    { app: "Tests-ERM", path: "src/Layers/W1/Tests/ERM" }, // folder ERM, app.json "Tests-ERM"
    { app: "SCM", path: "src/Layers/W1/Tests/SCM" }, // no app.json: the folder name
    { app: "System Application Test", path: "src/System Application/Test" },
  ], "a configured app that does not exist in the checkout (Test Library here) is skipped, not an error");
  // the same app names come from a history layout where the folder is already called Tests-ERM
  assert.deepEqual(testApps(join(FIX, "expand-prefix"), { glob: "Tests-*", apps: [] }), [{ app: "Tests-ERM", path: "Tests-ERM" }, { app: "Tests-SCM", path: "Tests-SCM" }]);
});

const parser = await loadParser();
const obj = (src: string): AlObject => extractSource(parser, src, { version: "30", country: "tests", layer: "base", app: "x", file: "x.al" })[0];

test("3. testRole: test, runner, library or support", () => {
  assert.equal(testRole(obj(al("codeunit", 1, "A Test", "Subtype = Test;")), "Tests-ERM"), "test");
  assert.equal(testRole(obj(al("codeunit", 2, "a test", "Subtype = test;")), "Tests-ERM"), "test", "one codeunit of 1,625 spells it in lower case");
  assert.equal(testRole(obj(al("codeunit", 3, "Runner", "Subtype = TestRunner;")), "Tests-ERM"), "runner");
  assert.equal(testRole(obj(al("codeunit", 130509, "Library - Sales")), "Application Test Library"), "library");
  assert.equal(testRole(obj(al("codeunit", 4, "Anything")), "System Application Test Library"), "library", "a codeunit of a test-library app");
  assert.equal(testRole(obj(al("codeunit", 9, "Any Name")), "Tests-TestLibraries"), "library", "BCApps spells that app Tests-TestLibraries, with no space");
  assert.equal(testRole(obj(al("codeunit", 10, "Any Name")), "Business Foundation Test Libraries"), "library");
  assert.equal(testRole(obj(al("codeunit", 11, "Installer", "Subtype = Install;")), "Application Test Library"), "support", "Install and Upgrade codeunits are no library");
  assert.equal(testRole(obj(al("codeunit", 5, "Library - ERM")), "Tests-ERM"), "library", "a name that starts with Library, in any test app");
  assert.equal(testRole(obj(al("table", 6, "Library Setup")), "Application Test Library"), "support", "only codeunits are library");
  assert.equal(testRole(obj(al("table", 7, "ERM Test Setup")), "Tests-ERM"), "support");
  assert.equal(testRole(obj(al("codeunit", 8, "Foo")), "Tests-ERM"), "support", "a Normal codeunit named Foo in a test app");
});

test("4. handlersOf: split the HandlerFunctions argument, union several attributes, none gives []", () => {
  const o = obj(readFileSync(join(FIX, "bcapps/src/Layers/W1/Tests/ERM/ExternalDocNoTestsSales.Codeunit.al"), "utf8"));
  const by = (n: string) => o.procedures.find((p) => p.name === n)!;
  assert.deepEqual(handlersOf(by("ExternalDocNoNotificationForInvoice")), ["RecallNotificationHandler", "SendNotificationHandler"]);
  assert.deepEqual(handlersOf(by("ExternalDocNoNotificationForOrder")), ["RecallNotificationHandler", "SendNotificationHandler"], "two attributes on one procedure: the union");
  assert.deepEqual(handlersOf(by("PlainTest")), []);
});

// ---------------------------------------------------------------------------------------------- the job

const sh = (cwd: string, ...a: string[]) => execFileSync("git", a, { cwd, stdio: "pipe" });
function fixtureRepo(): string {
  const dir = mkdtempSync(join(tmpdir(), "bcobs-testapps-"));
  cpSync(join(FIX, "bcapps"), dir, { recursive: true });
  sh(dir, "init", "-q"); sh(dir, "add", "-A"); sh(dir, "-c", "user.name=t", "-c", "user.email=t@e", "commit", "-q", "-m", "x");
  return dir;
}
const TESTS_CFG: TestsConfig = { glob: "src/Layers/W1/Tests/*", apps: [{ path: "src/System Application/Test" }, { path: "src/System Application/Test Library" }] };
const cfg = (tests?: TestsConfig): SourceCodeConfig => ({
  w1: [{ app: "Base Application", path: "src/Layers/W1/BaseApp" }, { app: "System Application", path: "src/System Application/App" }],
  apps: "src/Apps/W1/*/app", country_app: "Base Application", countries: [], docs: false, ...(tests ? { tests } : {}),
});
const versions = (tests?: TestsConfig) => ({
  majors: { "29": { bcapps_branch: "releases/29.x", sandbox_branch: "w1-29", snapshot_source: "bcapps" } },
  repos: { bcapps: "https://github.com/microsoft/BCApps" }, code: { bcapps: cfg(tests) },
});
const item = { id: "code/bcapps/29", pillar: "code", source: "bcapps", tier: "official", title: "t", url: "u", state: "discovered", stages: {}, attempts: 0, meta: { major: "29" } } as any;
const run = (h: unknown) => (h as { run: StageFn }).run;

async function runJob(repo: string, tests?: TestsConfig) {
  const dataDir = join(mkdtempSync(join(tmpdir(), "bcobs-testdata-")), "data");
  const cacheDir = mkdtempSync(join(tmpdir(), "bcobs-cache-"));
  mkdirSync(join(cacheDir, "code"), { recursive: true });
  const checkouts: string[][] = [];
  const deps = { cacheDir, versions: versions(tests) as any, checkout: async (_u: string, _b: string, paths: string[], dir: string) => { checkouts.push(paths); execFileSync("ln", ["-s", repo, dir]); return "abc"; } };
  await run(codeFetched(deps))(item, { dataDir } as any);
  const r = await run(codeExtracted(deps))(item, { dataDir } as any);
  return { dataDir, checkouts, r: r as any };
}
const filesOf = (dir: string): Record<string, string> => Object.fromEntries(!existsSync(dir) ? [] : readdirSync(dir).sort().map((f) => [f, statSync(join(dir, f)).isFile() ? readFileSync(join(dir, f), "utf8") : "(dir)"]));

test("5. snapshot isolation: the tests snapshot is its own kind; w1 and apps are byte-identical with or without the tests config", async () => {
  const repo = fixtureRepo();
  const without = await runJob(repo);
  const withTests = await runJob(repo, TESTS_CFG);
  for (const part of ["w1", "apps"]) {
    assert.deepEqual(filesOf(snapshotDir(withTests.dataDir, "29", part)), filesOf(snapshotDir(without.dataDir, "29", part)), `${part} snapshot files unchanged`);
  }
  assert.ok(!existsSync(snapshotDir(without.dataDir, "29", TESTS)), "no tests key, no tests snapshot");
  assert.deepEqual(readdirSync(join(without.dataDir, "code", "29")).sort(), ["apps", "w1"]);
  assert.deepEqual(readdirSync(join(withTests.dataDir, "code", "29")).sort(), ["apps", "tests", "w1"]);

  const objs = readSnapshot(withTests.dataDir, "29", TESTS);
  assert.deepEqual(objs.map((o) => `${o.app}|${o.type}/${o.id}`).sort(), [
    "Application Test Library|codeunit/130509", "SCM|codeunit/137000", "System Application Test|codeunit/130100",
    "Tests-ERM|codeunit/132940", "Tests-ERM|codeunit/132941", "Tests-ERM|table/132942",
  ], "the loose InstallCodeunit.Codeunit.al is no app, and the first-party app's own test folder is not in scope");
  assert.ok(objs.every((o) => o.country === "tests" && o.layer === "base" && o.commit === null && o.build === null), "per-object commit and build live in the manifest");
  assert.ok(objs.every((o) => o.file.startsWith("src/") && !o.file.includes("/Apps/")), "file is the repo path, the link target");
  const m = readJson<any>(join(snapshotDir(withTests.dataDir, "29", TESTS), "manifest.json"));
  const w1m = readJson<any>(join(snapshotDir(withTests.dataDir, "29", "w1"), "manifest.json"));
  assert.deepEqual([m.country, m.layer, m.source, m.files, m.parse_errors, m.objects], ["tests", "base", "bcapps", 6, 0, 6]);
  assert.deepEqual([m.commit, m.build, m.branch, m.repo], [w1m.commit, w1m.build, w1m.branch, w1m.repo], "the tests snapshot records the commit it was read from, like w1");
  assert.deepEqual(m.apps, ["Application Test Library", "Tests-ERM", "SCM", "System Application Test"]);
  const proc = objs.find((o) => o.id === 132940)!.procedures.find((p) => p.name === "ExternalDocNoNotificationForInvoice")!;
  assert.deepEqual(proc.attributes.map((a) => a.name), ["Test", "HandlerFunctions"], "attributes are recorded; no body is");
  assert.equal(withTests.r.data.test_objects, 6);

  // the sparse checkout gets the test folders (and only those paths are new)
  const added = withTests.checkouts[0].filter((p) => !without.checkouts[0].includes(p)).sort();
  assert.deepEqual(added, ["src/Layers/W1/Tests/*", "src/System Application/Test", "src/System Application/Test Library"]);
});
