import type { Scan, ScanError } from "@/types/api";
import { FIXTURE_NOW, image, repo, scan, secretScan } from "./fixtures";

const QUEUED_MS = 3_000;
const CHECK_MS = 12_000;

const never: Scan = {
  status: "none",
  scannedAt: null,
  dbUpdatedAt: null,
  counts: null,
  error: null,
  findings: [],
};

const clean: Scan = {
  ...scan,
  counts: { critical: 0, high: 0, medium: 0, low: 0 },
  findings: [],
};

function failed(error: ScanError): Scan {
  return { ...never, status: "failed", scannedAt: scan.scannedAt, error };
}

const BY_USER: Record<string, Scan> = {
  unchecked: never,
  clean,
  secret: secretScan,
  timeout: failed("timeout"),
  scannerdown: failed("scanner_down"),
  pullfailed: failed("pull_failed"),
  scanerror: failed("scan_error"),
};

const BY_STATUS = { none: never, failed: failed("timeout"), done: clean };

const PLATFORMS = repo.tags.flatMap(({ platforms }) => platforms);
const askedAt = new Map<string, number>();

export function ask(digest?: string, tag?: string) {
  repo.tags
    .flatMap((row) =>
      row.platforms.filter((p) => row.tag === tag || p.digest === digest),
    )
    .filter((p) => Date.now() - (askedAt.get(p.digest) ?? 0) >= CHECK_MS)
    .forEach((p) => {
      askedAt.set(p.digest, Date.now());
    });
}

export function scanOf(digest: string | null, user: string): Scan | undefined {
  const platform = PLATFORMS.find((p) => p.digest === digest);
  if (!platform?.vulns) return undefined;
  const last = image.platforms.some((p) => p.digest === digest)
    ? (BY_USER[user] ?? scan)
    : BY_STATUS[platform.vulns.status];
  const asked = askedAt.get(platform.digest);
  if (!asked) return last;
  const waited = Date.now() - asked;
  if (waited < QUEUED_MS) return { ...last, status: "queued" };
  if (waited < CHECK_MS) return { ...last, status: "running" };
  return { ...scan, scannedAt: FIXTURE_NOW.toISOString() };
}
