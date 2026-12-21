import { expect, test } from "vitest";
import type { Scope } from "@/types/api";
import { readyScopes } from "./scopes";

function row(pattern: string, access: Scope["access"] = "pull") {
  return { key: pattern, pattern, access };
}

test("empty rows are left out, and the rest are sent as typed", () => {
  expect(
    readyScopes([row("aibox/*", "push"), row(""), row("hub.web/api_1-x")]),
  ).toEqual([
    { pattern: "aibox/*", access: "push" },
    { pattern: "hub.web/api_1-x", access: "pull" },
  ]);
});

test("no pattern, or one with other characters, sends nothing", () => {
  expect(readyScopes([row("")])).toEqual([]);
  expect(readyScopes([row("aibox/*"), row("Aibox/*")])).toEqual([]);
  expect(readyScopes([row("ai box")])).toEqual([]);
});
