import type { Platform, Scan } from "@/types/api";

export const FORMATS = ["html", "pdf", "csv", "json"] as const;
export type Format = (typeof FORMATS)[number];

export type ReportPlatform = Platform & { digest: string } & Scan;

export type Report = {
  image: string;
  registry: string;
  digest: string;
  madeAt: string;
  platforms: ReportPlatform[];
};

export function fileName({ image }: Report, format: Format) {
  return `security-report-${image.replaceAll(/[/:]/g, "-")}.${format}`;
}
