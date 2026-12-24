import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";
import { Pagination } from "@/components/ui/pagination";
import { usePhone } from "@/hooks/use-phone";
import { ActivityTable } from "./activity-table";
import { pageStart } from "./paging";
import { type ActivityFilters, ALL, useActivity } from "./queries";

const PAGE_ROWS = 10;
const PHONE_PAGE_ROWS = 5;

type ActivityListProps = { filters: ActivityFilters; header?: ReactNode };

export function ActivityList({ filters, header }: ActivityListProps) {
  const t = useTranslations();
  const {
    data,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isPlaceholderData,
  } = useActivity(filters);
  const phone = usePhone();
  const size = phone ? PHONE_PAGE_ROWS : PAGE_ROWS;
  const key = JSON.stringify(filters);
  const [place, setPlace] = useState({ key, size, first: 0 });
  if (place.key !== key) setPlace({ key, size, first: 0 });
  else if (place.size !== size) setPlace({ ...place, size });
  const unfiltered = filters.q === "" && filters.action === ALL;

  if (!data) return null;
  const rows = data.pages.flatMap((page) => page.items);
  const start = pageStart(place.first, size, rows.length);
  const end = start + size;
  const hasNext = end < rows.length || hasNextPage;
  const pagerFirst = phone && !header;

  async function next() {
    if (hasNextPage && rows.length < end + size) {
      const { isError } = await fetchNextPage();
      if (isError) return;
    }
    setPlace((now) => (now === place ? { key, size, first: end } : now));
  }

  const pager = (start > 0 || hasNext) && (
    <Pagination
      page={start / size + 1}
      hasNext={hasNext && !isFetchingNextPage && !isPlaceholderData}
      onPrevious={() => setPlace({ key, size, first: start - size })}
      onNext={next}
    />
  );

  return (
    <>
      {pagerFirst && pager}
      <ActivityTable
        key={start}
        header={header}
        rows={rows.slice(start, end)}
        inRepo={filters.repo !== ""}
        empty={t(unfiltered ? "activity.empty" : "activity.noMatch")}
      />
      {!pagerFirst && pager}
    </>
  );
}
