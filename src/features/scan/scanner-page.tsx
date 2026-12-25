"use client";

import { useTranslations } from "next-intl";
import { LoadFailed } from "@/features/cleanup/load-failed";
import { useScans } from "./queries";
import { QueueTable } from "./queue-table";
import { RecentTable } from "./recent-table";
import { StatusTiles } from "./status-tiles";

export function ScannerPage() {
  const t = useTranslations("security");
  const { data: scans, isError, refetch } = useScans();

  return (
    <>
      <p className="-mt-1 mb-0 text-muted-foreground">{t("intro")}</p>
      {isError && <LoadFailed onRetry={refetch} />}
      {scans && (
        <>
          <StatusTiles scans={scans} />
          <QueueTable queue={scans.queue} />
          <RecentTable recent={scans.recent} />
        </>
      )}
    </>
  );
}
