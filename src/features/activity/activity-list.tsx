import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { usePages } from "@/hooks/use-pages";
import { usePhone } from "@/hooks/use-phone";
import { ActivityTable } from "./activity-table";
import { type ActivityFilters, ALL, useActivity } from "./queries";

type ActivityListProps = { filters: ActivityFilters; header?: ReactNode };

export function ActivityList({ filters, header }: ActivityListProps) {
  const t = useTranslations();
  const activity = useActivity(filters);
  const { start, rows, pager } = usePages(
    activity.data?.pages.flatMap((page) => page.items) ?? [],
    { resetKey: JSON.stringify(filters), more: activity },
  );
  const pagerFirst = usePhone() && !header;
  const unfiltered = filters.q === "" && filters.action === ALL;

  if (!activity.data) return null;

  return (
    <>
      {pagerFirst && pager}
      <ActivityTable
        key={start}
        header={header}
        rows={rows}
        inRepo={filters.repo !== ""}
        empty={t(unfiltered ? "activity.empty" : "activity.noMatch")}
      />
      {!pagerFirst && pager}
    </>
  );
}
