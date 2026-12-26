import type { useTranslations } from "next-intl";
import { platformLabel } from "@/features/image/config";
import type { createFormat } from "@/lib/format";
import type { Counts, Finding } from "@/types/api";
import { FIX_STATUS, REASON_KEYS } from "../check";
import type { Report, ReportPlatform } from "./report";

const NONE = "—";
const LEVELS = ["critical", "high", "medium", "low"] as const;

export type Words = {
  t: ReturnType<typeof useTranslations<never>>;
  format: ReturnType<typeof createFormat>;
};

export type IssueText = {
  severity: keyof Counts;
  url: string | null;
  cells: string[];
  title: string;
  description: string;
  facts: string;
};

export type ReportText = ReturnType<typeof reportText>;

function checked({ scannedAt, dbUpdatedAt, error }: ReportPlatform, w: Words) {
  if (error)
    return w.t("image.failedReason", {
      reason: w.t(`security.${REASON_KEYS[error]}`),
    });
  if (!scannedAt) return w.t("security.notChecked");
  const time = w.format.dateTime(new Date(scannedAt));
  return dbUpdatedAt
    ? w.t("image.checkedWithData", {
        time,
        date: w.format.date(new Date(dbUpdatedAt)),
      })
    : w.t("image.checked", { time });
}

function fixStatus({ fixed, fixStatus: status }: Finding, { t }: Words) {
  if (fixed || !status) return null;
  const key = FIX_STATUS[status];
  return key ? t(`image.fixStatus.${key}`) : status;
}

function issue(finding: Finding, { t, format }: Words): IssueText {
  const { cvssScore, cvssVector, publishedAt, installed, paths } = finding;
  const noFix = installed ? t("image.noFix") : NONE;
  const places = paths.length > 0 ? paths.join(", ") : t("image.osPackage");
  const facts = [
    cvssScore && `${cvssScore} · ${cvssVector}`,
    publishedAt &&
      `${t("image.detail.published")} ${format.date(new Date(publishedAt))}`,
    fixStatus(finding, { t, format }),
    `${t("image.detail.foundIn")} ${places}`,
  ];
  return {
    severity: finding.severity,
    url: finding.url?.startsWith("https://") ? finding.url : null,
    cells: [
      finding.id,
      t(`severity.${finding.severity}`),
      finding.pkg,
      installed || NONE,
      finding.fixed ?? noFix,
    ],
    title: finding.title ?? "",
    description: finding.description ?? "",
    facts: facts.filter(Boolean).join(" · "),
  };
}

export function reportText(report: Report, words: Words) {
  const { t, format } = words;
  const { image, registry, madeAt, platforms } = report;
  return {
    kind: t("image.report.title"),
    image,
    made: `${registry} · ${t("image.report.made", { time: format.dateTime(new Date(madeAt)) })}`,
    summary: {
      head: [
        t("image.platform"),
        ...LEVELS.map((level) => t(`severity.${level}`)),
      ],
      rows: platforms.map((platform) => [
        platformLabel(platform),
        ...LEVELS.map((level) => String(platform.counts?.[level] ?? NONE)),
      ]),
    },
    head: [
      t("image.col.issue"),
      t("image.col.level"),
      t("image.col.package"),
      t("image.col.yourVersion"),
      t("image.col.fixedIn"),
    ],
    platforms: platforms.map((platform) => ({
      label: platformLabel(platform),
      digest: platform.digest,
      checked: checked(platform, words),
      clean: platform.counts && t("security.ok"),
      issues: platform.findings.map((finding) => issue(finding, words)),
    })),
  };
}
