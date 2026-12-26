import { readFileSync } from "node:fs";
import { createTranslator } from "next-intl";
import { expect, test, vi } from "vitest";
import { createFormat } from "@/lib/format";
import messages from "@/messages/vi.json";
import { FIXTURE_NOW, image, scan } from "@/mocks/fixtures";
import type { Scan } from "@/types/api";
import { fileName, type Report } from "./report";
import { reportCsv } from "./report-csv";
import { reportHtml } from "./report-html";
import { printable, reportPdf } from "./report-pdf";
import { reportText } from "./report-text";

const [AMD64, ARM64] = image.platforms;
const FAILED: Scan = { ...scan, counts: null, error: "timeout", findings: [] };
const [ISSUE] = scan.findings;

function report(first: Scan, second: Scan = FAILED): Report {
  return {
    image: "notiguide/backend:2.3.0",
    registry: "registry.tom-box.stream",
    digest: image.digest,
    madeAt: FIXTURE_NOW.toISOString(),
    platforms: [
      { os: "linux", arch: "amd64", variant: null, digest: AMD64.digest },
      { os: "linux", arch: "arm64", variant: "v8", digest: ARM64.digest },
    ].map((platform, i) => ({ ...platform, ...(i === 0 ? first : second) })),
  };
}

function words(first: Scan, second?: Scan) {
  const t = createTranslator({ locale: "vi", messages });
  const time = createTranslator({ locale: "vi", messages, namespace: "time" });
  const format = createFormat("vi", time, FIXTURE_NOW);
  return reportText(report(first, second), { t, format });
}

test("the CSV has a row for each issue, one for a failed platform, and no formulas", () => {
  const title = '=HYPERLINK("https://example.com")';
  const csv = reportCsv(report({ ...scan, findings: [{ ...ISSUE, title }] }));
  const lines = csv.trimEnd().split("\r\n");
  expect(lines).toHaveLength(3);
  expect(lines[1]).toContain(`"'=HYPERLINK(""https://example.com"")"`);
  expect(lines[2]).toContain('"linux/arm64"');
  expect(lines[2]).toContain('"timeout"');
});

test("the HTML page is in the reader's language and shows an issue's text as text", () => {
  const title = "<script>alert(1)</script>";
  const text = words({
    ...scan,
    findings: [{ ...ISSUE, title, url: "javascript:alert(1)" }],
  });
  const page = reportHtml(text, "vi");
  expect(page).toContain('<html lang="vi">');
  expect(page).toContain("Nghiêm trọng");
  expect(page).toContain("Kiểm tra thất bại · Quá thời gian");
  expect(page).toContain("&lt;script&gt;");
  expect(page).not.toContain("<script");
  expect(page).not.toContain("javascript:");
});

test("the PDF is made, and a character its font lacks becomes a question mark", async () => {
  vi.stubGlobal(
    "fetch",
    async (path: string) => new Response(readFileSync(`public${path}`)),
  );
  const file = await reportPdf(words(scan, scan));
  expect(await file.slice(0, 5).text()).toBe("%PDF-");
  expect(printable("Mức độ".normalize("NFD"))).toBe("Mức độ");
  expect(printable("“Café” → 漏洞\t1")).toBe("“Café” -> ?? 1");
});

test("the file is named after the image", () => {
  expect(fileName(report(scan), "pdf")).toBe(
    "security-report-notiguide-backend-2.3.0.pdf",
  );
});
