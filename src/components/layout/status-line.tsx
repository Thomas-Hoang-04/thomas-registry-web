"use client";

import { useLocale, useNow, useTranslations } from "next-intl";
import { HEALTH_POLL_MS, useHealth } from "@/features/auth/queries";
import { createFormat } from "@/lib/format";
import { cn } from "@/lib/utils";

function Status({ up, text }: { up: boolean; text: string }) {
  return (
    <span className="inline-flex items-center gap-2 max-md:hidden">
      <span
        aria-hidden
        className={cn("size-2 rounded-full", up ? "bg-success" : "bg-warning")}
      />
      {text}
    </span>
  );
}

export function StatusLine() {
  const t = useTranslations("topbar");
  const format = createFormat(
    useLocale(),
    useTranslations("time"),
    useNow({ updateInterval: HEALTH_POLL_MS }),
  );
  const { data: health } = useHealth();

  if (health?.registry === "down")
    return <Status up={false} text={t("offline")} />;
  if (!health?.lastSyncAt) return null;
  return (
    <Status
      up
      text={t("online", {
        time: format.relative(new Date(health.lastSyncAt)),
      })}
    />
  );
}
