import { api } from "@/lib/api";
import type { Scan, Scans } from "@/types/api";

export type CheckTarget = { digest: string } | { tag: string };

export function readScan(name: string, digest: string) {
  return api<Scan>(`/api/scans/${name}?${new URLSearchParams({ digest })}`);
}

export function readScans() {
  return api<Scans>("/api/scans");
}

export function requestCheck(name: string, target: CheckTarget) {
  return api(`/api/scans/${name}?${new URLSearchParams(target)}`, {
    method: "POST",
  });
}
