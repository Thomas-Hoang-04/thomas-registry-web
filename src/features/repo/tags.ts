import { platformLabel } from "@/features/image/config";
import type { RepoPlatform, RepoTag, Vulns } from "@/types/api";

export type TagSort = "newest" | "tag" | "pulls" | "size";

export type TagFilters = { q: string; platform: string; pusher: string };

export type TagRowItem = { tag: RepoTag; platform?: RepoPlatform };

export type VulnBadge = {
  variant: "danger" | "warning" | "success" | "muted";
  key: "critical" | "high" | "failed" | "notChecked" | "ok";
  count: number;
};

export const ALL = "*";
export const NO_PUSHER = "?";

const TAG_ORDER: Record<TagSort, (a: RepoTag, b: RepoTag) => number> = {
  newest: () => 0,
  tag: (a, b) => a.tag.localeCompare(b.tag),
  pulls: (a, b) => b.pullCount - a.pullCount,
  size: (a, b) => b.sizeBytes - a.sizeBytes,
};

const STATUS_BADGE: Record<Vulns["status"], VulnBadge> = {
  failed: { variant: "danger", key: "failed", count: 0 },
  none: { variant: "muted", key: "notChecked", count: 0 },
  done: { variant: "success", key: "ok", count: 0 },
};

function artifactLast({ kind }: RepoTag) {
  return Number(kind === "artifact");
}

function onPlatform(platform: RepoPlatform, wanted: string) {
  return wanted === ALL || platformLabel(platform) === wanted;
}

function matches(row: RepoTag, { q, platform, pusher }: TagFilters) {
  return (
    row.tag.toLowerCase().includes(q.trim().toLowerCase()) &&
    (platform === ALL || row.platforms.some((p) => onPlatform(p, platform))) &&
    (pusher === ALL || (row.pushedBy ?? NO_PUSHER) === pusher)
  );
}

export function visibleTags(
  tags: RepoTag[],
  filters: TagFilters,
  sort: TagSort,
) {
  return tags
    .filter((row) => matches(row, filters))
    .sort((a, b) => artifactLast(a) - artifactLast(b) || TAG_ORDER[sort](a, b));
}

export function tagRows(
  tags: RepoTag[],
  opened: Set<string>,
  platform: string,
): TagRowItem[] {
  return tags.flatMap((tag) => [
    { tag },
    ...(opened.has(tag.tag) ? tag.platforms : [])
      .filter((p) => onPlatform(p, platform))
      .map((p) => ({ tag, platform: p })),
  ]);
}

export function checkDigests({ tag, platform }: TagRowItem) {
  return platform
    ? [platform.digest]
    : tag.platforms.map(({ digest }) => digest);
}

export function platformOptions(tags: RepoTag[]) {
  return [
    ...new Set(tags.flatMap(({ platforms }) => platforms.map(platformLabel))),
  ];
}

export function pusherOptions(tags: RepoTag[]) {
  return [
    ...new Set(tags.flatMap(({ pushedBy }) => (pushedBy ? [pushedBy] : []))),
  ];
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
