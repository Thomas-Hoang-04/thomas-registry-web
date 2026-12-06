import type { ImageConfig, Platform } from "@/types/api";

export function platformLabel({ os, arch }: Platform) {
  return `${os}/${arch}`;
}

export function startCommand({ entrypoint, cmd }: ImageConfig) {
  const parts = [...(entrypoint ?? []), ...(cmd ?? [])];
  return parts.length > 0
    ? `[${parts.map((part) => JSON.stringify(part)).join(", ")}]`
    : null;
}

export function labelLines({ labels }: ImageConfig) {
  return Object.entries(labels).map(([key, value]) => `${key}=${value}`);
}
