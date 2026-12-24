import { expect, test } from "vitest";
import { pageStart } from "./paging";

test("a page starts at a multiple of its size, whichever row it keeps", () => {
  expect(pageStart(0, 10, 18)).toBe(0);
  expect(pageStart(10, 10, 18)).toBe(10);
  expect(pageStart(15, 10, 18)).toBe(10);
  expect(pageStart(10, 5, 18)).toBe(10);
});

test("a page past the last row falls back to the last page", () => {
  expect(pageStart(50, 10, 50)).toBe(40);
  expect(pageStart(20, 10, 0)).toBe(0);
});
