import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { LEARN_REMINDER, LEARN_SEARCH, REMINDER, decide, isBcQuestion, observatoryTried } from "../../plugin/hooks/bc-first.mjs";

const root = new URL("../../", import.meta.url);
const read = (p: string) => readFileSync(new URL(p, root), "utf8");
const script = fileURLToPath(new URL("plugin/hooks/bc-first.mjs", root));
const search = (query: string) => ({ tool_name: "WebSearch", tool_input: { query }, tool_use_id: "t1" });
const fetchOf = (url: string, prompt = "") => ({ tool_name: "WebFetch", tool_input: { url, prompt }, tool_use_id: "t2" });

test("D123: isBcQuestion matches Business Central words and leaves look-alikes alone", () => {
  for (const t of ["Business Central clear company data", "BC29 table 18", "AL codeunit 80 posting", "OnAfterPostSalesDoc subscribers", "BCApps pull request 13005", "AL-Go release", "RapidStart configuration package import", "configuration packages apply"])
    assert.ok(isBcQuestion(t), t);
  for (const t of ["Node.js LTS version", "bc command line calculator", "Python AL lib", "BC Hydro outage"])
    assert.ok(!isBcQuestion(t), t);
});

test("D123: a Business Central web search gets the reminder as PreToolUse context, and no permission decision", () => {
  const line = decide(search("Business Central clear company data event subscriber"), {});
  assert.ok(line);
  const out = JSON.parse(line!);
  assert.equal(out.hookSpecificOutput.hookEventName, "PreToolUse");
  assert.equal(out.hookSpecificOutput.additionalContext, REMINDER);
  assert.equal(out.hookSpecificOutput.permissionDecision, undefined);
});

test("D123: no reminder off topic, when switched off, for other tools, for the Observatory's own links, or on bad input", () => {
  assert.equal(decide(search("Node.js LTS version"), {}), null);
  assert.equal(decide(search("Business Central posting"), { BC_OBSERVATORY_HOOK: "0" }), null);
  assert.equal(decide({ tool_name: "Bash", tool_input: { command: "echo Business Central" } }, {}), null);
  assert.equal(decide(fetchOf("https://learn.microsoft.com/en-us/dynamics365/business-central/finance-setup", "Business Central setup"), {}), null);
  assert.equal(decide(fetchOf("https://waldo1001.github.io/waldo.BCObservatory/objects/table/18/", "Business Central"), {}), null);
  for (const bad of [null, {}, "WebSearch", { tool_name: "WebSearch" }, { tool_name: "WebFetch", tool_input: { url: "not a url" } }])
    assert.equal(decide(bad, {}), null, JSON.stringify(bad));
});

test("D123: a WebFetch elsewhere about Business Central gets the reminder", () => {
  const line = decide(fetchOf("https://example.com/blog", "summarise the Business Central part"), {});
  assert.equal(JSON.parse(line!).hookSpecificOutput.additionalContext, REMINDER);
});

test("D123: the script prints one JSON line for a Business Central search and stays silent on bad stdin", () => {
  const bad = spawnSync(process.execPath, [script], { input: "not json", encoding: "utf8" });
  assert.equal(bad.status, 0);
  assert.equal(bad.stdout, "");
  const ok = spawnSync(process.execPath, [script], { input: JSON.stringify(search("Business Central clear company data event subscriber")), encoding: "utf8", env: { PATH: process.env.PATH } });
  assert.equal(ok.status, 0);
  const lines = ok.stdout.trim().split("\n");
  assert.equal(lines.length, 1);
  assert.equal(JSON.parse(lines[0]).hookSpecificOutput.additionalContext, REMINDER);
});

