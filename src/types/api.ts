export type Me = {
  username: string;
  admin: boolean;
  passkeyCount: number;
  registryHost: string;
};

export type Health = {
  registry: "up" | "down";
  lastSyncAt: string | null;
};

export type Overview = {
  repositories: number;
  tags: number;
  images: number;
  storedBytes: number;
  diskTotalBytes: number;
  diskFreeBytes: number;
  recentPushes: {
    repo: string;
    tag: string;
    digest: string;
    pushedBy: string;
    pushedAt: string;
    alsoLatest: boolean;
  }[];
  gc: {
    finishedAt: string;
    dryRun: boolean;
    result: "ok" | "failed";
    removedFiles: number | null;
    nextRun: string | null;
  } | null;
  needsAttention: {
    repo: string;
    tag: string;
    digest: string;
    critical: number;
    high: number;
  }[];
  repoSizes: { name: string; sizeBytes: number }[];
  lastSyncAt: string | null;
  stale: boolean;
};

export type RepoSort = "name" | "pushed" | "size" | "pulls";

export type RepoSummary = {
  name: string;
  tagCount: number;
  sizeBytes: number;
  pullCount: number;
  lastPushedAt: string | null;
  lastPushedBy: string | null;
};

export type RepoPage = {
  items: RepoSummary[];
  total: number;
  stale: boolean;
};
