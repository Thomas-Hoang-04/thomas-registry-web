import { expect, test } from "vitest";
import { readme } from "@/mocks/fixtures";
import { externalImages } from "./external-images";

test("images from other sites and relative links count, badges included", () => {
  expect(
    externalImages(
      [
        "![Architecture](https://example.org/diagram.png)",
        "![Shot](./docs/shot.png)",
        "[![CI](https://img.shields.io/ci.svg)](https://example.org/ci)",
      ].join("\n"),
    ),
  ).toBe(3);
});

test("the hub's images, data: images, uploads in progress and links don't", () => {
  expect(externalImages(readme.markdown ?? "")).toBe(0);
  expect(
    externalImages(
      "![Dot](data:image/png;base64,iVBORw0=) ![Uploading a.png…]() [Docs](https://example.org)",
    ),
  ).toBe(0);
});
