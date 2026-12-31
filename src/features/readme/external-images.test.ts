import { expect, test } from "vitest";
import { readme } from "@/mocks/fixtures";
import { externalImages } from "./external-images";

test("images from sites that aren't listed and relative links count", () => {
  expect(
    externalImages(
      [
        "![Architecture](https://example.org/diagram.png)",
        "![Shot](./docs/shot.png)",
        "[![CI](https://example.org/ci.svg)](https://example.org/ci)",
        '<img alt="Logo" src="https://img.shields.io.example.org/logo.svg">',
      ].join("\n"),
    ),
  ).toBe(4);
});

test("badges and pictures from the three listed sites don't", () => {
  expect(
    externalImages(
      [
        "[![CI](https://github.com/me/app/actions/workflows/ci.yml/badge.svg)](https://github.com/me/app)",
        '<img alt="Kotlin" src="https://img.shields.io/badge/Kotlin-7F52FF">',
        "![Shot](https://raw.githubusercontent.com/me/app/main/shot.png)",
      ].join("\n"),
    ),
  ).toBe(0);
});

test("the hub's images, data: images, uploads in progress and links don't", () => {
  expect(externalImages(readme.markdown ?? "")).toBe(0);
  expect(
    externalImages(
      "![Dot](data:image/png;base64,iVBORw0=) ![Uploading a.png…]() [Docs](https://example.org)",
    ),
  ).toBe(0);
});
