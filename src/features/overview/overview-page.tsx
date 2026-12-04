"use client";

import { RefreshCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { StaleAlert } from "@/components/layout/stale-alert";
import { Button } from "@/components/ui/button";
import { AttentionCard } from "./attention-card";
import { CleanupCard } from "./cleanup-card";
import { useOverview } from "./queries";
import { RecentPushes } from "./recent-pushes";
import { SpaceChart } from "./space-chart";
import { Totals } from "./totals";

const RECENT_ROWS = 5;

export function OverviewPage() {
  const t = useTranslations();
  const { data, refetch } = useOverview();

  return (
    <>
      <StaleAlert stale={data?.stale} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-bold text-2xl tracking-[-0.01em]">
          {t("overview.title")}
        </h1>
        <Button onClick={() => refetch()}>
          <RefreshCcw aria-hidden />
          {t("common.refresh")}
        </Button>
      </div>
      {data && (
        <>
          <Totals overview={data} />
          <div className="flex flex-wrap items-stretch gap-6">
            <SpaceChart repos={data.repoSizes} />
            <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-6">
              {data.gc && <CleanupCard gc={data.gc} />}
              <AttentionCard images={data.needsAttention} />
            </div>
          </div>
          <RecentPushes pushes={data.recentPushes.slice(0, RECENT_ROWS)} />
        </>
      )}
    </>
  );
}
