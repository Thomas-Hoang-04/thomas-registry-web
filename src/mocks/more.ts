import {
  accounts,
  overview,
  repo,
  retention,
  scan,
  scans,
  tokens,
} from "./fixtures";
import { removals } from "./removals";

const ROWS = 12;

function repeat<T>(rows: T[], rename: (n: number) => Partial<T>): T[] {
  return Array.from({ length: ROWS }, (_, n) => ({
    ...rows[n % rows.length],
    ...rename(n),
  }));
}

export const moreImages = repeat(overview.needsAttention, (n) => ({
  tag: `0.${n}.0`,
}));

export const moreTags = repeat(repo.tags, (n) => ({ tag: `0.${n}.0` }));

export const moreAccounts = [
  ...accounts,
  ...repeat(
    accounts.filter(({ role }) => role === "member"),
    (n) => ({ username: `friend-${n}` }),
  ),
  ...repeat(
    accounts.filter(({ role, canRemove }) => role === "system" && canRemove),
    (n) => ({ username: `robot-${n}` }),
  ),
];

export const moreTokens = repeat(tokens, (n) => ({
  id: `more-${n}`,
  name: `Laptop ${n}`,
}));

export const moreRules = repeat(retention.repos, (n) => ({
  name: `scratch/build-${n}`,
}));

export const moreRemovals = repeat(
  removals("_default", { ...retention.default, keepNewest: 1 }, []),
  (n) => ({ tag: `0.${n}.0` }),
);

export const moreScan = {
  ...scan,
  counts: { critical: 0, high: ROWS, medium: 0, low: 0 },
  findings: repeat(
    scan.findings.filter(({ severity }) => severity === "high"),
    (n) => ({ id: `CVE-2026-${1000 + n}` }),
  ),
};

export const moreScans = {
  ...scans,
  queue: repeat(scans.queue, (n) => ({
    ref: `scratch/build-${n}:1`,
    digest: `sha256:queue-${n}`,
  })),
  recent: repeat(scans.recent, (n) => ({
    ref: `scratch/build-${n}:1`,
    digest: `sha256:recent-${n}`,
  })),
};
