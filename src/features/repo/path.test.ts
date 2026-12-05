import { expect, test } from "vitest";
import { splitRepoPath } from "./path";

test.each([
  [["notiguide", "backend"], "notiguide/backend", []],
  [
    ["notiguide", "backend", "-", "tags", "2.3.0"],
    "notiguide/backend",
    ["tags", "2.3.0"],
  ],
  [["alpine", "-", "activity"], "alpine", ["activity"]],
  [["-", "activity"], "", ["activity"]],
])("%j splits into %j and %j", (path, name, section) => {
  expect(splitRepoPath(path)).toEqual({ name, section });
});
