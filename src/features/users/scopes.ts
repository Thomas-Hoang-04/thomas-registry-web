import type { Scope } from "@/types/api";

const PATTERN = /^[a-z0-9._/*-]+$/;

export const EMPTY_SCOPE: Scope = { pattern: "", access: "pull" };

export type ScopeRow = Scope & { key: string };

export function newRow(scope: Scope): ScopeRow {
  return { ...scope, key: crypto.randomUUID() };
}

export function validPattern(pattern: string) {
  return PATTERN.test(pattern);
}

export function readyScopes(rows: ScopeRow[]): Scope[] {
  const filled = rows.filter(({ pattern }) => pattern !== "");
  return filled.every(({ pattern }) => validPattern(pattern))
    ? filled.map(({ pattern, access }) => ({ pattern, access }))
    : [];
}
