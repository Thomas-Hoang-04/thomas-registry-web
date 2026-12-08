import { expect, test } from "vitest";
import { breaksRule, canChange } from "./password-rule";

const GOOD = "a-much-longer-password";

test.each([
  ["a short password", "short", false],
  ["printable ASCII", GOOD, false],
  ["an accent", "mật-khẩu-đủ-dài-rồi", true],
  ["a 73rd character", "a".repeat(73), true],
] as const)("the rule with %s", (_, password, broken) => {
  expect(breaksRule(password)).toBe(broken);
});

test.each([
  ["all three valid", "old", GOOD, GOOD, true],
  ["no current password", "", GOOD, GOOD, false],
  ["11 characters", "old", "a".repeat(11), "a".repeat(11), false],
  ["a mismatch", "old", GOOD, `${GOOD}!`, false],
] as const)("changing with %s", (_, current, next, again, allowed) => {
  expect(canChange(current, next, again)).toBe(allowed);
});
