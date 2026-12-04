"use client";

import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/alert";
import { useHealth } from "@/features/auth/queries";
import { useFormat } from "@/hooks/use-format";

export function StaleAlert({ stale }: { stale: boolean | undefined }) {
  const t = useTranslations("state");
  const format = useFormat();
  const { data: health } = useHealth();

  if (!stale || !health?.lastSyncAt) return null;
  return (
    <Alert tone="strong" icon={TriangleAlert}>
      {t("outdated", { time: format.clock(new Date(health.lastSyncAt)) })}
    </Alert>
  );
}
