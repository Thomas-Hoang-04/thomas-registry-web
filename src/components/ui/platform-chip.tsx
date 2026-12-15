import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

const VARIANTS: Record<string, "primary" | "arm"> = {
  amd64: "primary",
  arm64: "arm",
};

type PlatformChipProps = { arch: string; children: ReactNode };

export function PlatformChip({ arch, children }: PlatformChipProps) {
  return <Badge variant={VARIANTS[arch] ?? "outline"}>{children}</Badge>;
}
