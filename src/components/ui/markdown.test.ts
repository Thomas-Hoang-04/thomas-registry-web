import { createElement } from "react";
import { expect, test } from "vitest";
import { safeUrl, slug, textOf } from "./markdown";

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

test("an image may be a data: URL, and a link may not", () => {
  expect(safeUrl("data:image/png;base64,iVBORw0=", "src")).toBe(
    "data:image/png;base64,iVBORw0=",
  );
  expect(safeUrl("data:image/png;base64,iVBORw0=", "href")).toBe("");
  expect(safeUrl("javascript:alert(1)", "src")).toBe("");
});
