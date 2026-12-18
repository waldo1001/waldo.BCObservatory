/**
 * The head of a spec under docs/specs/ (D135): the YAML frontmatter block with `---` on line 1 (`issue:`, `status:` read
 * by its first word) and the human `Status:` line in the body. One parser for `tests/unit/specs-frontmatter.test.ts` and
 * the daily run's probe (`scripts/daily-status.ts`), which finds an issue's spec through it.
 */
export interface SpecHead { frontmatter: boolean; issue?: string; status?: string; bodyStatus?: string }

/** `---` on line 1; bare scalars; a trailing ` # comment` is not part of the value; status is its first word. */
export function parseSpecHead(text: string): SpecHead {
  const bodyStatus = /^Status: (\w[\w-]*)/m.exec(text.replace(/^---\n[\s\S]*?\n---\n/, ""))?.[1].toLowerCase();
  const m = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(text);
  if (!m) return { frontmatter: false, bodyStatus };
  const scalar = (key: string) => {
    const v = new RegExp(`^${key}:[ \\t]*(.*)$`, "m").exec(m[1])?.[1].replace(/\s+#.*$/, "").trim();
    return v === undefined || v === "" ? undefined : v;
  };
  return { frontmatter: true, issue: scalar("issue"), status: /^[a-z][a-z-]*/i.exec(scalar("status") ?? "")?.[0].toLowerCase(), bodyStatus };
}

/** Spec paths listed under "Open specs, not yet implemented" in docs/HANDOFF.md: the entries `- **<name>** (`docs/specs/<slug>.md`, ...`. */
export function openSpecs(handoff: string): string[] {
  const open = /^## Open specs, not yet implemented\n([\s\S]*?)(?=^## )/m.exec(handoff)?.[1] ?? "";
  return [...open.matchAll(/^(?:- )?\*\*[^\n]*?\*\*\s*\(`(docs\/specs\/[a-z0-9-]+\.md)`/gm)].map((m) => m[1]);
}
