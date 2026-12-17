/**
 * Microsoft's test apps (D134, M66), phase 2: object pages, indexes and the site's gating.
 * docs/specs/microsoft-test-apps.md section 5, tests 6 to 12. Fixtures: tests/fixtures/test-apps/, no network, no LLM.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import matter from "gray-matter";
import { extractSource, loadParser, type AlObject } from "../../pipeline/code/extract.js";
import { writeSnapshot } from "../../pipeline/code/job.js";
import { refreshCodeDerived } from "../../pipeline/code/diff.js";
import { renderCodePages } from "../../pipeline/render/object.js";
import { objectPagesByKey, renderObjectsIndex } from "../../pipeline/render/objects-index.js";
import { renderSymbolsIndex } from "../../pipeline/render/symbols-index.js";
import { renderSourcesAndCoverage } from "../../pipeline/render/source.js";
import { buildGraph } from "../../pipeline/link/graph.js";
import { validateContent } from "../../pipeline/validate/content.js";
import { validate } from "../../pipeline/lib/schema.js";
import { countEntries, hasHtmlPage, isTestPage } from "../../site/src/lib/test-pages.js";

const FIX = resolve(import.meta.dirname, "../fixtures/test-apps/bcapps/src/Layers/W1/Tests");
const fx = (p: string) => readFileSync(join(FIX, p), "utf8");
const W1 = `codeunit 80 "Sales-Post"\n{\n    procedure Post()\n    begin\n    end;\n}\ntable 18 Customer\n{\n    fields { field(1; "No."; Code[20]) { } }\n}\n`;
const COLLISION = `codeunit 80 "Sales Post Tests"\n{\n    Subtype = Test;\n\n    [Test]\n    procedure PostIsFine()\n    begin\n    end;\n}\n`;
const ONLY28 = `codeunit 132999 "Only In 28 Tests"\n{\n    Subtype = Test;\n\n    [Test]\n    procedure OldTest()\n    begin\n    end;\n}\n`;
const BCAPPS = "https://github.com/microsoft/BCApps", MIRROR = "https://github.com/StefanMaron/MSDyn365BC.Sandbox.Code.History";

const parser = await loadParser();
const ex = (src: string, version: string, country: string, app: string, file: string): AlObject[] => extractSource(parser, src, { version, country, layer: "base", app, file, docs: false });
const man = (major: string, country: string, source: string, repo: string, commit: string, apps: string[]) => ({ major, country, layer: "base" as const, source, repo, branch: `b${major}`, commit, build: null, apps, files: 1, parse_errors: 0 });

/** W1 in BC28 and BC29; tests in BC29 (BCApps) and BC28 (the sandbox history). `withTests` false builds the same world without them. */
function world(withTests = true) {
  const root = mkdtempSync(join(tmpdir(), "bcobs-testpages-"));
  const dataDir = join(root, "data"), contentDir = join(root, "content");
  for (const m of ["28", "29"]) writeSnapshot(dataDir, ex(W1, m, "w1", "Base Application", "src/Layers/W1/BaseApp/SalesPost.Codeunit.al"), man(m, "w1", m === "28" ? "sandbox-history" : "bcapps", m === "28" ? MIRROR : BCAPPS, `w1c${m}`, ["Base Application"]));
  if (withTests) {
    const nameless = { ...ex(`codeunit 1 X { }\n`, "29", "tests", "Tests-Misc", "src/Layers/W1/Tests/Misc/dotnet.al")[0], type: "dotnet", id: null, name: "" } as AlObject;
    writeSnapshot(dataDir, [
      ...ex(fx("ERM/ExternalDocNoTestsSales.Codeunit.al"), "29", "tests", "Tests-ERM", "src/Layers/W1/Tests/ERM/ExternalDocNoTestsSales.Codeunit.al"),
      ...ex(fx("ApplicationTestLibrary/LibrarySales.Codeunit.al"), "29", "tests", "Application Test Library", "src/Layers/W1/Tests/ApplicationTestLibrary/LibrarySales.Codeunit.al"),
      ...ex(fx("ERM/ERMSetup.Table.al"), "29", "tests", "Tests-ERM", "src/Layers/W1/Tests/ERM/ERMSetup.Table.al"),
      ...ex(COLLISION, "29", "tests", "Tests-ERM", "src/Layers/W1/Tests/ERM/SalesPostTests.Codeunit.al"), nameless,
    ], man("29", "tests", "bcapps", BCAPPS, "c29t", ["Tests-ERM", "Application Test Library"]));
    writeSnapshot(dataDir, [
      ...ex(fx("ApplicationTestLibrary/LibrarySales.Codeunit.al"), "28", "tests", "Application Test Library", "Application Test Library/LibrarySales.Codeunit.al"),
      ...ex(ONLY28, "28", "tests", "Tests-ERM", "Tests-ERM/Only28.Codeunit.al"),
    ], man("28", "tests", "sandbox-history", MIRROR, "c28t", ["Application Test Library", "Tests-ERM"]));
  }
  refreshCodeDerived(dataDir, ["28", "29"]);
  const run = renderCodePages(dataDir, contentDir, new Date("2026-12-17T00:00:00Z")) as any;
  return { dataDir, contentDir, run };
}
const page = (contentDir: string, key: string) => matter(readFileSync(join(contentDir, "objects", `${key}.md`), "utf8"));
const proc = (o: AlObject, name: string) => o.procedures.find((p) => p.name === name)!;
const erm = ex(fx("ERM/ExternalDocNoTestsSales.Codeunit.al"), "29", "tests", "Tests-ERM", "x.al")[0];
const lib = ex(fx("ApplicationTestLibrary/LibrarySales.Codeunit.al"), "29", "tests", "Application Test Library", "x.al")[0];

