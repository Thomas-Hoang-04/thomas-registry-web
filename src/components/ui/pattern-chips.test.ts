import { expect, test } from "vitest";
import { addPattern } from "./pattern-chips";

test("a new pattern is trimmed and added at the end", () => {
  expect(addPattern(["latest"], "  release-* ")).toEqual([
    "latest",
    "release-*",
  ]);
});

test("an empty or repeated pattern leaves the list as it was", () => {
  expect(addPattern(["latest", "v*"], "   ")).toEqual(["latest", "v*"]);
  expect(addPattern(["latest", "v*"], "v*")).toEqual(["latest", "v*"]);
});
