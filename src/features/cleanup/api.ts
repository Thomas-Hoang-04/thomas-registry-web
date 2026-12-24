import { api } from "@/lib/api";
import type { Removal, RuleFields, RuleMode } from "@/types/api";
import { fieldsOf } from "./rule";

const RULES_PATH = "/api/retention";
const PREVIEW_PATH = "/api/retention-preview";

export function saveRule(scope: string, mode: RuleMode, fields: RuleFields) {
  return api(`${RULES_PATH}/${scope}`, {
    method: "PUT",
    body: { mode, ...fieldsOf(fields) },
  });
}

export function removeRule(scope: string) {
  return api(`${RULES_PATH}/${scope}`, { method: "DELETE" });
}

export function previewRule(scope: string, fields: RuleFields) {
  return api<Removal[]>(`${PREVIEW_PATH}/${scope}`, {
    method: "POST",
    body: { mode: "preview", ...fieldsOf(fields) },
  });
}
