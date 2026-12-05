import type { Health, Me, Overview, RepoPage, RepoSummary } from "@/types/api";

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
  registryHost: "registry.tom-box.stream",
};

export const member: Me = {
  username: "minh",
  admin: false,
  passkeyCount: 1,
  registryHost: "registry.tom-box.stream",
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

export const repos: RepoPage = {
  items: [
    {
      name: "notiguide/backend",
      tagCount: 6,
      sizeBytes: 412 * MB,
      pullCount: 128,
      lastPushedAt: ago(3 * HOUR),
      lastPushedBy: "thomas",
    },
    {
      name: "notiguide/admin-web",
      tagCount: 5,
      sizeBytes: 236 * MB,
      pullCount: 64,
      lastPushedAt: ago(28 * HOUR),
      lastPushedBy: "thomas",
    },
    {
      name: "notiguide/client-web",
      tagCount: 4,
      sizeBytes: 188 * MB,
      pullCount: 51,
      lastPushedAt: ago(2 * DAY),
      lastPushedBy: "minh",
    },
    {
      name: "hub/api",
      tagCount: 2,
      sizeBytes: 214 * MB,
      pullCount: 9,
      lastPushedAt: ago(4 * DAY),
      lastPushedBy: "thomas",
    },
    {
      name: "hub/web",
      tagCount: 2,
      sizeBytes: 71 * MB,
      pullCount: 9,
      lastPushedAt: ago(4 * DAY + MINUTE),
      lastPushedBy: "thomas",
    },
    {
      name: "infra/caddy",
      tagCount: 3,
      sizeBytes: 132 * MB,
      pullCount: 22,
      lastPushedAt: ago(14 * DAY),
      lastPushedBy: "thomas",
    },
    {
      name: "jetson/edge-agent",
      tagCount: 4,
      sizeBytes: 690 * MB,
      pullCount: 37,
      lastPushedAt: ago(21 * DAY),
      lastPushedBy: "lan",
    },
  ],
  total: 7,
  stale: false,
};

export const olderRepos: RepoSummary[] = [
  {
    name: "jetson/camera-bridge",
    tagCount: 3,
    sizeBytes: 58 * MB,
    pullCount: 12,
    lastPushedAt: ago(42 * DAY),
    lastPushedBy: "lan",
  },
  {
    name: "infra/postgres-backup",
    tagCount: 2,
    sizeBytes: 46 * MB,
    pullCount: 4,
    lastPushedAt: ago(60 * DAY),
    lastPushedBy: "thomas",
  },
  {
    name: "test/alpine",
    tagCount: 1,
    sizeBytes: 3.6 * MB,
    pullCount: 2,
    lastPushedAt: ago(90 * DAY),
    lastPushedBy: "thomas",
  },
  ...Array.from({ length: 15 }, (_, i) => ({
    name: `scratch/build-${String(i + 1).padStart(2, "0")}`,
    tagCount: 1,
    sizeBytes: 5 * MB,
    pullCount: 0,
    lastPushedAt: null,
    lastPushedBy: null,
  })),
];
