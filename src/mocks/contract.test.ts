import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { health, me } from "./fixtures";

const FIXTURES = { me, health };

function shape(value: unknown): unknown {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (typeof value !== "object") return typeof value;
  return Object.fromEntries(
    Object.entries(value).map(([key, field]) => [key, shape(field)]),
  );
}

test.each(
  Object.entries(FIXTURES),
)("the %s fixture has the contract's fields and types", (route, fixture) => {
  const contract = JSON.parse(
    readFileSync(`../contract/${route}.json`, "utf8"),
  );
  expect(shape(fixture)).toEqual(shape(contract));
});