test("D123: plugin/hooks/hooks.json registers the hook on WebSearch, WebFetch and the Learn search, and its script exists", () => {
  const hooks = JSON.parse(read("plugin/hooks/hooks.json"));
  const entries = hooks.hooks.PreToolUse;
  assert.equal(entries.length, 1);
  assert.equal(entries[0].matcher, "WebSearch|WebFetch|mcp__.*__microsoft_docs_search");
  const command: string = entries[0].hooks[0].command;
  const file = command.match(/\$\{CLAUDE_PLUGIN_ROOT\}\/([^"\s]+)/)?.[1];
  assert.ok(file && existsSync(new URL(`plugin/${file}`, root)), command);
});

test("D123: the reminder names bc_search and ToolSearch, without em-dashes", () => {
  assert.ok(REMINDER.includes("bc_search") && REMINDER.includes("ToolSearch"));
  assert.doesNotMatch(REMINDER, /—/);
});

test("a Learn MCP search about Business Central gets the Learn nudge, under any server name; a Learn fetch or another Learn tool does not", () => {
  const learn = (name: string, query: string, transcript_path?: string) => ({ tool_name: name, tool_input: { query }, tool_use_id: "t3", transcript_path });
  for (const name of ["mcp__microsoft-learn-mcp__microsoft_docs_search", "mcp__plugin_bc-observatory_microsoft-learn__microsoft_docs_search"]) {
    assert.ok(LEARN_SEARCH.test(name), name);
    assert.equal(JSON.parse(decide(learn(name, "Business Central Automation API configuration package import"), {})!).hookSpecificOutput.additionalContext, LEARN_REMINDER);
    assert.equal(decide(learn(name, "Azure Functions timer trigger"), {}), null, "off topic");
    assert.equal(decide(learn(name, "Business Central posting"), { BC_OBSERVATORY_HOOK: "0" }), null, "switched off");
  }
  assert.equal(decide({ tool_name: "mcp__microsoft-learn-mcp__microsoft_docs_fetch", tool_input: { url: "https://learn.microsoft.com/dynamics365/business-central/x" } }, {}), null);
  assert.equal(decide(learn("mcp__microsoft-learn-mcp__microsoft_code_sample_search", "Business Central codeunit"), {}), null);
  assert.ok(!LEARN_SEARCH.test("mcp__other__microsoft_docs_search_extra"));
});

test("the Learn nudge says Observatory first, Learn search only after it had no answer, and fetch is fine; web search keeps its own text", () => {
  assert.ok(LEARN_REMINDER.includes("bc_search") && LEARN_REMINDER.includes("ToolSearch") && LEARN_REMINDER.includes("microsoft_docs_fetch") && LEARN_REMINDER.includes("had no answer"));
  assert.doesNotMatch(LEARN_REMINDER, /[\u2013\u2014]/);
  const out = JSON.parse(decide(search("Business Central clear company data"), {})!);
  assert.equal(out.hookSpecificOutput.additionalContext, REMINDER, "a web search still gets the web reminder");
});

test("a Learn search after the session already called the Observatory is a legitimate fallback: no nudge", () => {
  const call = (name: string) => JSON.stringify({ type: "assistant", message: { content: [{ type: "tool_use", id: "x", name, input: { query: "q" } }] } });
  const learnSearch = { tool_name: "mcp__microsoft-learn-mcp__microsoft_docs_search", tool_input: { query: "Business Central RapidStart" }, transcript_path: "/t.jsonl" };
  for (const name of ["mcp__plugin_bc-observatory_bc-observatory__bc_search", "mcp__bc-observatory__bc_get_object"])
    assert.equal(decide(learnSearch, {}, () => `${call("Bash")}\n${call(name)}\n`), null, name);
  // only a bc_ tool_use counts: ToolSearch, another server's search, and a transcript that merely mentions the name do not
  for (const text of [call("ToolSearch"), call("mcp__other__search"), JSON.stringify({ type: "user", message: "use bc_search please" })])
    assert.equal(JSON.parse(decide(learnSearch, {}, () => text)!).hookSpecificOutput.additionalContext, LEARN_REMINDER, text);
  // a tool schema listing inside a transcript is no call (the loose "name" match used to say "tried")
  const listed = '{"name":"mcp__plugin_bc-observatory_bc-observatory__bc_get_object","description":"Business Central AL object","input_schema":{},"defer_loading":true}';
  assert.equal(JSON.parse(decide(learnSearch, {}, () => listed)!).hookSpecificOutput.additionalContext, LEARN_REMINDER, "listed, never called: nudged");
  assert.equal(decide(learnSearch, {}, () => '{"type":"tool_use","id":"toolu_1","name":"mcp__bc-observatory__bc_search","input":{"query":"q"}}'), null, "called: silent");
  // no transcript, an unreadable one: the nudge stays (harmless)
  assert.equal(JSON.parse(decide({ ...learnSearch, transcript_path: undefined }, {})!).hookSpecificOutput.additionalContext, LEARN_REMINDER);
  assert.equal(observatoryTried("/nope.jsonl", () => { throw new Error("ENOENT"); }), false);
  // the check is for the Learn search only: a web search is nudged even after a bc_ call
  assert.ok(decide({ ...search("Business Central posting"), transcript_path: "/t.jsonl" }, {}, () => call("mcp__bc-observatory__bc_search")));
});
