import { platformLabel } from "@/features/image/config";
import type { Finding } from "@/types/api";
import type { Report, ReportPlatform } from "./report";

const BYTE_ORDER_MARK = "\uFEFF";
const FORMULA = /^[=+\-@\t\r]/;

type Cell = string | number | null | undefined;

function columns(
  { image }: Report,
  platform: ReportPlatform,
  finding?: Finding,
): Record<string, Cell> {
  return {
    image,
    platform: platformLabel(platform),
    digest: platform.digest,
    checkedAt: platform.scannedAt,
    status: platform.status,
    error: platform.error,
    id: finding?.id,
    severity: finding?.severity,
    package: finding?.pkg,
    installed: finding?.installed,
    fixed: finding?.fixed,
    fixStatus: finding?.fixStatus,
    cvssScore: finding?.cvssScore,
    cvssVector: finding?.cvssVector,
    publishedAt: finding?.publishedAt,
    title: finding?.title,
    description: finding?.description,
    paths: finding?.paths.join("\n"),
    url: finding?.url,
  };
}

function quoted(cell: Cell) {
  const text = String(cell ?? "");
  const safe = FORMULA.test(text) ? `'${text}` : text;
  return `"${safe.replaceAll('"', '""')}"`;
}

export function reportCsv(report: Report) {
  const rows = report.platforms.flatMap((platform) =>
    platform.findings.length > 0
      ? platform.findings.map((finding) => columns(report, platform, finding))
      : [columns(report, platform)],
  );
  const lines = [Object.keys(rows[0]), ...rows.map(Object.values<Cell>)];
  return `${BYTE_ORDER_MARK}${lines.map((line) => line.map(quoted).join()).join("\r\n")}\r\n`;
}
