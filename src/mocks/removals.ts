import type { Removal, RepoRule, RuleFields } from "@/types/api";
import { FIXTURE_NOW } from "./fixtures";

const DAY = 24 * 60 * 60_000;
const GENERAL = "_default";
const SPECIAL = /[.+?^${}()|[\]\\]/g;
const APPROXIMATE = new Set([
  "notiguide/admin-web:1.6.0",
  "infra/caddy:2.10.0",
]);
const AGE_IN_DAYS: Record<string, Record<string, number>> = {
  "hub/api": { latest: 4, "1.0.0": 4 },
  "hub/web": { latest: 4, "1.0.0": 4 },
  "infra/caddy": { latest: 14, "2.10.2": 14, "2.10.0": 70 },
  "jetson/edge-agent": { "0.6.1": 21, "0.6.0": 35, "0.5.2": 50, "0.5.0": 80 },
  "notiguide/admin-web": {
    latest: 1,
    "1.8.1": 1,
    "1.8.0": 12,
    "1.7.3": 33,
    "1.6.0": 75,
  },
  "notiguide/backend": {
    latest: 0,
    "2.3.0": 0,
    "dev-7f3c2a1": 1,
    "2.2.1": 6,
    "2.2.0": 21,
    "2.1.4": 60,
  },
  "notiguide/client-web": { latest: 2, "0.9.4": 2, "0.9.3": 19, "0.9.0": 48 },
};

function matches(pattern: string, tag: string) {
  const glob = pattern.replace(SPECIAL, "\\$&").replaceAll("*", ".*");
  return new RegExp(`^${glob}$`).test(tag);
}

function judge(
  repo: string,
  { keepNewest, olderThanDays, protect }: RuleFields,
  rule: Removal["rule"],
): Removal[] {
  return Object.entries(AGE_IN_DAYS[repo] ?? {})
    .slice(Math.max(keepNewest, 1))
    .filter(
      ([tag, age]) =>
        (olderThanDays === null || age > olderThanDays) &&
        !protect.some((pattern) => matches(pattern, tag)),
    )
    .reverse()
    .map(([tag, age]) => ({
      repo,
      tag,
      pushedAt: new Date(FIXTURE_NOW.getTime() - age * DAY).toISOString(),
      approximate: APPROXIMATE.has(`${repo}:${tag}`),
      rule,
    }));
}

export function removals(
  scope: string,
  body: RuleFields,
  customs: RepoRule[],
): Removal[] {
  if (scope !== GENERAL) return judge(scope, body, "custom");
  return Object.keys(AGE_IN_DAYS).flatMap((repo) => {
    const own = customs.find(({ name }) => name === repo);
    return own ? judge(repo, own, "custom") : judge(repo, body, "general");
  });
}
