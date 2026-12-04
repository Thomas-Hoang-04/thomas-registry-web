import type { Health, Me, Overview } from "@/types/api";

export const FIXTURE_NOW = new Date("2026-10-26T16:30:00+07:00");

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const MB = 1_000_000;

function ago(ms: number) {
  return new Date(FIXTURE_NOW.getTime() - ms).toISOString();
}

export const me: Me = {
  username: "thomas",
  admin: true,
  passkeyCount: 4,
  registryHost: "registry.example.com",
};

export const member: Me = {
  username: "minh",
  admin: false,
  passkeyCount: 1,
  registryHost: "registry.example.com",
};

export const health: Health = {
  registry: "up",
  lastSyncAt: ago(2 * MINUTE),
};

export const healthDown: Health = {
  registry: "down",
  lastSyncAt: ago(13 * HOUR + 30 * MINUTE),
};

export const overview: Overview = {
  repositories: 7,
  tags: 26,
  images: 19,
  storedBytes: 1_700 * MB,
  diskTotalBytes: 45_000 * MB,
  diskFreeBytes: 31_200 * MB,
  recentPushes: [
    {
      repo: "notiguide/backend",
      tag: "2.3.0",
      digest: "sha256:3f2a9c1e",
      pushedBy: "thomas",
      pushedAt: ago(3 * HOUR),
      alsoLatest: true,
    },
    {
      repo: "notiguide/backend",
      tag: "dev-7f3c2a1",
      digest: "sha256:0b6c5d18",
      pushedBy: "thomas",
      pushedAt: ago(26 * HOUR),
      alsoLatest: false,
    },
    {
      repo: "notiguide/admin-web",
      tag: "1.8.1",
      digest: "sha256:91c077ab",
      pushedBy: "thomas",
      pushedAt: ago(28 * HOUR),
      alsoLatest: true,
    },
    {
      repo: "notiguide/client-web",
      tag: "0.9.4",
      digest: "sha256:5be80d42",
      pushedBy: "minh",
      pushedAt: ago(2 * DAY),
      alsoLatest: true,
    },
    {
      repo: "hub/api",
      tag: "1.0.0",
      digest: "sha256:c41d2e90",
      pushedBy: "thomas",
      pushedAt: ago(4 * DAY),
      alsoLatest: false,
    },
  ],
  gc: {
    finishedAt: ago(22 * DAY + 13 * HOUR + 30 * MINUTE),
    dryRun: false,
    result: "ok",
    removedFiles: 17,
    nextRun: ago(-(5 * DAY + 10 * HOUR + 30 * MINUTE)),
  },
  needsAttention: [
    {
      repo: "notiguide/backend",
      tag: "2.3.0",
      digest: "sha256:3f2a9c1e",
      critical: 1,
      high: 2,
    },
    {
      repo: "infra/caddy",
      tag: "2.10.2",
      digest: "sha256:7d1e4a20",
      critical: 0,
      high: 2,
    },
    {
      repo: "jetson/edge-agent",
      tag: "0.6.1",
      digest: "sha256:a83f11c5",
      critical: 0,
      high: 1,
    },
  ],
  repoSizes: [
    { name: "jetson/edge-agent", sizeBytes: 690 * MB },
    { name: "notiguide/backend", sizeBytes: 412 * MB },
    { name: "notiguide/admin-web", sizeBytes: 236 * MB },
    { name: "hub/api", sizeBytes: 214 * MB },
    { name: "notiguide/client-web", sizeBytes: 188 * MB },
    { name: "infra/caddy", sizeBytes: 132 * MB },
    { name: "hub/web", sizeBytes: 71 * MB },
  ],
  lastSyncAt: ago(2 * MINUTE),
  stale: false,
};
