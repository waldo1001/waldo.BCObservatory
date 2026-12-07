// Types for bc-first.mjs, so the unit tests typecheck (D123).
export declare const REMINDER: string;
export declare const LEARN_REMINDER: string;
export declare const SKIP_HOSTS: string[];
export declare const LEARN_SEARCH: RegExp;
export declare function isBcQuestion(text: unknown): boolean;
export declare function observatoryTried(transcriptPath: unknown, read?: (path: string) => string): boolean;
export declare function decide(input: unknown, env: Record<string, string | undefined>, read?: (path: string) => string): string | null;
