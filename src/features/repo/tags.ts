import type { RepoTag, Vulns } from "@/types/api";

export type TagSort = "newest" | "name";

export type VulnBadge = {
  variant: "danger" | "warning" | "success" | "muted";
  key: "critical" | "high" | "failed" | "notChecked" | "ok";
  count: number;
};

const TAG_ORDER: Record<TagSort, (a: RepoTag, b: RepoTag) => number> = {
  newest: () => 0,
  name: (a, b) => a.tag.localeCompare(b.tag),
};

const STATUS_BADGE: Record<Vulns["status"], VulnBadge> = {
  failed: { variant: "danger", key: "failed", count: 0 },
  none: { variant: "muted", key: "notChecked", count: 0 },
  done: { variant: "success", key: "ok", count: 0 },
};

function artifactLast({ kind }: RepoTag) {
  return Number(kind === "artifact");
}

export function visibleTags(tags: RepoTag[], q: string, sort: TagSort) {
  const query = q.trim().toLowerCase();
  return tags
    .filter(({ tag }) => tag.toLowerCase().includes(query))
    .sort((a, b) => artifactLast(a) - artifactLast(b) || TAG_ORDER[sort](a, b));
}

export function sameAs(tags: RepoTag[], { tag, digest }: RepoTag) {
  return tags.find((other) => other.digest === digest && other.tag !== tag)
    ?.tag;
}

export function vulnBadges({ status, critical, high }: Vulns) {
  const counts: VulnBadge[] = [];
  if (critical > 0)
    counts.push({ variant: "danger", key: "critical", count: critical });
  if (high > 0) counts.push({ variant: "warning", key: "high", count: high });
  return counts.length > 0 ? counts : [STATUS_BADGE[status]];
}

export function imageTags(tags: RepoTag[], digest: string) {
  return tags.filter((row) => row.digest === digest).map(({ tag }) => tag);
}
