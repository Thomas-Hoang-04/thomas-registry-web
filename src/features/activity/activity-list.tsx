import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ActivityTable } from "./activity-table";
import { type ActivityFilters, ALL, useActivity } from "./queries";

type ActivityListProps = { filters: ActivityFilters; header?: ReactNode };

export function ActivityList({ filters, header }: ActivityListProps) {
  const t = useTranslations();
  const { data, hasNextPage, fetchNextPage } = useActivity(filters);
  const unfiltered = filters.q === "" && filters.action === ALL;

  if (!data) return null;
  return (
    <>
      <ActivityTable
        header={header}
        rows={data.pages.flatMap((page) => page.items)}
        inRepo={filters.repo !== ""}
        empty={t(unfiltered ? "activity.empty" : "activity.noMatch")}
      />
      {hasNextPage && (
        <div className="flex justify-center">
          <Button onClick={() => fetchNextPage()}>
            {t("common.showMore")}
          </Button>
        </div>
      )}
    </>
  );
}
