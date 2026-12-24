import type { RuleFields } from "@/types/api";

export const KEEP_MAX = 999;
export const DAYS_MAX = 3650;

export type RuleDraft = Omit<RuleFields, "keepNewest"> & {
  keepNewest: number | null;
};

export function validKeep(keep: number | null) {
  return (
    Number.isInteger(keep) && Number(keep) >= 0 && Number(keep) <= KEEP_MAX
  );
}

export function validDays(days: number | null) {
  return (
    days === null || (Number.isInteger(days) && days >= 1 && days <= DAYS_MAX)
  );
}

export function isReady(draft: RuleDraft): draft is RuleFields {
  return validKeep(draft.keepNewest) && validDays(draft.olderThanDays);
}

export function fieldsOf<T extends RuleDraft>({
  keepNewest,
  olderThanDays,
  protect,
}: T): Pick<T, keyof RuleDraft> {
  return { keepNewest, olderThanDays, protect };
}

export function sameFields(a: RuleDraft, b: RuleDraft) {
  return JSON.stringify(fieldsOf(a)) === JSON.stringify(fieldsOf(b));
}
