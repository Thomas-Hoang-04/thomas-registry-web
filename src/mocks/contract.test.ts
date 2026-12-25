import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import {
  accounts,
  activity,
  health,
  image,
  me,
  mfa,
  mfaLogin,
  overview,
  passkeys,
  readme,
  readmeImage,
  repo,
  repos,
  retention,
  scan,
  scans,
  tagsChanged,
  tokens,
} from "./fixtures";
import { removals } from "./removals";

const FIXTURES = {
  me,
  "mfa-login": mfaLogin,
  mfa,
  health,
  overview,
  repos,
  repo,
  image,
  accounts,
  activity,
  passkeys,
  readme,
  "readme-image": readmeImage,
  retention,
  "retention-preview": removals("_default", retention.default, retention.repos),
  scan,
  scans,
  "tags-changed": tagsChanged,
  tokens,
};
const MAPS = new Set(["labels"]);

function shape(value: unknown, other: unknown): unknown {
  if (value === null || other === null) return "null";
  if (Array.isArray(value) && Array.isArray(other))
    return value.length && other.length ? [shape(value[0], other[0])] : "array";
  if (typeof value !== "object") return typeof value;
  const fields = (other ?? {}) as Record<string, unknown>;
  return Object.fromEntries(
    Object.entries(value).map(([key, field]) => [
      key,
      MAPS.has(key) ? "map" : shape(field, fields[key]),
    ]),
  );
}

test.each(
  Object.entries(FIXTURES),
)("the %s fixture has the contract's fields and types", (route, fixture) => {
  const contract = JSON.parse(
    readFileSync(`../contract/${route}.json`, "utf8"),
  );
  expect(shape(fixture, contract)).toEqual(shape(contract, fixture));
});
