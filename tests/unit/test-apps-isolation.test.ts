/**
 * D134, phase 1: a `data/code/<major>/tests/` snapshot is not a country. Every reader that lists the folders under
 * data/code/<major>/ must skip it, or the next derive writes a "tests" country diff, a localization page and a
 * `tests` country in the docs join. A test object's own pages and index rows are tests/unit/test-apps-pages.test.ts;
 * here: the tests snapshot changes no product page, diff or localization.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { extractSource, loadParser } from "../../pipeline/code/extract.js";
import { writeSnapshot } from "../../pipeline/code/job.js";
import { refreshCodeDerived } from "../../pipeline/code/diff.js";
import { buildFileIndex } from "../../pipeline/code/files-index.js";
import { refreshDocsObjects } from "../../pipeline/code/docs-objects.js";
import { renderCodePages } from "../../pipeline/render/object.js";
import { readJson } from "../../pipeline/lib/fsx.js";

const man = (major: string, cc: string) => ({ major, country: cc, layer: "base" as const, source: "bcapps", repo: "https://github.com/microsoft/BCApps", branch: `releases/${major}.x`, commit: `c${major}${cc}`, build: null, apps: ["x"], files: 1, parse_errors: 0 });
const W1 = `table 18 Customer\n{\n    fields { field(1; "No."; Code[20]) { } }\n}\npage 118 "Customer List" { }\n`;
const TEST = `codeunit 132940 "Sales Tests"\n{\n    Subtype = Test;\n    [Test]\n    procedure A()\n    begin\n    end;\n}\n`;
// a test page whose id a Learn page "names" by ms.search.form (page 118_Primary): in the tests snapshot only
const TEST_PAGE = `page 132999 "Test Page" { }\n`;

async function world(withTests: boolean) {
  const root = mkdtempSync(join(tmpdir(), "bcobs-isol-"));
  const dataDir = join(root, "data"), contentDir = join(root, "content");
  const p = await loadParser();
  const ex = (src: string, cc: string, app: string) => extractSource(p, src, { version: "29", country: cc, layer: "base", app, file: `src/${app}/X.al` });
  for (const m of ["28", "29"]) writeSnapshot(dataDir, ex(W1, "w1", "Base Application").map((o) => ({ ...o, version: m })), man(m, "w1"));
  if (withTests) writeSnapshot(dataDir, [...ex(TEST, "tests", "Tests-ERM"), ...ex(TEST_PAGE, "tests", "Tests-ERM")], { ...man("29", "tests"), apps: ["Tests-ERM"] });
  return { dataDir, contentDir };
}
const tree = (dir: string, base = dir): string[] => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? tree(join(dir, e.name), base) : [join(dir, e.name).slice(base.length)])) : []).sort();

test("a tests snapshot is not a country: no country diff, no matrix, no localization page", async () => {
  const w = await world(true);
  const run = refreshCodeDerived(w.dataDir, ["28", "29"]);
  assert.equal(run.country_diffs, 0, "the tests folder is not diffed against W1");
  assert.ok(!existsSync(join(w.dataDir, "code/diffs/country/29-tests.json")));
  assert.ok(!existsSync(join(w.dataDir, "code/diffs/country/matrix.json")), "no country, no matrix");
  const r = renderCodePages(w.dataDir, w.contentDir, new Date("2026-12-17T00:00:00Z"));
  assert.deepEqual([r.localizations, r.own_objects ?? 0], [0, 0], "no localization page and no country-only object pages for tests");
  assert.ok(!existsSync(join(w.contentDir, "localizations/tests.md")));
});

test("with or without a tests snapshot the derived data, the product pages and the product file index are byte-identical", async () => {
  const [a, b] = [await world(false), await world(true)];
  refreshCodeDerived(a.dataDir, ["28", "29"]); refreshCodeDerived(b.dataDir, ["28", "29"]);
  renderCodePages(a.dataDir, a.contentDir, new Date("2026-12-17T00:00:00Z")); renderCodePages(b.dataDir, b.contentDir, new Date("2026-12-17T00:00:00Z"));
  const derived = (d: string) => tree(join(d, "code")).filter((f) => !f.includes("/tests/") && !f.startsWith("/29/tests"));
  assert.deepEqual(derived(b.dataDir), derived(a.dataDir), "same derived files");
  const testPages = ["/objects/codeunit/132940.md", "/objects/page/132999.md"];
  assert.deepEqual(tree(b.contentDir).filter((f) => !testPages.includes(f)), tree(a.contentDir), "same product pages; the two test pages are the only addition");
  assert.deepEqual(tree(b.contentDir).filter((f) => testPages.includes(f)), testPages);
  const fileIndex = (w: { dataDir: string }) => Object.fromEntries(Object.entries(buildFileIndex(w.dataDir, "29")!.files).filter(([, e]) => e.cc !== "tests"));
  assert.deepEqual(fileIndex(b), fileIndex(a), "the product part of the PR join index is the same; test files are entries of their own (cc tests)");
  assert.deepEqual(readJson<any>(join(b.dataDir, "code/deprecations/29.json")), readJson<any>(join(a.dataDir, "code/deprecations/29.json")));
});

test("the Learn join does not know a tests snapshot: a test page is neither joined nor given a `tests` country", async () => {
  const w = await world(true);
  const docs = [{ id: "docs/x.md", url: "https://learn/x", title: "X", meta: { search_form: [{ raw: "132999_Primary", id: 132999, kind: "Primary" }, { raw: "118_Primary", id: 118, kind: "Primary" }] } }] as any;
  refreshDocsObjects(w.dataDir, ["28", "29"], docs);
  const idx = readJson<any>(join(w.dataDir, "index/docs-objects.json"));
  const refs = idx.by_doc["docs/x.md"] as { key: string; countries: string[] }[];
  assert.deepEqual(refs.find((r) => r.key === "page/118")!.countries, ["w1"], "a W1 page keeps its countries");
  assert.deepEqual(refs.find((r) => r.key === "page/132999")!.countries, [], "page 132999 exists in no W1 snapshot: the join does not count the tests snapshot");
  assert.deepEqual(readJson<any>(join(w.dataDir, "code/drift.json")).missing.map((m: any) => m.key), ["page/132999"]);
});
