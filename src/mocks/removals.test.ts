import { expect, test } from "vitest";
import { retention } from "./fixtures";
import { removals } from "./removals";

const names = (scope: string, keepNewest: number, days: number | null) =>
  removals(
    scope,
    { keepNewest, olderThanDays: days, protect: ["latest", "v*"] },
    retention.repos,
  ).map(({ repo, tag, rule }) => `${repo}:${tag} ${rule}`);

test("the saved general rule removes only the custom rule's tag", () => {
  const { keepNewest, olderThanDays } = retention.default;
  expect(names("_default", keepNewest, olderThanDays)).toEqual([
    "jetson/edge-agent:0.5.0 custom",
  ]);
});

test("a repository's preview takes the body, oldest tag first", () => {
  expect(names("notiguide/backend", 3, null)).toEqual([
    "notiguide/backend:2.1.4 custom",
    "notiguide/backend:2.2.0 custom",
    "notiguide/backend:2.2.1 custom",
  ]);
});
