import { expect, test } from "vitest";
import { fieldsOf, isReady, sameFields } from "./rule";

const RULE = { keepNewest: 10, olderThanDays: 30, protect: ["latest", "v*"] };

test("a rule is ready with whole numbers in range, and no age limit counts", () => {
  expect(isReady(RULE)).toBe(true);
  expect(isReady({ ...RULE, keepNewest: 0 })).toBe(true);
  expect(isReady({ ...RULE, olderThanDays: null })).toBe(true);
});

test("an empty, negative, broken or too large number is not ready", () => {
  expect(isReady({ ...RULE, keepNewest: null })).toBe(false);
  expect(isReady({ ...RULE, keepNewest: -1 })).toBe(false);
  expect(isReady({ ...RULE, keepNewest: 1000 })).toBe(false);
  expect(isReady({ ...RULE, olderThanDays: 0 })).toBe(false);
  expect(isReady({ ...RULE, olderThanDays: 1.5 })).toBe(false);
  expect(isReady({ ...RULE, olderThanDays: 3651 })).toBe(false);
});

test("two rules are the same by their three fields alone", () => {
  const saved = { ...RULE, mode: "live", updatedBy: "thomas" };
  expect(sameFields(saved, RULE)).toBe(true);
  expect(sameFields(saved, { ...RULE, protect: ["latest"] })).toBe(false);
  expect(fieldsOf(saved)).toEqual(RULE);
});
