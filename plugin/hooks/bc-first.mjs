// D123: before a web search or fetch about Business Central, remind the agent that the Observatory is connected.
// Also before a Learn MCP search (microsoft_docs_search, under any server name): the agent reached for it instead of bc_search
// when a BC fact check was a side check inside a larger task. Reading a page (microsoft_docs_fetch) is not reminded, and a
// Learn search after the session already called a bc_ tool is a legitimate fallback: no reminder (the hook reads the
// session transcript named in the hook input, read-only).
// A PreToolUse hook (plugin/hooks/hooks.json): reads the hook JSON on stdin, prints one JSON line or nothing, never
// blocks the tool, never writes, never calls the network. Plain ESM without dependencies: it runs from the installed
// plugin folder, which has no node_modules.
import { readFileSync, realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const REMINDER =
  "This looks like a Business Central question. The bc-observatory MCP server is connected and answers these with " +
  "evidence: call bc_search first (bc_whats_new for what is new, bc_get_object for one AL object). If its tools are " +
  'deferred, load them with ToolSearch "bc-observatory": deferred means available, not missing. Use the web only for ' +
  "what the Observatory has no answer to, and say so.";

/** The same nudge for a Learn MCP search: the Observatory first, Learn search only after it had no answer. */
export const LEARN_REMINDER =
  "This looks like a Business Central question, and you are about to search Microsoft Learn. The bc-observatory MCP " +
  "server is connected and answers these with evidence: call bc_search first (bc_get_object for one AL object, bc_brief " +
  'for the whole picture). If its tools are deferred, load them with ToolSearch "bc-observatory": deferred means ' +
  "available, not missing. Read a Learn page the Observatory points to with microsoft_docs_fetch. Search Learn only " +
  "when the Observatory had no answer (one retry with the exact object name or a keyword first), and say so.";

/** Hosts the Observatory itself hands out: fetching them is following the Observatory, not bypassing it. */
export const SKIP_HOSTS = ["learn.microsoft.com", "waldo1001.github.io"];

/** The Learn MCP's search under any server name (mcp__microsoft-learn-mcp__..., mcp__plugin_bc-observatory_microsoft-learn__...). */
export const LEARN_SEARCH = /^mcp__.+__microsoft_docs_search$/;

/**
 * A tool_use of a bc-observatory tool in the session transcript (JSONL): "name":"mcp__<server>__bc_search" followed by
 * "input". A tool schema listing ({"name":"mcp__...__bc_search","description":...}), which some transcripts embed, is
 * no call: it has "description" after the name. Checked against 1,528 real transcripts: it agrees with the strict
 * {"type":"tool_use","id":...,"name":...} shape on every one.
 */
const OBSERVATORY_CALL = /"name"\s*:\s*"mcp__[^"]*__bc_(search|brief|get_object|cat|ls|diff_object|localization|whats_new|blog_footprint)"\s*,\s*"input"\s*:/;

/** True when the session already called the Observatory. Unreadable or missing transcript: false (the nudge is harmless). */
export function observatoryTried(transcriptPath, read = (p) => readFileSync(p, "utf8")) {
  if (typeof transcriptPath !== "string" || !transcriptPath) return false;
  try { return OBSERVATORY_CALL.test(read(transcriptPath)); } catch { return false; }
}

const PATTERNS = [
  /\bbusiness ?central\b/i,
  /\bdynamics 365 bc\b/i,
  /\bdynamics nav\b/i,
  /\bBC ?[1-3][0-9]\b/,
  /\bAL (object|language|extension|code|developer)s?\b/i,
  /\b(codeunit|tableextension|pageextension|enumextension|reportextension)s?\b/i,
  /\brapid ?start\b/i,
  /\bconfiguration packages?\b/i,
  /\bBCApps\b/i,
  /\bAL-Go\b/i,
  /\bOn(After|Before)[A-Z]\w+/,
  /\/dynamics365\/business-central\//i,
];

/** True when the text reads as a Business Central question. "BC" alone is too common: it needs a version or a BC-only word. */
export function isBcQuestion(text) {
  return typeof text === "string" && PATTERNS.some((p) => p.test(text));
}

function hostOf(url) {
  try { return new URL(url).hostname.toLowerCase(); } catch { return null; }
}

/** The JSON line to print for one hook input, or null for nothing. */
export function decide(input, env, read) {
  if (env.BC_OBSERVATORY_HOOK === "0" || !input || typeof input !== "object") return null;
  const tool = input.tool_input;
  if (!tool || typeof tool !== "object") return null;
  let text, reminder = REMINDER;
  if (LEARN_SEARCH.test(String(input.tool_name))) {
    if (observatoryTried(input.transcript_path, read)) return null;
    text = tool.query;
    reminder = LEARN_REMINDER;
  } else if (input.tool_name === "WebSearch") text = tool.query;
  else if (input.tool_name === "WebFetch") {
    const host = hostOf(tool.url);
    if (!host || SKIP_HOSTS.includes(host)) return null;
    text = `${tool.url} ${tool.prompt ?? ""}`;
  } else return null;
  if (!isBcQuestion(text)) return null;
  return JSON.stringify({ hookSpecificOutput: { hookEventName: "PreToolUse", additionalContext: reminder } });
}

async function main() {
  let raw = "";
  for await (const chunk of process.stdin) raw += chunk;
  const line = decide(JSON.parse(raw), process.env);
  if (line) process.stdout.write(`${line}\n`);
}

const entry = process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
if (entry) main().catch(() => {}).finally(() => process.exit(0));
