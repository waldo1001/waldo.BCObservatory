/**
 * What a test object is (D134, `test_role` in the object frontmatter): pure functions over an extracted object.
 *
 * - `test`    codeunit with `Subtype = Test` (the value is matched case-insensitively: one codeunit spells it `test`)
 * - `runner`  codeunit with `Subtype = TestRunner`
 * - `library` a codeunit that is neither, in a test-library app (app name contains "Test Library", "Test Libraries" or
 *             "TestLibraries": "Tests-TestLibraries" is the biggest) or whose name starts with "Library"
 * - `support` anything else in a test app: tables, pages, enums, permission sets, Install and Upgrade codeunits and
 *             plain codeunits that are no library
 * Only objects of the `tests` snapshot are asked; a product object has no role.
 */
import type { AlObject, AlProcedure } from "../code/extract.js";

export type TestRole = "test" | "runner" | "library" | "support";
export const TEST_ROLES: readonly TestRole[] = ["test", "runner", "library", "support"];

/** A property by name, case-insensitively (AL property names are); kept here so object.ts can import this file. */
const prop = (props: Record<string, string>, name: string): string | null => { const k = Object.keys(props).find((x) => x.toLowerCase() === name); return k === undefined ? null : props[k]; };
const LIBRARY_APP = /test[\s-]*librar(y|ies)/i;

export function testRole(o: Pick<AlObject, "type" | "name" | "properties">, appName: string): TestRole {
  if (o.type !== "codeunit") return "support";
  const subtype = (prop(o.properties, "subtype") ?? "").trim().toLowerCase();
  if (subtype === "test") return "test";
  if (subtype === "testrunner") return "runner";
  if (subtype === "install" || subtype === "upgrade") return "support";
  return LIBRARY_APP.test(appName) || /^library\b/i.test(o.name.trim()) ? "library" : "support";
}

/** The handler functions a procedure names in its `[HandlerFunctions('A,B')]` attributes, in order, without repeats. */
export function handlersOf(p: Pick<AlProcedure, "attributes">): string[] {
  const out: string[] = [];
  for (const a of p.attributes) {
    if (a.name.toLowerCase() !== "handlerfunctions") continue;
    for (const arg of a.args) for (const h of arg.replace(/^\s*'|'\s*$/g, "").split(",")) { const n = h.trim(); if (n && !out.includes(n)) out.push(n); }
  }
  return out;
}
