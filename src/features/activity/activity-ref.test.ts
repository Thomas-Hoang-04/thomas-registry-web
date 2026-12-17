import { expect, test } from "vitest";
import type { ActivityRow } from "@/types/api";
import { activityRef } from "./activity-ref";

const DIGEST =
  "sha256:3f2a9c1e5b7d4f608192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d69c1e";

const PUSH: ActivityRow = {
  id: 1,
  at: "2026-11-12T03:00:00Z",
  action: "push",
  repo: "team/app",
  tag: "1.4.2",
  digest: DIGEST,
  actor: "minh",
  client: null,
  tagExists: true,
  unexpected: null,
};

test("a tag links to its Image page, and drops the repository inside it", () => {
  const href = "/r/team/app/-/tags/1.4.2";
  expect(activityRef(PUSH, false)).toEqual({ text: "team/app:1.4.2", href });
  expect(activityRef(PUSH, true)).toEqual({ text: "1.4.2", href });
});

test("a row with no tag shows its short ID and links by digest", () => {
  const pull = { ...PUSH, tag: null };
  const href = `/r/team/app/-/images/${DIGEST}`;
  expect(activityRef(pull, false)).toEqual({ text: "team/app@3f2a9c1", href });
  expect(activityRef(pull, true)).toEqual({ text: "3f2a9c1", href });
});

test("a tag or image that is gone has no link", () => {
  expect(activityRef({ ...PUSH, tagExists: false }, false).href).toBe(null);
  expect(activityRef({ ...PUSH, tag: null, tagExists: false }, true).href).toBe(
    null,
  );
});
