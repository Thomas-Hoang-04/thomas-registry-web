import type {
  QueuedCheck,
  RecentCheck,
  Scan,
  ScanError,
  Scans,
} from "@/types/api";
import {
  FIXTURE_NOW,
  image,
  me,
  repo,
  scan,
  scans,
  scansDown,
  secretScan,
} from "./fixtures";
import { moreScan, moreScans } from "./more";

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
  more: moreScan,
  secret: secretScan,
  timeout: failed("timeout"),
  scannerdown: failed("scanner_down"),
  pullfailed: failed("pull_failed"),
  scanerror: failed("scan_error"),
};

const SCANS_BY_USER: Record<string, Scans> = {
  empty: { ...scans, queue: [] },
  more: moreScans,
  scannerdown: scansDown,
};

const BY_STATUS = { none: never, failed: failed("timeout"), done: clean };

const PLATFORMS = repo.tags.flatMap(({ platforms }) => platforms);
const askedAt = new Map<string, number>();

export function ask(digest?: string, tag?: string) {
  const tagged = repo.tags
    .filter((row) => row.tag === tag)
    .flatMap(({ platforms }) => platforms.map((p) => p.digest));
  for (const asked of digest ? [digest] : tagged)
    if (!openStatus(asked)) askedAt.set(asked, Date.now());
}

function openStatus(
  digest: string,
  scanner: Scans["scanner"] = "up",
): QueuedCheck["status"] | undefined {
  const asked = askedAt.get(digest);
  if (!asked) return undefined;
  const waited = Date.now() - asked;
  if (scanner === "down" || waited < QUEUED_MS) return "queued";
  return waited < CHECK_MS ? "running" : undefined;
}

export function scanOf(digest: string | null, user: string): Scan | undefined {
  const platform = PLATFORMS.find((p) => p.digest === digest);
  if (!platform?.vulns) return undefined;
  const last = image.platforms.some((p) => p.digest === digest)
    ? (BY_USER[user] ?? scan)
    : BY_STATUS[platform.vulns.status];
  if (!askedAt.has(platform.digest)) return last;
  const status = openStatus(platform.digest, SCANS_BY_USER[user]?.scanner);
  if (status) return { ...last, status };
  return { ...scan, scannedAt: FIXTURE_NOW.toISOString() };
}

export function scansOf(user: string): Scans {
  const base = SCANS_BY_USER[user] ?? scans;
  const queue = [...base.queue];
  const again: RecentCheck[] = [];
  const recent: RecentCheck[] = [];
  for (const check of base.recent) {
    const { ref, digest, platform } = check;
    const status = openStatus(digest, base.scanner);
    if (status)
      queue.push({
        ref,
        digest,
        platform,
        reason: "manual",
        requestedBy: me.username,
        status,
      });
    else if (askedAt.has(digest))
      again.push({
        ...check,
        counts: scan.counts,
        error: null,
        tookMs: CHECK_MS - QUEUED_MS,
        finishedAt: FIXTURE_NOW.toISOString(),
      });
    else recent.push(check);
  }
  return { ...base, queue, recent: [...again, ...recent] };
}
