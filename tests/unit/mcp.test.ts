import { test } from "node:test";
import assert from "node:assert/strict";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { writeJson, writeText } from "../../pipeline/lib/fsx.js";
import { ROOT } from "../../pipeline/lib/paths.js";
import { renderSearchIndex } from "../../pipeline/render/search.js";
import { ASKS, ATLAS_URL, CHECK_ASK, COPILOT_PLUGIN_CMD, LEARN_URL, MARKETPLACE_URL, MCPB_URL, NODE_REQUIREMENT, PLUGIN_CMD, PLUGIN_CMD_SPARSE, PLUGIN_INSTALL_CMD, PLUGIN_SERVERS, SERVER_CMD, SKILLS, TOOLS, VSCODE_PLUGIN, installGuide, installSteps, installTabs, mcpMarkdown, nodeMajor } from "../../site/src/lib/mcp.js";
import { toyModel } from "../helpers/toy-model.js";

const root = new URL("../../", import.meta.url);
const read = (p: string) => readFileSync(new URL(p, root), "utf8");

test("the tool list is the server's registerTool list, in order", () => {
  const registered = [...read("packages/mcp/src/server.ts").matchAll(/registerTool\("(\w+)"/g)].map((m) => m[1]);
  assert.deepEqual(TOOLS.map((t) => t.name), registered);
  for (const t of TOOLS) assert.ok(t.example.startsWith(`${t.name}(`), t.example);
});

test("the skill list is the plugin's skills folder, and the atlas URL is the plugin's", () => {
  const dirs = readdirSync(new URL("plugin/skills/", root)).sort();
  assert.deepEqual(SKILLS.map((s) => s.name).sort(), dirs);
  const mcp = JSON.parse(read("plugin/.mcp.json"));
  assert.equal(mcp.mcpServers["bc-code-atlas"].url, ATLAS_URL);
  assert.deepEqual(mcp.mcpServers["bc-observatory"].args, ["-y", "bc-observatory@latest"]);
});

test("D104: the plugin's skills are bcobs-*, each named as its folder, and none names an old bc-* skill", () => {
  for (const d of readdirSync(new URL("plugin/skills/", root))) {
    assert.ok(d.startsWith("bcobs-"), d);
    const skill = read(`plugin/skills/${d}/SKILL.md`);
    assert.equal(skill.match(/^name: (.+)$/m)?.[1], d, `${d}/SKILL.md name`);
    assert.doesNotMatch(skill, /\bbc-(lookup|whats-new|localization|grounding)\b/, `${d}/SKILL.md names an old skill`);
  }
});

test("D123: the instructions say a deferred tool is available, numbered without a gap", async () => {
  const { INSTRUCTIONS } = await import("../../packages/mcp/src/server.js");
  assert.ok(INSTRUCTIONS.includes("deferred") && INSTRUCTIONS.includes("ToolSearch"));
  const items = [...INSTRUCTIONS.matchAll(/^(\d+)\. /gm)].map((m) => Number(m[1]));
  assert.deepEqual(items, [1, 2, 3, 4, 5, 6, 7, 8]);
});

test("D123: bcobs-lookup says use it first, before web search, and how to load deferred tools", () => {
  const description = read("plugin/skills/bcobs-lookup/SKILL.md").match(/^description: (.+)$/m)?.[1] ?? "";
  assert.ok(description.startsWith("Use FIRST for any Microsoft Dynamics 365 Business Central"), description);
  assert.ok(description.includes("before web search") && description.includes("ToolSearch"), description);
});

test("D123: plugin/README.md documents the hook, its switch, and the double registration", () => {
  const readme = read("plugin/README.md");
  for (const s of ["hooks/hooks.json", "BC_OBSERVATORY_HOOK", "registers the server twice"]) assert.ok(readme.includes(s), s);
});

test("D96: the plugin connects Microsoft's Learn MCP at LEARN_URL, and bcobs-lookup routes a Learn hit to microsoft_docs_fetch", () => {
  const mcp = JSON.parse(read("plugin/.mcp.json"));
  assert.equal(mcp.mcpServers["microsoft-learn"].url, LEARN_URL);
  assert.equal(mcp.mcpServers["microsoft-learn"].type, "http");
  const lookup = read("plugin/skills/bcobs-lookup/SKILL.md");
  for (const n of ["microsoft_docs_fetch", "microsoft_code_sample_search", "microsoft_docs_search"]) assert.ok(lookup.includes(n), n);
  assert.ok(read("plugin/skills/bcobs-grounding/SKILL.md").includes("microsoft-learn"));
  assert.ok(read("plugin/skills/bcobs-localization/SKILL.md").includes("microsoft_docs_fetch"));
  assert.ok(JSON.stringify(installSteps("https://github.com/o/r")).includes(LEARN_URL));
});

test("what the plugin installs: PLUGIN_SERVERS is plugin/.mcp.json, and plugin/README.md and the twin name every server and skill (D96)", () => {
  const mcp = JSON.parse(read("plugin/.mcp.json")).mcpServers as Record<string, { command?: string; args?: string[]; url?: string }>;
  assert.deepEqual(PLUGIN_SERVERS.map((p) => p.name).sort(), Object.keys(mcp).sort());
  for (const p of PLUGIN_SERVERS) {
    const c = mcp[p.name];
    if (c.url) assert.equal(p.url, c.url, p.name);
    else assert.equal(p.command, [c.command, ...(c.args ?? [])].join(" "), p.name);
    assert.ok(p.by && p.for, `${p.name} says who runs it and what it is for`);
  }
  assert.equal(mcp["bc-observatory"].command, "npx");
  const readme = read("plugin/README.md");
  for (const p of PLUGIN_SERVERS) assert.ok(readme.includes(`\`${p.name}\``), `plugin/README.md names ${p.name}`);
  for (const d of readdirSync(new URL("plugin/skills/", root))) assert.ok(readme.includes(`\`${d}\``), `plugin/README.md names the skill ${d}`);
  for (const u of Object.values(mcp).map((c) => c.url).filter(Boolean)) assert.ok(readme.includes(u!), `plugin/README.md gives ${u}`);
  const plugin = JSON.parse(read("plugin/.claude-plugin/plugin.json")).version, server = JSON.parse(read("packages/mcp/package.json")).version;
  assert.ok(readme.includes(plugin) && readme.includes(server), `plugin/README.md says plugin ${plugin} and server ${server}`);
  const marketplace = JSON.parse(read(".claude-plugin/marketplace.json")).plugins.find((p: { name: string }) => p.name === "bc-observatory").version;
  assert.equal(marketplace, plugin, ".claude-plugin/marketplace.json carries the plugin version (D97: a release bumps both)");
  const md = mcpMarkdown({ server: "9.9.9", plugin: "8.8.8" }, "https://github.com/o/r", "https://example.test/x/");
  assert.ok(md.includes("## What the plugin installs"));
  for (const p of PLUGIN_SERVERS) assert.ok(md.includes(`\`${p.name}\``) && md.includes(p.command ?? p.url!), p.name);
  assert.ok(read("README.md").includes("plugin/README.md") && read("AGENTS.md").includes("plugin/README.md"), "README.md and AGENTS.md point to it");
});

test("every ask names a tool or the atlas, and the README's commands match", () => {
  const names = new Set(TOOLS.map((t) => t.name));
  for (const a of ASKS) for (const v of a.via.split(",")) { const w = v.trim().split(" ")[0]; assert.ok(names.has(w) || w === "bc-code-atlas" || w === "bc-observatory", a.via); }
  const readme = read("README.md");
  assert.ok(readme.includes(SERVER_CMD) && readme.includes(PLUGIN_CMD) && readme.includes(PLUGIN_INSTALL_CMD), "README.md gives both Claude Code commands");
  assert.ok(read("plugin/README.md").includes(PLUGIN_CMD) && read("plugin/README.md").includes(PLUGIN_INSTALL_CMD), "plugin/README.md gives both Claude Code commands");
  assert.ok(readme.includes(COPILOT_PLUGIN_CMD) && read("plugin/README.md").includes(COPILOT_PLUGIN_CMD), "both READMEs give the Copilot CLI install (D104)");
});

test("the twin lists every tool, skill and install step, with the versions", () => {
  const md = mcpMarkdown({ server: "9.9.9", plugin: "8.8.8" }, "https://github.com/o/r", "https://example.test/x/");
  for (const t of TOOLS) assert.ok(md.includes(`**${t.name}**`));
  for (const s of SKILLS) assert.ok(md.includes(`**${s.name}**`));
  for (const s of installSteps("https://github.com/o/r")) assert.ok(md.includes(`### ${s.client}`) && md.includes(s.code));
  assert.ok(md.includes("9.9.9") && md.includes("8.8.8") && md.includes("[llms.txt](https://example.test/x/llms.txt)"));
  assert.ok(!md.includes("{{"));
  assert.equal(installSteps("https://github.com/o/r")[1].code, COPILOT_PLUGIN_CMD, "D104: Copilot CLI is install step 2");
  assert.ok(md.includes("## The plugin (Claude Code, GitHub Copilot CLI)"));
});

// ---------------------------------------------------------------------------------------------- the server over stdio
// (D35, D63, D65; restored after D84, now on the shared scorer of D86)

const page = (fm: Record<string, unknown>, body: string) => `---\n${Object.entries(fm).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join("\n")}\n---\n\n${body}\n`;

function fixture(): string {
  const root = mkdtempSync(join(tmpdir(), "bcobs-mcp-"));
  const c = (p: string, fm: Record<string, unknown>, body: string) => writeText(join(root, "content", `${p}.md`), page(fm, body));
  c("objects/table/18", { id: "object/table/18", type: "object", title: 'Table 18 "Customer"', summary: "Customer master data, 165 fields.", tier: "official", object_type: "table", object_id: 18, name: "Customer", app: "Base Application", namespace: "Microsoft.Sales.Customer", tags: ["table"], relations: { referenced_by: 260, pages: 30, event_subscribers: 18 } }, "# Table 18 \"Customer\"\n\n## Fields");
  c("objects/codeunit/80", { id: "object/codeunit/80", type: "object", title: 'Codeunit 80 "Sales-Post"', summary: "Posts sales documents.", tier: "official", object_type: "codeunit", object_id: 80, name: "Sales-Post", app: "Base Application", namespace: "Microsoft.Sales.Posting" }, "# Codeunit 80");
  c("objects/table/11300-be", { id: "object/table/11300-be", type: "object", title: 'Table 11300 "VAT VIES Correction" (BE)', summary: "BE VAT.", tier: "official", object_type: "table", object_id: 11300, name: "VAT VIES Correction", app: "Base Application", country: "BE", namespace: "Microsoft.Finance.VAT.Reporting" }, "# Table 11300 BE");
  c("objects/page/21", { id: "object/page/21", type: "object", title: 'Page 21 "Customer Card"', summary: "A card.", tier: "official", object_type: "page", object_id: 21, name: "Customer Card", app: "Base Application", namespace: "Microsoft.Sales.Customer" }, "# Page 21");
  c("objects/page/22", { id: "object/page/22", type: "object", title: 'Page 22 "Customer List"', summary: "A list.", tier: "official", object_type: "page", object_id: 22, name: "Customer List", caption: "Customers", app: "Base Application", namespace: "Microsoft.Sales.Customer" }, "# Page 22");
  c("localizations/be", { id: "localization/be", type: "localization", title: "Belgium (BE)", summary: "Belgian localization.", tier: "official", country: "BE" }, "# Belgium (BE)");
  c("posts/kauffmann-nl/1234", { id: "post/kauffmann-nl/1234", type: "post", title: "Designing agents", summary: "How the agent designer works.", tier: "community", source_id: "kauffmann-nl", published_at: "2026-10-01T08:00:00Z", system: "copilot" }, "# Designing agents");
  c("changes/bcapps/12207", { id: "change/bcapps/12207", type: "change", title: "#12207 [MCP] Prepare Data Query Tools for billing", summary: "Data query tools get billing hooks.", tier: "official", source_id: "bcapps-prs", merged_at: "2026-10-07T11:29:33Z", change_kind: "feature", tags: ["feature", "main", "codeunit data query tools"] }, "# #12207");
  c("videos/AAAAAAAAAA1", { id: "video/AAAAAAAAAA1", type: "video", title: "What's new in posting", summary: "Posting preview.", tier: "official", channel: "yt-microsoft", published_at: "2026-09-01T00:00:00Z" }, "# Video");
  c("features/9999", { id: "feature/9999", type: "feature", title: "Agents everywhere", summary: "A roadmap feature.", tier: "official", status: "planned", ga_date: "2099-04-01" }, "# Feature");
  // D65: three hubs that share the word, an object whose name has it, a page that has it only in its caption
  c("topics/business-central/business-functionality/sales/subscription-billing", { id: "topic/business-central/business-functionality/sales/subscription-billing", type: "topic", title: "Subscription billing", summary: "Recurring invoicing for contracts.", tier: "official", system: "sales",
    learn_toc_path: ["Business functionality", "Sales", "Subscription billing"], narrative: "generated", review: { state: "reviewed" }, coverage: { learn: 47, code: 27, video: 2, blog: 0 } }, "# Subscription billing");
  c("topics/business-central/dev-itpro/cloud-migration-api/subscriptions", { id: "topic/business-central/dev-itpro/cloud-migration-api/subscriptions", type: "topic", title: "Subscriptions", summary: "Cloud migration API reference.", tier: "official", system: "administration",
    learn_toc_path: ["Administration", "Cloud Migration API", "Subscriptions"], narrative: "none", review: { state: "unreviewed" }, coverage: { learn: 5, code: 0, video: 0, blog: 0 } }, "# Subscriptions");
  c("objects/codeunit/8005", { id: "object/codeunit/8005", type: "object", title: 'Codeunit 8005 "Create Subscription Header"', summary: "Creates a subscription header from a sales line.", tier: "official", object_type: "codeunit", object_id: 8005, name: "Create Subscription Header", app: "Subscription Billing" }, "# Codeunit 8005");
  c("objects/page/8059", { id: "object/page/8059", type: "object", title: 'Page 8059 "Service Objects"', summary: "A list page.", tier: "official", object_type: "page", object_id: 8059, name: "Service Objects", app: "Subscription Billing", caption: "Subscriptions" }, "# Page 8059");
  renderSearchIndex(join(root, "content"), join(root, "data"));
  writeJson(join(root, "data/code/diffs/version/28__29.json"), { objects: [{ key: "table/18", name: "Customer", change: "changed", fields: [{ id: "3", name: "Email", change: "added" }] }] });
  return root;
}
/** fixture() plus Codeunit 12 with 60 events: about 6,500 characters, over a 5,000-character budget (D93 test 4). */
function bigFixture(): string {
  const root = fixture();
  const events = Array.from({ length: 60 }, (_, i) => `- \`OnEvent${i + 1}(var GenJnlLine: Record "Gen. Journal Line")\` (integration): Raised at step ${i + 1} of posting.`);
  // plain YAML as the pipeline writes it, so the answer starts "---\nid: object/codeunit/12\n" like a real page
  const fm = ["id: object/codeunit/12", "type: object", 'title: Codeunit 12 "Gen. Jnl.-Post Line"', "summary: Posts journal lines.", "tier: official", "object_type: codeunit", "object_id: 12",
    "name: Gen. Jnl.-Post Line", "app: Base Application", "namespace: Microsoft.Finance.GeneralLedger.Posting"];
  writeText(join(root, "content", "objects/codeunit/12.md"), `---\n${fm.join("\n")}\n---\n\n# Codeunit 12 "Gen. Jnl.-Post Line"\n\n## Events published\n\n${events.join("\n")}\n`);
  renderSearchIndex(join(root, "content"), join(root, "data"));
  return root;
}
const connect = async (env: Record<string, string>) => {
  const transport = new StdioClientTransport({ command: process.execPath, args: ["--import", "tsx", join(ROOT, "packages/mcp/src/server.ts")], env: { ...process.env, ...env } as Record<string, string>, cwd: ROOT });
  const client = new Client({ name: "smoke", version: "0" });
  await client.connect(transport);
  const raw = async (name: string, args: Record<string, unknown>) => ((await client.callTool({ name, arguments: args })).content as { text: string }[])[0].text;
  // D108: every data answer ends with its data date; the D108 tests read it with raw, the rest read the answer above it
  const call = async (name: string, args: Record<string, unknown>) => (await raw(name, args)).replace(/\n\nData as of [^\n]*$/, "");
  return { client, call, raw };
};

test("MCP server over stdio: every tool answers from a local checkout", async () => {
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: fixture() });
  try {
    const tools = (await client.listTools()).tools.map((t) => t.name).sort();
    assert.deepEqual(tools, ["bc_blog_footprint", "bc_brief", "bc_cat", "bc_diff_object", "bc_feedback", "bc_get_object", "bc_localization", "bc_ls", "bc_search", "bc_status", "bc_whats_new"]);
    assert.match(await call("bc_search", { query: "customer" }), /Table 18 "Customer".*path=objects\/table\/18 \[keyword\]/);
    assert.match(await call("bc_search", { query: "agent", tier: "community" }), /Designing agents/);
    assert.match(await call("bc_ls", {}), /objects\/ \(7 pages\)/);
    assert.match(await call("bc_ls", {}), /changes\/ \(1 pages\)/);
    assert.match(await call("bc_ls", { path: "objects/table" }), /objects\/table\/18: Table 18/);
    assert.match(await call("bc_cat", { path: "localizations/be" }), /# Belgium \(BE\)/);
    assert.match(await call("bc_cat", { path: "objects/codeunit/80#event-OnAfterPostSalesDoc" }), /# Codeunit 80/, "a symbol path reads its object's page");
    assert.match(await call("bc_get_object", { type: "codeunit", idOrName: "Sales-Post" }), /# Codeunit 80/);
    assert.match(await call("bc_get_object", { type: "table", idOrName: "18" }), /## Fields/);
    assert.match(await call("bc_get_object", { type: "table", idOrName: "99999" }), /Never invent object ids/);
    assert.match(await call("bc_diff_object", { type: "table", id: "18", from: "28", to: "29" }), /changed[\s\S]*Email/);
    assert.match(await call("bc_localization", { country: "BE" }), /Belgium/);
    const news = await call("bc_whats_new", { since: "2026-09-15" });
    assert.match(news, /Designing agents/);
    assert.match(news, /#12207 \[MCP\] Prepare Data Query Tools/, "change pages are news by merge date (AC7)");
    assert.doesNotMatch(news, /posting/i, "dated before since");
    assert.doesNotMatch(news, /Agents everywhere/, "nothing dated after today (D86)");
    assert.match(news, /1 roadmap feature scheduled after today: pass include_future: true$/);
    assert.match(await call("bc_whats_new", { since: "2026-09-15", include_future: true }), /^3 items[\s\S]*Agents everywhere/);
    assert.match(await call("bc_search", { query: "billing", type: "change" }), /changes\/bcapps\/12207/);
    assert.match(await call("bc_search", { query: "data query tools", type: "change", mode: "keyword" }), /#12207/, "by object name");
    assert.match(await call("bc_blog_footprint", { source: "kauffmann-nl" }), /kauffmann-nl: 1 items[\s\S]*copilot 1/);
    const sub = await call("bc_search", { query: "subscription", mode: "keyword" });
    assert.match(sub.split("\n").find((l) => l.startsWith("- "))!, /^- Subscription billing \[topic/, "the reviewed 47-page hub first (D65)");
    assert.match(sub, /^## Other$/m, "D106: results come grouped by layer");
    const b = await call("bc_brief", { query: "customer" });
    assert.match(b, /^# Brief: customer\n[\s\S]*## How it works \(Learn\)[\s\S]*## In the code\n- Table 18 "Customer": [^\n]*\[official, objects\/table\/18\][\s\S]*## Changed lately[\s\S]*## Heads up[\s\S]*## Gaps/, "D106: five layers in order, every line with tier and source");
    assert.match(sub, /in: Business functionality › Sales\n  47 Learn pages · 27 objects · 2 videos · reviewed/, "where it sits and how big it is");
    assert.match(await call("bc_search", { query: "subscriptions", type: "object", mode: "keyword" }), /Page 8059 "Service Objects" \(captioned "Subscriptions"\)/, "found by its caption");
    assert.match(await call("bc_feedback", { path: "objects/table/18", message: "field 3 is wrong" }), /issues\/new\?title=Feedback/);
  } finally {
    await client.close();
  }
});

test("D108: bc_ names, Business Central descriptions, directive instructions with the data's coverage", async () => {
  const { client } = await connect({ BC_OBSERVATORY_LOCAL: fixture() });
  try {
    const tools = (await client.listTools()).tools;
    for (const t of tools) {
      assert.match(t.name, /^bc_[a-z_]+$/, t.name);
      assert.ok((t.description ?? "").startsWith("Business Central"), `${t.name} description starts with Business Central`);
      assert.ok((t.title ?? "").startsWith("Business Central"), `${t.name} title starts with Business Central`);
      assert.ok(`mcp__plugin_bc-observatory_bc-observatory__${t.name}`.length <= 64, `${t.name}: the plugin's full tool name fits 64 characters`);
    }
    const d = (n: string) => tools.find((t) => t.name === n)!.description!;
    assert.match(d("bc_whats_new"), /what is new in the latest BC release, what changed in BC 29/, "literal trigger phrases");
    assert.match(d("bc_diff_object"), /what changed in table 18 between BC 28 and BC 29/);
    for (const w of ["release wave", "AL objects", "codeunits", "events", "Fabric"]) assert.ok(d("bc_search").includes(w), `bc_search: ${w}`);
    const ins = client.getInstructions() ?? "";
    assert.ok(ins.split("\n").length <= 10, "at most ten lines");
    for (const w of ["FIRST", "Microsoft Learn or web search", "bc_status", "unreachable", "Not included: the Learn release plan"]) assert.ok(ins.includes(w), `instructions: ${w}`);
    assert.doesNotMatch(ins, /\u2014/, "no em-dashes");
    for (const t of tools) assert.doesNotMatch(t.description ?? "", /\u2014/, `${t.name}: no em-dashes`);
  } finally {
    await client.close();
  }
});

test("D108: both READMEs carry the routing rule and the CLAUDE.md snippet", () => {
  for (const f of ["README.md", "packages/mcp/README.md"]) {
    const t = read(f);
    assert.ok(t.includes("Using this server") && t.includes("## Business Central questions") && t.includes("bc_status"), f);
    assert.doesNotMatch(t, /\u2014/, `${f}: no em-dashes`);
  }
});

test("D108: the coverage the server states is the data's: snapshot majors and the version diff range", async () => {
  const { SNAPSHOT_MAJORS, DIFF_RANGE, INSTRUCTIONS } = await import("../../packages/mcp/src/server.js");
  const versions = JSON.parse(read("config/versions.json"));
  assert.deepEqual(SNAPSHOT_MAJORS, versions.snapshot);
  const diffs = readdirSync(new URL("data/code/diffs/version/", root)).filter((f) => /^\d+__\d+\.json$/.test(f)).map((f) => f.slice(0, -5).split("__").map(Number));
  assert.deepEqual([...DIFF_RANGE].map(Number), [Math.min(...diffs.map(([a]) => a)), Math.max(...diffs.map(([, b]) => b))]);
  for (const m of SNAPSHOT_MAJORS) assert.ok(INSTRUCTIONS.includes(m), `instructions name BC ${m}`);
  assert.ok(versions.majors[SNAPSHOT_MAJORS.at(-1)!].vnext, "the last snapshot is the one the instructions call vNext");
});

test("D108: every data answer ends with its data date; an empty one ends with NO_MATCH; bc_status answers", async () => {
  const { NO_MATCH } = await import("../../packages/mcp/src/server.js");
  const { client, call, raw } = await connect({ BC_OBSERVATORY_LOCAL: fixture() });
  try {
    const stampLine = /\n\nData as of 2026-10-07, covers BC 28, 29, 30 \(30 is vNext\) AL objects, version diffs BC 23 to 30\.$/;
    assert.match(await raw("bc_search", { query: "customer" }), stampLine, "the newest nightly item is the change merged 2026-10-07");
    assert.match(await raw("bc_get_object", { type: "table", idOrName: "18" }), stampLine);
    assert.match(await raw("bc_whats_new", { since: "2026-09-15" }), stampLine);
    assert.match(await raw("bc_cat", { path: "localizations/be" }), stampLine);
    assert.doesNotMatch(await raw("bc_feedback", { path: "objects/table/18", message: "x" }), /Data as of/);
    for (const [name, args] of [["bc_search", { query: "zzqxv" }], ["bc_get_object", { type: "table", idOrName: "99999" }], ["bc_whats_new", { since: "2099-01-01" }],
      ["bc_blog_footprint", { source: "nobody" }], ["bc_ls", { path: "nothing/here" }], ["bc_diff_object", { type: "table", id: "18", from: "20", to: "21" }], ["bc_cat", { path: "objects/table/424242" }]] as const) {
      const out = await call(name, args);
      assert.ok(out.includes(`\n${NO_MATCH}`), `${name} ${JSON.stringify(args)} says it found nothing: ${out.slice(0, 120)}`);
    }
    assert.doesNotMatch(await call("bc_diff_object", { type: "table", id: "36", from: "28", to: "29" }), /No match in the Observatory/, "'did not change' is an answer");
    const status = await call("bc_status", {});
    assert.match(status, /^BC Observatory MCP \d+\.\d+\.\d+, data from /);
    assert.match(status, /Reachable: yes\. \d+ pages: object \d+/);
    assert.match(status, /Coverage: covers BC 28, 29, 30/);
  } finally {
    await client.close();
  }
});

test("D108: a data source that does not answer is an error that says unreachable; bc_status says down, never throws", async () => {
  const { client } = await connect({ BC_OBSERVATORY_LOCAL: mkdtempSync(join(tmpdir(), "bcobs-empty-")) });
  try {
    const r = await client.callTool({ name: "bc_search", arguments: { query: "customer" } });
    assert.equal(r.isError, true);
    assert.match((r.content as { text: string }[])[0].text, /^BC Observatory unreachable \(.+\)\. Tell the user the Observatory is down \(bc_status checks it\)/);
    const s = await client.callTool({ name: "bc_status", arguments: {} });
    assert.notEqual(s.isError, true);
    assert.match((s.content as { text: string }[])[0].text, /Reachable: no \(/);
  } finally {
    await client.close();
  }
});

test("D93: tool descriptions teach call forms, not the scoring formula, and the page tools take section, offset, limit", async () => {
  const { client } = await connect({ BC_OBSERVATORY_LOCAL: fixture() });
  try {
    const tools = (await client.listTools()).tools;
    const total = tools.reduce((n, t) => n + (t.description ?? "").length, 0);
    for (const t of tools) assert.ok((t.description ?? "").length <= 1000, `${t.name}: ${(t.description ?? "").length} characters`);
    assert.ok(total <= 5200, `the eleven descriptions add up to ${total} characters`); // D108: Business Central words and bc_status
    const search = tools.find((t) => t.name === "bc_search")!.description!;
    assert.ok(search.includes("'event: OnAfterPost'"), "the symbol prefixes stay");
    for (const v of ["topic", "app", "feature", "object", "localization", "video", "post", "change", "source", "digest", "release"]) assert.ok(search.includes(v), `type value ${v}`);
    assert.ok(!search.includes("+10") && !search.includes("title or caption 3"), "the scoring formula lives in the README");
    const getObject = tools.find((t) => t.name === "bc_get_object")!.description!;
    assert.ok(getObject.includes("'controls'") && getObject.includes("kind: 'page'"), "D97: a page's key and the cheap id check");
    // phase B: the three page tools say how to read one section
    for (const name of ["bc_get_object", "bc_cat", "bc_localization"]) {
      const t = tools.find((x) => x.name === name)!;
      for (const w of ["section", "offset", "limit"]) assert.ok(t.description!.includes(w), `${name} description: ${w}`);
      for (const w of ["section", "offset", "limit"]) assert.ok(w in (t.inputSchema.properties ?? {}), `${name} schema: ${w}`);
    }
  } finally {
    await client.close();
  }
});

test("D93: a page over the budget comes back compact; section, offset and limit page through it; a symbol path returns its row", async () => {
  const root = bigFixture();
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: root, BC_OBSERVATORY_MAX_CHARS: "5000" });
  try {
    const compact = await call("bc_get_object", { type: "codeunit", idOrName: "12" });
    assert.ok(compact.startsWith("---\nid: object/codeunit/12\n"), compact.slice(0, 40));
    assert.ok(compact.includes("Compact view: this page is"));
    assert.ok(compact.includes('→ 55 more of 60: bc_cat("objects/codeunit/12", section: "events", offset: 5)'));
    assert.ok(compact.length < 5000, String(compact.length));
    const slice = await call("bc_get_object", { type: "codeunit", idOrName: "12", section: "events", offset: 50, limit: 5 });
    assert.match(slice, /^Codeunit 12 "Gen\. Jnl\.-Post Line", section "events": https:\/\/waldo1001\.github\.io\/waldo\.BCObservatory\/objects\/codeunit\/12\/\n/);
    assert.match(slice, /OnEvent51\([\s\S]*OnEvent55\(/);
    assert.ok(slice.endsWith('Rows 51-55 of 60. Next: bc_cat("objects/codeunit/12", section: "events", offset: 55)\n'), slice.slice(-100));
    assert.ok((await call("bc_cat", { path: "objects/codeunit/12", section: "events", offset: 58 })).endsWith("Rows 59-60 of 60.\n"));
    const member = await call("bc_cat", { path: "objects/codeunit/12#event-OnEvent7" });
    assert.ok(member.startsWith('Codeunit 12 "Gen. Jnl.-Post Line", event OnEvent7:'), member.slice(0, 80));
    assert.ok(!member.includes("OnEvent8"));
    assert.equal(await call("bc_localization", { country: "BE", section: "overview" }), 'No section "overview" on localizations/be. Sections: frontmatter.');
    assert.match(await call("bc_cat", { path: "objects/codeunit/80#event-OnAfterPostSalesDoc" }), /# Codeunit 80/, "a symbol path without its row falls back to the page");
    assert.match(await call("bc_get_object", { type: "table", idOrName: "18" }), /## Fields/, "a small page stays whole");
    assert.match(await call("bc_get_object", { type: "codeunit", idOrName: "12", offset: 5 }), /^offset and limit read one section: bc_cat\("objects\/codeunit\/12", section: "<key>", offset: 5\)\. Sections: events, frontmatter\.$/);
  } finally {
    await client.close();
  }
  for (const env of [{}, { BC_OBSERVATORY_MAX_CHARS: "0" }] as Record<string, string>[]) {
    const { client: c2, call: call2 } = await connect({ BC_OBSERVATORY_LOCAL: root, ...env });
    try {
      const whole = await call2("bc_get_object", { type: "codeunit", idOrName: "12" });
      assert.ok(whole.startsWith("---\n") && whole.includes("OnEvent60(") && !whole.includes("Compact view:"), `whole page with ${JSON.stringify(env)}`);
      if (env.BC_OBSERVATORY_MAX_CHARS === "0") {
        const all = await call2("bc_get_object", { type: "codeunit", idOrName: "12", section: "events" });
        assert.ok(all.includes("OnEvent1(") && all.includes("OnEvent60(") && !all.includes("Rows "), "with the budget off a section comes back whole");
      }
    } finally {
      await c2.close();
    }
  }
});

test("D86: references, filters, get_object by caption and country, hints", async () => {
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: fixture() });
  try {
    const t = await call("bc_search", { query: "t18" });
    assert.match(t.split("\n")[0], /^1 results, keyword \(read one with bc_cat\(path\)\):$/, "no meaning list: no exact band in the header (D95)");
    assert.match(t.split("\n").find((l) => l.startsWith("- "))!, /^- Table 18 "Customer"/);
    assert.match((await call("bc_search", { query: "cu 80" })).split("\n").find((l) => l.startsWith("- "))!, /Codeunit 80 "Sales-Post"/);
    assert.match((await call("bc_search", { query: "BE" })).split("\n").find((l) => l.startsWith("- "))!, /Belgium \(BE\)/);
    assert.match((await call("bc_search", { query: "table 11300" })).split("\n").find((l) => l.startsWith("- "))!, /VAT VIES Correction" \(BE\)/);
    assert.match((await call("bc_search", { query: "client", mode: "keyword" })).split("\n").find((l) => l.startsWith("- "))!, /Table 18 "Customer"/, "the synonym list, no model needed");
    assert.match((await call("bc_search", { query: "customer", system: "sales", type: "object" })).split("\n").find((l) => l.startsWith("- "))!, /Table 18 "Customer"/, "objects carry their system");
    assert.match(await call("bc_search", { query: "customer", system: "g/l" }), /^No pages match/, "a system by its alias");
    assert.match(await call("bc_search", { query: "vat", country: "be" }), /VAT VIES Correction/);
    assert.match(await call("bc_search", { query: "subscription", app: "subscription billing", object_type: "page" }), /^1 results[\s\S]*Page 8059/);
    assert.match(await call("bc_search", { query: "cx 80" }), /^No pages match[\s\S]*Hint: Did you mean "cu 80" \(codeunit 80\)\? \(bc_search "cu 80"\)/);
    assert.match(await call("bc_get_object", { type: "page", idOrName: "Customers" }), /# Page 22/, "by caption");
    assert.match(await call("bc_get_object", { type: "table", idOrName: "VAT VIES Correction" }), /# Table 11300 BE/);
    assert.match(await call("bc_get_object", { type: "table", idOrName: "VAT VIES Correction (BE)" }), /# Table 11300 BE/);
    assert.match(await call("bc_get_object", { type: "table", idOrName: "11300", country: "BE" }), /# Table 11300 BE/);
    assert.match(await call("bc_get_object", { type: "table", idOrName: "11300-be" }), /# Table 11300 BE/);
    assert.match(await call("bc_get_object", { type: "table", idOrName: "t18" }), /## Fields/);
    assert.match(await call("bc_get_object", { type: "t", idOrName: "customer" }), /## Fields/, "type abbreviations and names are case-insensitive");
  } finally {
    await client.close();
  }
});

test("search is hybrid with a model: exact band pinned, the rest fused with meaning, every hit says how it was found (D63, D86)", async () => {
  const { RETRY_HINT } = await import("../../packages/mcp/src/server.js");
  const modelDir = mkdtempSync(join(tmpdir(), "bcobs-model-"));
  const t = toyModel({ customer: [1, 0, 0], client: [1, 0, 0], buyer: [1, 0, 0], posts: [0, 1, 0], sales: [0, 1, 0], documents: [0, 1, 0], agent: [0, 0, 1] });
  writeText(join(modelDir, "tokenizer.json"), t.tokenizer);
  writeFileSync(join(modelDir, "model.safetensors"), t.bytes);
  writeJson(join(modelDir, "config.json"), t.config);
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: fixture(), BC_OBSERVATORY_MODEL_DIR: modelDir });
  try {
    const hybrid = await call("bc_search", { query: "client" });
    assert.match(hybrid, /keyword \+ meaning/);
    assert.match(hybrid.split("\n").find((l) => l.startsWith("- "))!, /Table 18 "Customer".*\[both\]/, "the synonym and the meaning agree");
    const buyer = await call("bc_search", { query: "buyer" });
    assert.match(buyer.split("\n").find((l) => l.startsWith("- "))!, /"Customer[^"]*".*\[meaning\]/, "a word no synonym knows: found by meaning only");
    assert.match(await call("bc_search", { query: "buyer", mode: "keyword" }), /No pages match/, "keywords alone miss it");
    const pinned = await call("bc_search", { query: "t18" });
    assert.match(pinned.split("\n")[0], /^1 results, keyword \(read one with bc_cat\(path\)\):$/, "the toy model knows no 't18': the keyword list alone, so no exact band in the header (D95)");
    assert.match(pinned.split("\n").find((l) => l.startsWith("- "))!, /Table 18 "Customer".*\[(keyword|both)\]/);
    assert.match(hybrid.split("\n")[0], /^\d+ results, keyword \+ meaning \(exact band: \d+\) \(read one with bc_cat\(path\)\):$/, "the exact band is named when the two lists meet");
    assert.match(buyer.split("\n")[0], /^No keyword match for "buyer"; \d+ pages by meaning only \(read one with bc_cat\(path\)\):$/, "an empty keyword list says so (D95)");
    assert.ok(buyer.includes(RETRY_HINT), "a meaning-only answer ends with the retry hint: the exact name or a keyword before concluding there is no hit");
    assert.ok(!pinned.includes(RETRY_HINT) && !hybrid.includes(RETRY_HINT), "an answer with keyword hits has no retry hint");
    assert.doesNotMatch(buyer, /exact band/);
  } finally {
    await client.close();
  }
});

test("D101: search sort 'date' lists the keyword matches newest first, without the meaning list; 'newest' is no value", async () => {
  const modelDir = mkdtempSync(join(tmpdir(), "bcobs-model-"));
  const t = toyModel({ customer: [1, 0, 0], agent: [0, 0, 1], agents: [0, 0, 1] });
  writeText(join(modelDir, "tokenizer.json"), t.tokenizer);
  writeFileSync(join(modelDir, "model.safetensors"), t.bytes);
  writeJson(join(modelDir, "config.json"), t.config);
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: fixture(), BC_OBSERVATORY_MODEL_DIR: modelDir });
  try {
    const dated = await call("bc_search", { query: "agent", sort: "date" });
    assert.match(dated.split("\n")[0], /^2 results, keyword, newest first/);
    const lines = dated.split("\n").filter((l) => l.startsWith("- "));
    assert.match(lines[0], /^- Agents everywhere/);
    assert.match(lines[1], /^- Designing agents/);
    assert.doesNotMatch(dated, /\[meaning\]/);
    const sem = await call("bc_search", { query: "agent", sort: "date", mode: "semantic" });
    assert.match(sem.split("\n")[0], /^2 results, keyword, newest first \(sort "date" orders the keyword matches; mode "semantic" ignored\)/);
    assert.deepEqual(sem.split("\n").filter((l) => l.startsWith("- ")).map((l) => l.slice(0, 20)), lines.map((l) => l.slice(0, 20)));
    assert.match((await call("bc_search", { query: "agent" })).split("\n")[0], /^\d+ results, keyword/, "today's answer");
    assert.doesNotMatch(await call("bc_search", { query: "agent" }), /newest first/);
    let failed = false;
    try {
      const r = await client.callTool({ name: "bc_search", arguments: { query: "agent", sort: "newest" } });
      failed = !!r.isError;
    } catch { failed = true; }
    assert.ok(failed, "sort: 'newest' fails the input schema");
  } finally {
    await client.close();
  }
});

test("D101: whats_new lists a weekly digest by the Monday of its week", async () => {
  const root = fixture();
  writeText(join(root, "content", "digests/2026-W41.md"), page({ id: "digest/2026-W41", type: "digest", title: "BC Observatory weekly: 2026-W41", summary: "Business Central, week 2026-W41.", tier: "mixed", week: "2026-W41" }, "# Digest"));
  renderSearchIndex(join(root, "content"), join(root, "data"));
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: root });
  try {
    assert.match(await call("bc_whats_new", { since: "2026-10-01" }), /BC Observatory weekly: 2026-W41.*, 2026-10-05\]/);
  } finally {
    await client.close();
  }
});

test("without a model, search says so and stays keyword-only", async () => {
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: fixture(), BC_OBSERVATORY_MODEL_DIR: join(tmpdir(), "no-such-model-dir") });
  try {
    const text = await call("bc_search", { query: "customer", mode: "semantic" });
    assert.match(text, /semantic search unavailable/);
    assert.match(text, /Table 18/, "keyword results instead");
  } finally {
    await client.close();
  }
});

test("reciprocal rank fusion (k = 60) and the filters of a search call", async () => {
  const { fuse, keepOf } = await import("../../packages/mcp/src/server.js");
  assert.deepEqual(fuse([["a", "b", "c"], ["c", "a"]]), ["a", "c", "b"]);
  const keep = keepOf({ query: "x", system: "G/L", country: "BE", object_type: "t" });
  assert.equal(keep({ id: "o", kind: "page", type: "object", name: "", title: "", layer: 2, importance: 0, system: "finance", country: "be", objectType: "table" }), true);
  assert.equal(keep({ id: "o", kind: "page", type: "object", name: "", title: "", layer: 0, importance: 0, system: "finance", country: null, objectType: "table" }), false);
});

/** fixture() plus a symbols index of Codeunit 80's events, as data/index/symbols-*.json carries them. */
function symbolsFixture(withBe = false): string {
  const root = fixture();
  // D95 phase B: what the BE layer adds to Table 18 "Customer", as rows with the country last and as the diff the MCP reads for the block
  const be = withBe ? { fields: [["table/18", "Enterprise No.", 11310, "Text[50]", "Specifies the enterprise number of the customer.", "be"], ["table/18", "Domiciliation No.", 2000020, "Text[12]", null, "be"]], events: [["table/18", "OnBeforeValidateEnterpriseNo", "integration", 0, null, null, "be"]] } : { fields: [], events: [] };
  if (withBe) { mkdirSync(join(root, "data/code/diffs/country"), { recursive: true }); copyFileSync(new URL("../fixtures/country-diff/29-be.json", import.meta.url), join(root, "data/code/diffs/country/29-be.json")); }
  const rows = [["codeunit/80", "OnAfterPostSalesDoc", "integration", 8, "Raised after posting a sales document.", null], ["codeunit/80", "OnAfterPostSalesDocDropShipment", "integration", 0, null, null], ...be.events];
  const fields = [["table/18", "VAT Bus. Posting Group", 110, "Code[20]", "Specifies the VAT specification."], ["table/18", "Posting Date", 99, "Date", "The posting date."], ...be.fields];
  const procs = [["codeunit/80", "L", 0, null, null, null], ["codeunit/80", "E", 0, null, null, null]];
  const shard = (kind: string, name: string, r: unknown[][]) => { writeJson(join(root, `data/index/symbols-${kind}-${name}.json`), { schema: "bcobs-symbols@1", rows: r }); return { file: `symbols-${kind}-${name}.json`, count: r.length, sha256: name }; };
  writeJson(join(root, "data/index/symbols-manifest.json"), { schema: "bcobs-symbols@1", major: "29", kinds: { events: shard("events", "aaaaaaaaaaaa", rows), fields: shard("fields", "bbbbbbbbbbbb", fields), procs: shard("procs", "cccccccccccc", procs) } });
  return root;
}

test("D95: a kind: query with no hit says what is not there and never pads with pages; an empty keyword list is the first line", async () => {
  const { RETRY_HINT } = await import("../../packages/mcp/src/server.js");
  const modelDir = mkdtempSync(join(tmpdir(), "bcobs-model-"));
  const t = toyModel({ customer: [1, 0, 0], event: [0, 1, 0], widget: [0, 1, 0], posting: [0, 1, 0], buyer: [1, 0, 0] });
  writeText(join(modelDir, "tokenizer.json"), t.tokenizer);
  writeFileSync(join(modelDir, "model.safetensors"), t.bytes);
  writeJson(join(modelDir, "config.json"), t.config);
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: symbolsFixture(), BC_OBSERVATORY_MODEL_DIR: modelDir });
  try {
    const none = await call("bc_search", { query: "event: OnBeforeValidateWidgetCode", limit: 3 });
    assert.match(none, /^No event named "OnBeforeValidateWidgetCode"\.\nNo match in the Observatory\. [^\n]*$/, "the first sentence only: nothing is near, then NO_MATCH (D108)");
    assert.doesNotMatch(none, /\[meaning\]|No pages match|results/);
    // longer than any name, so the stem and the typo rules meet nothing; the name it extends is the nearest
    const near = await call("bc_search", { query: "event: OnAfterPostSalesDocDropShipmentQuux" });
    assert.match(near, /^No event named "OnAfterPostSalesDocDropShipmentQuux"\. Nearest events: OnAfterPostSalesDocDropShipment \(Codeunit 80 "Sales-Post"\)\. \(bc_search "event: OnAfterPostSalesDocDropShipment"\)\nNo match in the Observatory\. [^\n]*$/);
    assert.doesNotMatch(near, /\[meaning\]/);
    const found = await call("bc_search", { query: "event: OnAfterPostSalesDoc" });
    assert.match(found.split("\n")[0], /^2 results, keyword \(read one/, "a kind: query skips the meaning list: a keyword header");
    assert.doesNotMatch(found, /\[meaning\]|\[both\]/);
    assert.match(await call("bc_search", { query: "event: OnBeforeValidateWidgetCode", mode: "keyword" }), /^No event named /);
    const buyer = await call("bc_search", { query: "buyer", limit: 3 });
    assert.match(buyer, /^No keyword match for "buyer"; \d pages by meaning only \(read one with bc_cat\(path\)\):\n(?:## [^\n]+\n)?- .*\[meaning\]/);
    assert.ok(buyer.trimEnd().endsWith(RETRY_HINT), "the retry hint is the last line, after the hits and the other hints");
    // a filter that leaves no hit although the name exists: no false "No event named", the filters are named
    assert.match(await call("bc_search", { query: "event: OnAfterPostSalesDoc", object_type: "table" }), /^No event named "OnAfterPostSalesDoc" matches the filters \(object_type=table\); without them: 2 hits\.\nNo match in the Observatory\. [^\n]*$/);
  } finally {
    await client.close();
  }
});

test("D95 review: filters never read as an absence, the kind parameter counts, short names have no neighbours, the name is what was typed", async () => {
  const modelDir = mkdtempSync(join(tmpdir(), "bcobs-model-"));
  const t = toyModel({ customer: [1, 0, 0], event: [0, 1, 0], widget: [0, 1, 0], posting: [0, 1, 0] });
  writeText(join(modelDir, "tokenizer.json"), t.tokenizer);
  writeFileSync(join(modelDir, "model.safetensors"), t.bytes);
  writeJson(join(modelDir, "config.json"), t.config);
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: symbolsFixture(), BC_OBSERVATORY_MODEL_DIR: modelDir });
  try {
    // the field exists; the filters hide it (the spelling is not the name's: the search matches words)
    const hidden = await call("bc_search", { query: "field: vat bus posting group", object_type: "codeunit" });
    assert.match(hidden, /^No field named "vat bus posting group" matches the filters \(object_type=codeunit\); without them: 1 hit\.\nNo match in the Observatory\. [^\n]*$/);
    assert.doesNotMatch(hidden, /Nearest/);
    assert.match(await call("bc_search", { query: "field: Posting Dat", object_type: "page" }), /^No field named "Posting Dat" matches the filters \(object_type=page\); without them: 1 hit\.\nNo match in the Observatory\. [^\n]*$/);
    assert.match(await call("bc_search", { query: "field: Posting Date", country: "be" }), /matches the filters \(country=be\)/);
    // without a filter it is found, and a name that is not there is an absence
    assert.match(await call("bc_search", { query: "field: vat bus posting group" }), /^1 results, keyword/);
    assert.match(await call("bc_search", { query: "field: Posting Date Xy" }), /^No field named "Posting Date Xy"\. Nearest fields: Posting Date \(Table 18 "Customer"\)/);
    // the nearest names respect the filters
    assert.match(await call("bc_search", { query: "event: OnAfterPostSalesDocDropShipmentQuux" }), /Nearest events: OnAfterPostSalesDocDropShipment /);
    assert.match(await call("bc_search", { query: "event: OnAfterPostSalesDocDropShipmentQuux", object_type: "table" }), /^No event named "OnAfterPostSalesDocDropShipmentQuux"\.\nNo match in the Observatory\. [^\n]*$/);
    // the kind parameter does what the prefix does: no pages, the missing name says so, no meaning list
    for (const mode of ["hybrid", "keyword"] as const) {
      const none = await call("bc_search", { query: "OnBeforeValidateWidgetCode", kind: "event", mode });
      assert.match(none, /^No event named "OnBeforeValidateWidgetCode"\.\nNo match in the Observatory\. [^\n]*$/, mode);
    }
    assert.match(await call("bc_search", { query: "OnAfterPostSalesDocDropShipmentQuux", kind: "event" }), /^No event named "OnAfterPostSalesDocDropShipmentQuux"\. Nearest events: OnAfterPostSalesDocDropShipment \(Codeunit 80 "Sales-Post"\)/);
    assert.match(await call("bc_search", { query: "Customer", kind: "page" }), /^\d+ results/, "page is no symbol kind");
    // a name of one to three letters is near everything: no list
    assert.match(await call("bc_search", { query: "proc: x" }), /^No procedure named "x"\.\nNo match in the Observatory\. [^\n]*$/);
    // the type, country and version words are no part of the name
    assert.match(await call("bc_search", { query: "event: OnAfterPostSalesDocDropShipmentQuux codeunit" }), /^No event named "OnAfterPostSalesDocDropShipmentQuux"\. Nearest events: OnAfterPostSalesDocDropShipment /);
    assert.match(await call("bc_search", { query: "field: Posting Date Xy BE" }), /^No field named "Posting Date Xy"\. Nearest fields: Posting Date /);
    assert.match(await call("bc_search", { query: "field: Posting Date Xy bc30" }), /^No field named "Posting Date Xy"\. Nearest fields: Posting Date /);
  } finally {
    await client.close();
  }
});

test("D107: brief finds a Learn article by meaning when its words differ from the question; off without a model", async () => {
  const root = fixture();
  const base = "https://learn.microsoft.com/dynamics365/business-central/", vat = "finance-work-with-vat";
  writeJson(join(root, "data/manifest/docs/learn-smb-docs/vat.json"), { id: `docs/learn-smb-docs/${vat}.md`, pillar: "docs", source: "learn-smb-docs", tier: "official", title: "How to work with VAT on sales and purchases",
    url: `${base}${vat}`, state: "fetched", stages: { fetched: { at: "2026-10-01T00:00:00.000Z", blob: "b" } }, attempts: 0, meta: { description: "Calculate and correct VAT amounts on documents.", ms_date: "2026-10-05", identifiers: [] } });
  renderSearchIndex(join(root, "content"), join(root, "data"));
  const modelDir = mkdtempSync(join(tmpdir(), "bcobs-model-"));
  const t = toyModel({ vat: [0, 0, 1], tax: [0, 0, 1], purchase: [0, 0, 1], customer: [1, 0, 0] });
  writeText(join(modelDir, "tokenizer.json"), t.tokenizer);
  writeFileSync(join(modelDir, "model.safetensors"), t.bytes);
  writeJson(join(modelDir, "config.json"), t.config);
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: root, BC_OBSERVATORY_MODEL_DIR: modelDir });
  try {
    const b = await call("bc_brief", { query: "purchase tax" });
    assert.match(b, new RegExp(`- How to work with VAT on sales and purchases \\[official, ${base}${vat}\\] \\(found by meaning\\)`));
  } finally {
    await client.close();
  }
  const off = await connect({ BC_OBSERVATORY_LOCAL: root, BC_OBSERVATORY_EMBEDDINGS: "0" });
  try {
    assert.doesNotMatch(await off.call("bc_brief", { query: "purchase tax" }), /found by meaning/);
  } finally {
    await off.client.close();
  }
});

test("D94: search finds Learn articles by an identifier they document, with their url and hub; type learn filters; ls and whats_new stay pages", async () => {
  const root = fixture();
  const base = "https://learn.microsoft.com/dynamics365/business-central/", sec = "dev-itpro/developer/devenv-security-settings-and-ip-protection";
  writeText(join(root, "content", "topics/dev-itpro/configure.md"), page({ id: "topic/dev-itpro/configure", type: "topic", title: "Configure the development environment", summary: "Setting up AL.", tier: "official", system: "administration",
    learn_toc_path: ["Development", "Configure the development environment"], links: { learn: [`${base}${sec}`] }, coverage: { learn: 1, code: 0, video: 0, blog: 0 } }, "# Configure"));
  writeJson(join(root, "data/manifest/docs/learn-devitpro/sec.json"), { id: `docs/learn-devitpro/${sec}.md`, pillar: "docs", source: "learn-devitpro", tier: "official", title: "Resource exposure policy setting",
    url: `${base}${sec}`, state: "fetched", stages: { fetched: { at: "2026-10-01T00:00:00.000Z", blob: "b" } }, attempts: 0, meta: { description: "Control access to your extension's source.", ms_date: "2026-10-05", identifiers: ["allowDebugging", "includeSourceInSymbolFile"] } });
  renderSearchIndex(join(root, "content"), join(root, "data"));
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: root });
  try {
    const hit = await call("bc_search", { query: "includeSourceInSymbolFile" });
    assert.match(hit, /^1 results, keyword \(read one with bc_cat\(path\); a Learn article's url reads with the Learn MCP's microsoft_docs_fetch \(the plugin connects it\), else open it on learn\.microsoft\.com; bc_cat\(hub\) reads its hub\):\n/);
    assert.match(hit, new RegExp(`^- Resource exposure policy setting \\[learn, official, 2026-10-05\\] url=${base}${sec} \\[keyword\\]\\n  in: Development › Configure the development environment \\(hub: topics/dev-itpro/configure\\)\\n  Control access to your extension's source\\.$`, "m"));
    assert.match(await call("bc_search", { query: "include source in symbol file" }), /url=https:\/\/learn\.microsoft\.com\/.*devenv-security-settings-and-ip-protection/, "its CamelCase words");
    assert.match(await call("bc_search", { query: "configure", type: "learn" }), /^No pages match/, "type learn: Learn articles only");
    assert.match(await call("bc_search", { query: "allow debugging", type: "learn" }), /^1 results/);
    assert.doesNotMatch(await call("bc_search", { query: "customer" }), /url=/, "an ordinary query is as it was");
    assert.doesNotMatch(await call("bc_ls", {}), /learn/, "a Learn article is no page to browse");
    assert.doesNotMatch(await call("bc_whats_new", { since: "2026-10-01" }), /Resource exposure/, "nor news");
  } finally {
    await client.close();
  }
});

test("D95 phase B: get_object prints what a country layer adds, cat answers for a member only the layer has, search finds it with its layer", async () => {
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: symbolsFixture(true), BC_OBSERVATORY_EMBEDDINGS: "0" });
  try {
    const be = await call("bc_get_object", { type: "table", idOrName: "18", country: "BE" });
    assert.match(be, /^BE replaces Table 18 "Customer" \(BC29\): \+2 fields, \+1 event, \+2 procedures; 1 field changed, 1 key changed\.\n/);
    assert.match(be, /\nFields added: 11310 "Enterprise No\." Text\[50\]; 2000020 "Domiciliation No\." Text\[12\]\n/);
    assert.match(be, /\nSource: data\/code\/diffs\/country\/29-be\.json; the BE page: localizations\/be\.\n\n---\nid: "object\/table\/18"\n/, "the block, then the W1 page as today");
    assert.doesNotMatch(be, /has no table of its own/);
    // a BE-only object keeps its own page, no block
    const own = await call("bc_get_object", { type: "table", idOrName: "11300", country: "BE" });
    assert.match(own, /# Table 11300 BE/);
    assert.doesNotMatch(own, /replaces/);
    // a country the object is not replaced in: today's note
    assert.match(await call("bc_get_object", { type: "codeunit", idOrName: "80", country: "BE" }), /^\(BE has no codeunit of its own here; the W1 codeunit applies\.\)/);
    assert.match(await call("bc_get_object", { type: "table", idOrName: "18", country: "NL" }), /^\(NL has no table of its own here; the W1 table applies\.\)/);
    // without a country: the layers that replace it, after the Also-in line
    const w1 = await call("bc_get_object", { type: "table", idOrName: "18" });
    assert.match(w1, /Replaced in: BE \(\+2 fields, \+1 event, \+2 procedures\)\.$/);
    assert.doesNotMatch(await call("bc_get_object", { type: "codeunit", idOrName: "80" }), /Replaced in/);
    assert.doesNotMatch(await call("bc_get_object", { type: "table", idOrName: "18", section: "fields" }), /Replaced in/);
    // cat of a member the W1 page lacks answers from the diff
    const cat = await call("bc_cat", { path: "objects/table/18#field-11310" });
    assert.match(cat, /^Table 18 "Customer", field 11310 \(added by the BE layer, not in W1\):\n\| No\. \| Name \| Type \| Properties \| Layer \|\n\|---\|---\|---\|---\|---\|\n\| 11310 \| Enterprise No\. \| Text\[50\] \|/);
    assert.match(cat, /\| BE \|\n\nW1 page: .*objects\/table\/18\/ · BE layer: localizations\/be\n$/);
    assert.match(await call("bc_cat", { path: "objects/table/18#event-OnBeforeValidateEnterpriseNo" }), /event OnBeforeValidateEnterpriseNo \(added by the BE layer/);
    assert.match(await call("bc_cat", { path: "objects/table/18#field-424242" }), /^\(No row for #field-424242 on this page\.\)/, "no such member anywhere: as before");
    // search: one hit, its layer named
    const hit = await call("bc_search", { query: "field: Enterprise No.", country: "BE" });
    assert.match(hit, /^1 results, keyword[^\n]*\n(?:## [^\n]+\n)?- Enterprise No\. \(field 11310 of Table 18 "Customer", BE layer, Text\[50\]\) path=objects\/table\/18#field-11310 \[keyword\]\n  Specifies the enterprise number of the customer\.$/m);
    assert.match(await call("bc_search", { query: "Domiciliation No." }), /Domiciliation No\. \(field 2000020 of Table 18 "Customer", BE layer/);
    assert.match(await call("bc_search", { query: "event: OnBeforeValidateEnterpriseNo" }), /event of Table 18 "Customer", BE layer, integration, 0 subscribers/);
    assert.match(await call("bc_search", { query: "field: Enterprise No.", country: "NL" }), /^No field named|^No pages match/, "the filter by country hides it elsewhere");
  } finally {
    await client.close();
  }
});

test("INSTALL.md gives the commands, the marketplace, the connectors and the Desktop config the plugin really has", () => {
  const guide = read("INSTALL.md");
  for (const c of [PLUGIN_CMD, PLUGIN_INSTALL_CMD, COPILOT_PLUGIN_CMD]) assert.ok(guide.includes(c), c);
  // claude plugin install <plugin>@<marketplace>, both names from the marketplace file
  const market = JSON.parse(read(".claude-plugin/marketplace.json"));
  assert.equal(PLUGIN_INSTALL_CMD, `claude plugin install ${market.plugins[0].name}@${market.name}`);
  const repo = JSON.parse(read("plugin/.claude-plugin/plugin.json")).repository.replace(/^https:\/\/github\.com\//, "");
  assert.ok(PLUGIN_CMD.endsWith(` ${MARKETPLACE_URL}`) && guide.includes(`\n   ${repo}\n`), "Claude Code adds the hosted marketplace (D128); claude.ai pastes the plugin's repository");
  const mcp = JSON.parse(read("plugin/.mcp.json")).mcpServers as Record<string, { command?: string; args?: string[] }>;
  for (const name of Object.keys(mcp)) assert.ok(guide.includes(`**${name}**`), `INSTALL.md names the connector ${name}`);
  const local = mcp["bc-observatory"];
  assert.ok(guide.includes(`"command": "${local.command}"`) && guide.includes(`"args": ${JSON.stringify(local.args).replace(/,/g, ", ")}`), "the Desktop config is the plugin's command");
  // every guide in the chooser exists, and each guide has the parts a reader relies on
  for (const [, anchor] of guide.matchAll(/\]\(#([a-z0-9-]+)\)/g)) {
    const heading = [...guide.matchAll(/^#{2,3} (.+)$/gm)].map((m) => m[1].toLowerCase().replace(/[^a-z0-9 -]/g, "").replace(/ /g, "-"));
    assert.ok(heading.includes(anchor), `INSTALL.md has a heading for #${anchor}`);
  }
  // D124: a fifth guide (VS Code) once the owner's check passed; every guide has its own "Something went wrong"
  const guides = VSCODE_PLUGIN ? 5 : 4;
  for (const part of ["Before you start", "Check that it works", "Something went wrong", "Remove it"]) assert.equal(guide.split(`### ${part}`).length - 1, guides, `${guides} guides have "${part}"`);
  assert.ok(read("README.md").includes("INSTALL.md") && read("plugin/README.md").includes("INSTALL.md"), "both READMEs link INSTALL.md");
  assert.ok(mcpMarkdown({ server: "1", plugin: "1" }, "https://github.com/o/r", "https://example.test/").includes(installGuide("https://github.com/o/r")), "the MCP twin links INSTALL.md");
  for (const p of ["plugin/.claude-plugin/plugin.json", ".claude-plugin/marketplace.json"]) assert.match(read(p), /Connectors tab.*INSTALL\.md/, `${p} tells claude.ai users about the Connectors tab`);
});

test("D110 test 11: a server reading a local checkout prints no telemetry notice", async () => {
  const transport = new StdioClientTransport({ command: process.execPath, args: ["--import", "tsx", join(ROOT, "packages/mcp/src/server.ts")], env: { ...process.env, BC_OBSERVATORY_LOCAL: fixture() } as Record<string, string>, cwd: ROOT, stderr: "pipe" });
  let err = "";
  transport.stderr?.on("data", (d: Buffer) => { err += d.toString(); });
  const client = new Client({ name: "smoke", version: "0" });
  await client.connect(transport);
  try {
    await client.callTool({ name: "bc_search", arguments: { query: "customer" } });
    assert.doesNotMatch(err, /counts tool calls/);
  } finally { await client.close(); }
});

// ------------------------------------------------------------------------------------- D124: Node first, plugin first

const engines = () => (JSON.parse(read("packages/mcp/package.json")) as { engines: { node: string } }).engines.node;

test("D124 test 1: nodeMajor is the lowest major of an engines range", () => {
  assert.equal(nodeMajor("^22.23.4 || ^24.22.1 || >=26.12.1"), 22);
  assert.equal(nodeMajor(">=20"), 20);
  assert.equal(nodeMajor("^24.1.0 || ^22.5.0"), 22);
});

test("D124 test 2: NODE_REQUIREMENT names the engines floor's major", () => {
  assert.ok(NODE_REQUIREMENT.includes(`Node.js ${nodeMajor(engines())} or newer`), NODE_REQUIREMENT);
});

test("D124 test 3: no install text names another Node version, and every one uses the same phrase", () => {
  const major = nodeMajor(engines());
  for (const f of ["INSTALL.md", "README.md", "plugin/README.md", "site/src/lib/mcp.ts", "site/src/pages/mcp/index.astro"]) {
    const text = read(f);
    for (const m of text.matchAll(/Node(?:\.js)? (\d+) or (?:newer|higher)/g)) assert.equal(Number(m[1]), major, `${f}: "${m[0]}"`);
    assert.ok(!/\b20 or (newer|higher)\b/.test(text), `${f} still says 20 or newer`);
    if (!f.endsWith(".astro")) assert.ok(text.includes(NODE_REQUIREMENT), `${f} uses NODE_REQUIREMENT verbatim`);
  }
});

test("D124 test 4: every guide that needs Node says how to install it and to restart; Copilot CLI has a troubleshooting table", () => {
  const guide = read("INSTALL.md");
  const sections = guide.split(/^## /m).slice(1);
  let withNode = 0;
  for (const sec of sections) {
    const before = sec.split("### Before you start")[1]?.split(/^### /m)[0] ?? "";
    if (!/Node/.test(before)) continue;
    withNode++;
    const name = sec.split("\n")[0];
    for (const needle of ["winget install OpenJS.NodeJS.LTS", "brew install node", "restart"]) assert.ok(before.includes(needle), `${name}: "${needle}"`);
  }
  assert.ok(withNode >= 3, `Desktop, Claude Code and Copilot CLI name Node (${withNode})`);
  const copilot = sections.find((s) => s.startsWith("GitHub Copilot CLI"));
  assert.ok(copilot?.includes("### Something went wrong"), "Copilot CLI has Something went wrong");
});

test("D124 test 5: the README leads with the plugin", () => {
  const readme = read("README.md");
  assert.ok(readme.indexOf(PLUGIN_CMD) >= 0 && readme.indexOf(PLUGIN_CMD) < readme.indexOf(SERVER_CMD), "the plugin before the server-only command");
  for (const s of [COPILOT_PLUGIN_CMD, NODE_REQUIREMENT, CHECK_ASK]) assert.ok(readme.includes(s), s);
});

test("D124 test 6: installTabs has one tab per harness, Node where npx runs, and one-click links that carry the plugin's command", () => {
  const mcp = JSON.parse(read("plugin/.mcp.json")).mcpServers as Record<string, { command?: string; args?: string[] }>;
  const local = mcp["bc-observatory"];
  const tabs = installTabs("https://github.com/o/r", { vscodePlugin: false });
  assert.deepEqual(tabs.map((t) => t.id), ["claude-code", "copilot-cli", "vscode", "cursor", "claude-desktop", "other"]);
  for (const t of tabs) {
    const code = [...t.steps, ...(t.more ?? [])].map((s) => s.code).join("\n");
    if (t.node) assert.ok(/npx|plugin install/.test(code) || t.buttons.length > 0, `${t.id} needs Node, so it runs npx`);
  }
  assert.equal(tabs.find((t) => t.id === "claude-desktop")?.node, false, "chat needs no Node; the Desktop guide says part B does");
  const vscode = tabs.find((t) => t.id === "vscode")!;
  assert.equal(vscode.buttons.length, 1);
  assert.ok(vscode.buttons[0].href.startsWith("vscode:mcp/install?"), vscode.buttons[0].href);
  const vcfg = JSON.parse(decodeURIComponent(vscode.buttons[0].href.slice("vscode:mcp/install?".length)));
  assert.deepEqual(vcfg, { name: "bc-observatory", command: local.command, args: local.args });
  const cursor = tabs.find((t) => t.id === "cursor")!;
  assert.equal(cursor.buttons.length, 1);
  const prefix = "cursor://anysphere.cursor-deeplink/mcp/install?name=bc-observatory&config=";
  assert.ok(cursor.buttons[0].href.startsWith(prefix), cursor.buttons[0].href);
  const ccfg = JSON.parse(Buffer.from(decodeURIComponent(cursor.buttons[0].href.slice(prefix.length)), "base64").toString("utf8"));
  assert.deepEqual(ccfg, { command: local.command, args: local.args });
  const withPlugin = installTabs("https://github.com/o/r", { vscodePlugin: true }).find((t) => t.id === "vscode")!;
  assert.ok(withPlugin.steps[0].how.includes("Install Plugin From Source") && withPlugin.steps[0].code.includes("https://github.com/o/r"), "the VS Code plugin step leads once verified");
  assert.equal(withPlugin.buttons.length, 1, "the one-click server link stays as the fallback");
});

test("D124 test 7: the twin has one heading per tab, every tab's code, the Node phrase and the check", () => {
  const md = mcpMarkdown({ server: "1", plugin: "1" }, "https://github.com/o/r", "https://example.test/");
  for (const t of installTabs("https://github.com/o/r", { vscodePlugin: VSCODE_PLUGIN })) {
    assert.ok(md.includes(`### ${t.label}`), t.label);
    for (const s of [...t.steps, ...(t.more ?? [])]) assert.ok(md.includes(s.code), `${t.id}: ${s.client}`);
    for (const b of t.buttons) assert.ok(md.includes(b.href), `${t.id}: ${b.label}`);
  }
  assert.ok(md.includes(NODE_REQUIREMENT) && md.includes(CHECK_ASK));
});

// D105: the Claude Desktop extension (.mcpb) and the skills' missing-server rule
test("D105: the Desktop tab and INSTALL.md offer the extension, the skills say how to install, publish-mcp releases it", () => {
  assert.ok(MCPB_URL.endsWith("/releases/latest/download/bc-observatory.mcpb"), MCPB_URL);
  const desktop = installTabs("https://github.com/o/r", { vscodePlugin: VSCODE_PLUGIN }).find((t) => t.id === "claude-desktop")!;
  assert.ok(desktop.buttons.some((b) => b.href === MCPB_URL), "the Desktop tab has the download button");
  assert.ok(mcpMarkdown({ server: "1", plugin: "1" }, "https://github.com/o/r", "https://example.test/").includes(MCPB_URL), "the twin links the extension");
  const guide = read("INSTALL.md");
  assert.ok(guide.includes(MCPB_URL) && guide.includes("Settings > Extensions"), "INSTALL.md part B gives the extension");
  for (const d of readdirSync(new URL("plugin/skills/", root))) {
    const skill = read(`plugin/skills/${d}/SKILL.md`);
    assert.ok(skill.includes("waldo1001.github.io/waldo.BCObservatory/mcp/#install") && skill.includes("Do not invent object ids"), `${d} has the missing-server rule`);
  }
  assert.ok(read("plugin/README.md").includes(".mcpb"), "plugin/README.md names the extension");
  const wf = read(".github/workflows/publish-mcp.yml");
  const job = wf.slice(wf.indexOf("\n  mcpb:"));
  assert.ok(wf.includes("\n  mcpb:") && /needs: publish/.test(job) && /contents: write/.test(job), "a mcpb job after publish, with contents: write on it");
  assert.ok(job.includes("bc-observatory.mcpb") && job.includes("gh release"), "the job packs and releases the extension");
  assert.match(wf.slice(0, wf.indexOf("\njobs:")), /contents: read/, "the workflow's own permissions stay read");
});

// D126: BCQuality rules in the MCP: their own layer after Code, a type filter, and bc_get_object lists the rules naming an object
test("guidelines: a Quality rules layer after Code, type guideline, and the rules that name an object", async () => {
  const root = fixture();
  const page = (fm: Record<string, unknown>, body: string) => `---\n${Object.entries(fm).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join("\n")}\n---\n\n${body}\n`;
  const g = (p: string, title: string, objects: string[]) => writeText(join(root, "content", `guidelines/${p}.md`), page({ id: `guideline/${p}`, type: "guideline", title, summary: `${title}: the rule.`, tier: "official",
    tags: ["posting"], layer: "microsoft", kind: "rule", domain: "performance", links: { objects } }, `# ${title}`));
  g("microsoft/knowledge/performance/sales-post-loads-fewer-fields", "Sales-Post loads fewer fields with SetLoadFields", ["object/codeunit/80"]);
  g("microsoft/knowledge/performance/admin-pages-tolerate-lower-perf", "Admin pages tolerate lower performance discipline", ["object/codeunit/80"]);
  renderSearchIndex(join(root, "content"), join(root, "data"));
  const { client, call } = await connect({ BC_OBSERVATORY_LOCAL: root });
  try {
    const hits = await call("bc_search", { query: "sales-post", mode: "keyword" });
    assert.match(hits, /^## Code\n[\s\S]*^## Quality rules\n- Sales-Post loads fewer fields/m, "the rule prints under Quality rules, after Code");
    const only = await call("bc_search", { query: "admin pages", type: "guideline", mode: "keyword" });
    assert.match(only, /guidelines\/microsoft\/knowledge\/performance\/admin-pages-tolerate-lower-perf/);
    assert.doesNotMatch(only, /objects\//);
    const cu = await call("bc_get_object", { type: "codeunit", idOrName: "80" });
    assert.match(cu, /BCQuality rules naming this object:\n- Admin pages tolerate lower performance discipline · guidelines\/microsoft\/knowledge\/performance\/admin-pages-tolerate-lower-perf\n- Sales-Post loads fewer fields with SetLoadFields · guidelines\/microsoft\/knowledge\/performance\/sales-post-loads-fewer-fields$/);
    assert.doesNotMatch(await call("bc_get_object", { type: "table", idOrName: "18" }), /BCQuality rules naming/);
    assert.match(await call("bc_cat", { path: "guidelines/microsoft/knowledge/performance/admin-pages-tolerate-lower-perf" }), /# Admin pages tolerate lower performance discipline/);
    assert.match(await call("bc_ls", { path: "guidelines/microsoft/knowledge/performance" }), /admin-pages-tolerate-lower-perf/);
  } finally {
    await client.close();
  }
});

test("D128: the marketplace on Pages is the repository's marketplace with a git-subdir source, and the guides say how to clean up", () => {
  const hosted = JSON.parse(read("site/public/marketplace.json"));
  const market = JSON.parse(read(".claude-plugin/marketplace.json"));
  const plugin = JSON.parse(read("plugin/.claude-plugin/plugin.json"));
  assert.equal(hosted.name, market.name);
  assert.deepEqual(hosted.owner, market.owner);
  assert.equal(hosted.plugins.length, 1);
  assert.equal(market.plugins.length, 1);
  const [h] = hosted.plugins;
  const [m] = market.plugins;
  for (const k of ["name", "description", "version"] as const) assert.equal(h[k], m[k], `plugins[0].${k} is the same in both files`);
  assert.equal(h.version, plugin.version, "the entry's version is the plugin's");
  assert.equal(m.source, "./plugin", "the repository's marketplace keeps the relative source: claude.ai clones the repository");
  assert.deepEqual(h.source, { source: "git-subdir", url: `${plugin.repository}.git`, path: "plugin" }, "the hosted entry fetches only plugin/");
  assert.equal(MARKETPLACE_URL, `${plugin.homepage}marketplace.json`, "served at the site's root");
  assert.equal(PLUGIN_CMD, `claude plugin marketplace add ${MARKETPLACE_URL}`);
  assert.ok(PLUGIN_CMD_SPARSE.endsWith(" --sparse .claude-plugin plugin"), PLUGIN_CMD_SPARSE);
  const guide = read("INSTALL.md");
  for (const s of ["### Clean up the old marketplace", "temp_git_", "extraKnownMarketplaces", PLUGIN_CMD_SPARSE, "Git clone timed out after 120s"]) assert.ok(guide.includes(s), `INSTALL.md: ${s}`);
  for (const f of ["README.md", "plugin/README.md"]) assert.ok(read(f).includes("INSTALL.md#clean-up-the-old-marketplace"), `${f} links the clean-up`);
});
