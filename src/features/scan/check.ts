import type { Counts, Finding, Scan, ScanError } from "@/types/api";

export type FindingFilters = {
  levels: (keyof Counts)[];
  fixable: boolean;
  pkg: string;
};

export const REASON_KEYS = {
  timeout: "tooLong",
  scanner_down: "scannerDown",
  pull_failed: "pullFailed",
  scan_error: "checkFailed",
} as const satisfies Record<ScanError, string>;

export const FIX_STATUS: Record<string, "affected" | "willNotFix"> = {
  affected: "affected",
  will_not_fix: "willNotFix",
};

export function isOpen(scan: Scan | undefined) {
  return scan?.status === "queued" || scan?.status === "running";
}

export function splitRef(ref: string) {
  const colon = ref.lastIndexOf(":");
  return { name: ref.slice(0, colon), tag: ref.slice(colon + 1) };
}

export function findingKey({ id, pkg, installed }: Finding) {
  return `${id} ${pkg} ${installed}`;
}

export function visibleFindings(
  findings: Finding[],
  { levels, fixable, pkg }: FindingFilters,
) {
  const wanted = pkg.trim().toLowerCase();
  return findings.filter(
    (finding) =>
      levels.includes(finding.severity) &&
      (!fixable || finding.fixed !== null) &&
      finding.pkg.toLowerCase().includes(wanted),
  );
}
