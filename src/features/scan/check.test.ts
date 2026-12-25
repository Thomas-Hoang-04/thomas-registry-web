import { expect, test } from "vitest";
import { scan } from "@/mocks/fixtures";
import type { Scan } from "@/types/api";
import { findingKey, isOpen, splitRef, visibleFindings } from "./check";

const ALL = { levels: ["critical", "high", "medium", "low"], pkg: "" } as const;

function packages(filters: Partial<Parameters<typeof visibleFindings>[1]>) {
  return visibleFindings(scan.findings, {
    ...ALL,
    levels: [...ALL.levels],
    fixable: false,
    ...filters,
  }).map(({ pkg }) => pkg.split(":").at(-1));
}

test("the level, fix and package filters work together, in the API's order", () => {
  expect(packages({ levels: ["critical", "high"] })).toEqual([
    "commons-text",
    "gson",
    "netty-codec-http2",
  ]);
  expect(packages({ levels: ["medium", "low"], fixable: true })).toEqual([
    "netty-codec-http",
    "commons-compress",
  ]);
  expect(packages({ pkg: " NETTY " })).toEqual([
    "netty-codec-http2",
    "netty-codec-http",
  ]);
  expect(packages({ levels: [] })).toEqual([]);
});

test("one issue in two packages or versions is two rows", () => {
  const [first] = scan.findings;
  const keys = [first, { ...first, installed: "1.8" }, { ...first, pkg: "x" }];
  expect(new Set(keys.map(findingKey)).size).toBe(3);
});

test("a check is open while it waits or runs", () => {
  const open = (status: Scan["status"]) => isOpen({ ...scan, status });
  expect(open("queued") && open("running")).toBe(true);
  expect(open("none") || open("done") || open("failed")).toBe(false);
  expect(isOpen(undefined)).toBe(false);
});

test("a check's ref is the repository, then the tag", () => {
  expect(splitRef("notiguide/backend:2.3.0")).toEqual({
    name: "notiguide/backend",
    tag: "2.3.0",
  });
});