test("6. collision: a test object whose type/id a W1 object has gets <type>/<id>-test and the run report names it; no collision keeps the key", () => {
  const { contentDir, run } = world();
  assert.deepEqual(run.test_collisions, ["codeunit/80"]);
  assert.equal(page(contentDir, "codeunit/80").data.title, 'Codeunit 80 "Sales-Post"', "the W1 page is untouched");
  assert.equal(page(contentDir, "codeunit/80").data.test_role, undefined);
  const t = page(contentDir, "codeunit/80-test").data;
  assert.deepEqual([t.id, t.title, t.test_role, t.object_id], ["object/codeunit/80-test", 'Codeunit 80 "Sales Post Tests"', "test", 80]);
  assert.ok(existsSync(join(contentDir, "objects/codeunit/132940.md")), "no collision: the plain key");
  assert.deepEqual([run.test_objects], [5], "132940, 130509, table 132942, 80-test, 132999");
  assert.ok(!existsSync(join(contentDir, "objects/dotnet")), "an object with neither an id nor a name has no page (D134 deviation)");
  const none = world(false);
  assert.equal(none.run.test_collisions, undefined, "no tests snapshot: nothing in the report");
});

test("7. page of a test codeunit: tests with line links and handlers, handler role, no product sections; a Library codeunit has the full signature", () => {
  const { contentDir } = world();
  const t = page(contentDir, "codeunit/132940");
  const url = (l: number) => `${BCAPPS}/blob/c29t/src/Layers/W1/Tests/ERM/ExternalDocNoTestsSales.Codeunit.al#L${l}`;
  assert.equal(t.data.test_role, "test");
  assert.equal(t.data.app, "Tests-ERM");
  assert.deepEqual(t.data.tags.includes("test code"), true);
  assert.deepEqual([t.data.present_in, t.data.counts.tests, t.data.counts.procedures], [["29"], 3, 6]);
  assert.match(t.content, /## Tests \(3\)\n\n\| Procedure \| Line \| Handlers \|\n\|---\|---\|---\|\n/);
  const inv = proc(erm, "ExternalDocNoNotificationForInvoice"), ord = proc(erm, "ExternalDocNoNotificationForOrder");
  assert.ok(t.content.includes(`| ExternalDocNoNotificationForInvoice | [${inv.line}](${url(inv.line)}) | RecallNotificationHandler, SendNotificationHandler |`), "line link and handlers from [HandlerFunctions]");
  assert.ok(t.content.includes(`| ExternalDocNoNotificationForOrder | [${ord.line}](${url(ord.line)}) | RecallNotificationHandler, SendNotificationHandler |`), "two [HandlerFunctions] attributes: the union");
  assert.match(t.content, /\| PlainTest \| \[\d+\]\(.*\) \| \|\n/);
  const snh = proc(erm, "SendNotificationHandler");
  assert.match(t.content, /## Other procedures \(3\)\n\n- [^\n]*Initialize[^\n]*/);
  assert.ok(t.content.includes(`SendNotificationHandler (handler, [line ${snh.line}](${url(snh.line)}))`), "a function named in a [HandlerFunctions] is a handler");
  assert.match(t.content, /TestPermissions \| Disabled/);
  assert.match(t.content, /\[source at c29t\]\(https:\/\/github\.com\/microsoft\/BCApps\/blob\/c29t\/src\/Layers\/W1\/Tests\/ERM\/ExternalDocNoTestsSales\.Codeunit\.al\)/);
  for (const absent of ["## Countries that replace it", "## Deprecations", "## Relations", "## Referenced by", "## Calls", "localization", "Localization", "## Recent changes"]) assert.ok(!t.content.includes(absent), `no ${absent}`);
  assert.doesNotMatch(t.content, /^\s*begin\s*$/m, "no body");
  assert.match(t.content, /Test code, not product code/);
  assert.match(t.content, /## Ask your agent\n\n[^\n]*structure and links[^\n]*bodies are on GitHub/s);

  const l = page(contentDir, "codeunit/130509");
  assert.equal(l.data.test_role, "library");
  const csh = proc(lib, "CreateSalesHeader");
  assert.ok(l.content.includes(`- \`CreateSalesHeader(var SalesHeader: Record "Sales Header"; DocumentType: Enum "Sales Document Type"; SellToCustomerNo: Code[20])\` ([line ${csh.line}](${BCAPPS}/blob/c29t/src/Layers/W1/Tests/ApplicationTestLibrary/LibrarySales.Codeunit.al#L${csh.line}))`), "full signature and the line link");
  assert.match(l.content, /Plus 1 local procedures\./);
  assert.equal(page(contentDir, "table/132942").data.test_role, "support");
});

test("8. BC28 links point at the community mirror and say so; BCApps snapshots link to microsoft/BCApps", () => {
  const { contentDir } = world();
  const old = page(contentDir, "codeunit/132999");
  assert.deepEqual([old.data.present_in, old.data.source_major], [["28"], "28"]);
  assert.ok(old.content.includes(`${MIRROR}/blob/c28t/Tests-ERM/Only28.Codeunit.al#L`), "line link into the mirror");
  assert.match(old.content, /community mirror of the Business Central sandbox code[^\n]*not Microsoft's repository/);
  const cur = page(contentDir, "codeunit/130509");
  assert.deepEqual(cur.data.present_in, ["28", "29"]);
  assert.ok(cur.content.includes(`${BCAPPS}/blob/c29t/`) && !cur.content.includes(MIRROR), "rendered from BC29, which is BCApps");
  assert.doesNotMatch(cur.content, /community mirror/);
});

test("9. schema: test_role takes four values; the content validator passes on test pages", () => {
  const { contentDir } = world();
  const fm = page(contentDir, "codeunit/132940").data;
  assert.ok(validate("frontmatter.object", fm).ok, JSON.stringify(validate("frontmatter.object", fm).errors));
  assert.ok(!validate("frontmatter.object", { ...fm, test_role: "fixture" }).ok, "a fifth value is rejected");
  for (const r of ["test", "runner", "library", "support"]) assert.ok(validate("frontmatter.object", { ...fm, test_role: r }).ok, r);
  assert.deepEqual(validateContent(contentDir).errors, []);
});

test("10. HTML gating: only library objects get an HTML page; every test object keeps its markdown twin", () => {
  for (const role of ["test", "runner", "support"]) assert.equal(hasHtmlPage({ test_role: role }), false, role);
  assert.equal(hasHtmlPage({ test_role: "library" }), true);
  assert.equal(hasHtmlPage({}), true, "a product object has none and keeps its page");
  assert.equal(isTestPage({ test_role: "library" }), true);
  const astro = readFileSync(resolve(import.meta.dirname, "../../site/src/pages/objects/[...id]/index.astro"), "utf8");
  const md = readFileSync(resolve(import.meta.dirname, "../../site/src/pages/objects/[...id].md.ts"), "utf8");
  assert.match(astro, /hasHtmlPage\(/, "getStaticPaths filters through the helper");
  assert.doesNotMatch(md, /hasHtmlPage|test_role/, "the twin route keeps all objects");
  assert.match(astro, /\{!isTestPage\(fm\) && <Neighbourhood/, "no galaxy ring on a test page");
});

test("11. symbol index: a Library procedure is a symbol, a [Test] procedure is not; objects.json keeps tests out", () => {
  const { dataDir, contentDir } = world();
  const pages = objectPagesByKey(contentDir);
  const o = renderObjectsIndex(contentDir, dataDir, pages);
  const rows = JSON.parse(readFileSync(join(dataDir, "index/objects.json"), "utf8")).rows as unknown[][];
  assert.deepEqual(rows.map((r) => r[0]).sort(), ["codeunit/80", "table/18"], "objects.json (atlas, finder, mentions) holds the W1 objects only");
  assert.equal(o.objects, 2);
  assert.equal(pages.pageOfKey.get("codeunit/80"), "codeunit/80", "the W1 key is not taken over by the -test page");
  const m = renderSymbolsIndex(contentDir, dataDir, pages, new Date("2026-12-17T00:00:00Z"));
  const procs = JSON.parse(readFileSync(join(dataDir, "index", m.kinds.procs.file!), "utf8")).rows as unknown[][];
  const names = procs.map((r) => `${r[0]}:${r[1]}`);
  assert.ok(names.includes("codeunit/130509:CreateSalesHeader"), "a global procedure of a library codeunit");
  assert.ok(!names.includes("codeunit/130509:Hidden"), "not a local one");
  assert.ok(!names.some((n) => n.startsWith("codeunit/132940:") || n.startsWith("codeunit/80-test:")), "no procedure of a test codeunit");
  assert.ok(names.includes("codeunit/80:Post"), "W1 rows unchanged");
  assert.equal(m.objects, 2, "the object count is the product's");
});

test("12. counts: the home counts, the coverage heatmap, the galaxy graph and the object lists do not see a test object", () => {
  const [a, b] = [world(false), world(true)];
  const cov = (w: ReturnType<typeof world>) => renderSourcesAndCoverage(w.contentDir, w.dataDir, new Date("2026-12-17T00:00:00Z")).coverage;
  assert.deepEqual(cov(b), cov(a), "coverage (the heatmap input) is the same with test pages");
  const ids = (w: ReturnType<typeof world>) => buildGraph(w.contentDir).nodes.map((n) => n.id).sort();
  assert.deepEqual(ids(b), ids(a), "no galaxy node for a test object");
  const entries = [{ data: {} }, { data: {} }, { data: { test_role: "test" } }, { data: { test_role: "library" } }];
  assert.equal(countEntries(entries), 2, "home, about and llms.txt count product objects");
  assert.equal(countEntries([{ data: { app: "x" } }]), 1);
  for (const f of ["pages/index.astro", "pages/llms.txt.ts", "pages/about/index.astro", "pages/about.md.ts", "pages/objects/index.astro", "pages/objects/[type]/index.astro", "pages/neighbourhood/index.astro"]) {
    assert.match(readFileSync(resolve(import.meta.dirname, "../../site/src", f), "utf8"), /countEntries|isTestPage|productObjects/, `${f} goes through the test-page helper`);
  }
});
