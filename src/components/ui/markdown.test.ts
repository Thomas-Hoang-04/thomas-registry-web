import { createElement } from "react";
import { expect, test } from "vitest";
import { slug, textOf } from "./markdown";

test("a heading's text joins its words and inline code", () => {
  expect(textOf(["Set ", createElement("code", null, "SMTP_HOST")])).toBe(
    "Set SMTP_HOST",
  );
});

test("a heading's id keeps letters, digits and hyphens, in lower case", () => {
  expect(slug("Run it")).toBe("run-it");
  expect(slug("notiguide/backend")).toBe("notiguidebackend");
  expect(slug("Cách chạy")).toBe("cách-chạy");
});
