import { expect, test } from "vitest";
import { isDigest } from "./code-pill";

const DIGEST =
  "sha256:3f2a9c1e5b7d4f608192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d69c1e";

test("a full sha256 digest is a digest", () => {
  expect(isDigest(DIGEST)).toBe(true);
});

test("a short digest and other values are not", () => {
  expect(isDigest("3f2a9c1")).toBe(false);
  expect(isDigest("APP_ENV=production")).toBe(false);
});
