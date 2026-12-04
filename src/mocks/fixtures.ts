import type { Health, Me } from "@/types/api";

export const FIXTURE_NOW = new Date("2026-10-26T16:30:00+07:00");

const MINUTE = 60_000;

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
