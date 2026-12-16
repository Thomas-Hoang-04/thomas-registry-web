import { expect, test } from "vitest";
import { isMarkdown } from "./markdown-file";

test("a .md or .markdown name is a README, whatever its case", () => {
  const names = [
    "README.md",
    "NOTES.MARKDOWN",
    "shot.png",
    "a.md.png",
    "README",
  ];
  expect(names.filter((name) => isMarkdown(new File([], name)))).toEqual([
    "README.md",
    "NOTES.MARKDOWN",
  ]);
});
