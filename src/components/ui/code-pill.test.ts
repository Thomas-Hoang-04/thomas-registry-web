import { expect, test } from "vitest";
import { pillDigest } from "./code-pill";

const DIGEST =
  "sha256:3f2a9c1e5b7d4f608192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d69c1e";

test("long sha256 digest shortens to first and last four hex characters", () => {
  expect(pillDigest(DIGEST)).toBe("sha256:3f2a…9c1e");
});

test("short values and non-digests stay unchanged", () => {
  expect(pillDigest("sha256:3f2a…9c1e")).toBeNull();
  expect(pillDigest("APP_ENV=production")).toBeNull();
});
