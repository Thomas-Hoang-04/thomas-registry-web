import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ReactMarkdown from "react-markdown";
import { expect, test } from "vitest";
import { HTML_PLUGINS, safeUrl, slug, textOf } from "./markdown";

const CENTER = 'align="center"';
const UNSAFE = 'onerror="alert(1)" style="top:0" name="body"';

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

function html(markdown: string) {
  return renderToStaticMarkup(
    createElement(
      ReactMarkdown,
      { rehypePlugins: HTML_PLUGINS, urlTransform: safeUrl },
      markdown,
    ),
  );
}

test("the HTML that GitHub allows is kept", () => {
  expect(html(`<p ${CENTER}><kbd>Ctrl</kbd></p>`)).toBe(
    `<p ${CENTER}><kbd>Ctrl</kbd></p>`,
  );
  expect(html("<details><summary>More</summary>Text</details>")).toBe(
    "<details><summary>More</summary>Text</details>",
  );
  expect(
    html('<img src="https://img.shields.io/a" alt="A" width="80">'),
  ).toContain('<img src="https://img.shields.io/a" alt="A" width="80"/>');
});

test("HTML that runs, looks or asks for something is dropped", () => {
  expect(html("<script>alert(1)</script><style>p{color:red}</style>")).toBe("");
  expect(
    html(`<img src="https://img.shields.io/a" alt="A" ${UNSAFE}>`),
  ).toContain('<img src="https://img.shields.io/a" alt="A"/>');
  expect(html('<a href="javascript:alert(1)">Go</a>')).toBe("<p><a>Go</a></p>");
  expect(html('<iframe src="https://example.org"></iframe>')).toBe("");
  expect(html("<form><button>Sign in</button></form>")).toBe("Sign in");
});

test("a quote that opens with a kind is an alert, and any other isn't", () => {
  expect(html("> [!TIP]\n> Pin the tag.")).toContain(
    '<blockquote data-alert="tip">',
  );
  expect(html("> [!TIP]\n> Pin the tag.")).not.toContain("[!TIP]");
  expect(html("> Pin the tag.")).not.toContain("data-alert");
  expect(html('<blockquote data-alert="tip">Hi</blockquote>')).not.toContain(
    "data-alert",
  );
});
