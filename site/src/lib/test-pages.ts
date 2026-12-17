/**
 * Microsoft's test objects on the site (D134): pure helpers, no Astro imports, so tests/unit/test-apps-pages.test.ts runs
 * them. An object page of the test apps carries `test_role` in its frontmatter. Every one has its markdown twin (what the
 * MCP reads); only `library` objects also get an HTML page, and none of them is counted with the product's objects.
 */
type Fm = { test_role?: unknown; [k: string]: unknown } | null | undefined;
/** A page of Microsoft's test apps. */
export const isTestPage = (fm: Fm): boolean => !!fm?.test_role;
/** The HTML route is generated for product objects and for Library codeunits only (a storage decision, section 1). */
export const hasHtmlPage = (fm: Fm): boolean => !isTestPage(fm) || fm?.test_role === "library";
/** Entries of a content collection without the test pages. */
export const productObjects = <T extends { data: Fm }>(entries: T[]): T[] => entries.filter((e) => !isTestPage(e.data));
/** How many entries a section counts on the home page, in About and in llms.txt: test objects are not counted. */
export const countEntries = (entries: { data: Fm }[]): number => productObjects(entries).length;
