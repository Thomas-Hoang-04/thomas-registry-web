import { expect, test } from "vitest";
import { FIXTURE_NOW } from "@/mocks/fixtures";
import { expiry } from "./token-expiry";

function inDays(days: number) {
  return new Date(FIXTURE_NOW.getTime() + days * 86_400_000).toISOString();
}

test("a token with no expiry never expires", () => {
  expect(expiry(null, FIXTURE_NOW)).toBe("never");
});

test("a token expires soon within 7 days, and is expired after", () => {
  expect(expiry(inDays(35), FIXTURE_NOW)).toBe("later");
  expect(expiry(inDays(8), FIXTURE_NOW)).toBe("later");
  expect(expiry(inDays(7), FIXTURE_NOW)).toBe("soon");
  expect(expiry(inDays(3), FIXTURE_NOW)).toBe("soon");
  expect(expiry(inDays(0), FIXTURE_NOW)).toBe("expired");
  expect(expiry(inDays(-5), FIXTURE_NOW)).toBe("expired");
});
