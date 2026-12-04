import { expect, test } from "vitest";
import { isCurrent } from "./nav";

test("Overview is current only on its own page", () => {
  expect(isCurrent("/", "/")).toBe(true);
  expect(isCurrent("/", "/repos")).toBe(false);
});

test("Repositories stays current on repository and image pages", () => {
  expect(isCurrent("/repos", "/repos")).toBe(true);
  expect(isCurrent("/repos", "/r/team/app/-/tags/1.4.2")).toBe(true);
  expect(isCurrent("/repos", "/reposx")).toBe(false);
});

test("a section is current on its sub-pages", () => {
  expect(isCurrent("/settings", "/settings/account")).toBe(true);
  expect(isCurrent("/activity", "/settings")).toBe(false);
});
