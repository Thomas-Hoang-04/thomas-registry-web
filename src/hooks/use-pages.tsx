import { useRef, useState } from "react";
import { Pagination } from "@/components/ui/pagination";
import { pageStart } from "@/lib/paging";
import { usePhone } from "./use-phone";

const PAGE_ROWS = 10;
const SHORT_PAGE_ROWS = 5;

type PagesOptions = {
  title?: string;
  short?: boolean;
  resetKey?: string;
  more?: {
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    isPlaceholderData: boolean;
    fetchNextPage: () => Promise<{ isError: boolean }>;
  };
};

export function usePages<T>(
  rows: T[],
  { title, short, resetKey: key = "", more }: PagesOptions = {},
) {
  const phone = usePhone();
  const size = phone || short ? SHORT_PAGE_ROWS : PAGE_ROWS;
  const [place, setPlace] = useState({ key, size, first: 0 });
  const asking = useRef<typeof place>(null);
  if (place.key !== key) setPlace({ key, size, first: 0 });
  else if (place.size !== size) setPlace({ ...place, size });

  const start = pageStart(place.first, size, rows.length);
  const end = start + size;
  const hasNext = end < rows.length || more?.hasNextPage === true;
  const loading = more?.isFetchingNextPage || more?.isPlaceholderData;

  async function next() {
    if (more?.hasNextPage && rows.length < end + size) {
      if (asking.current === place) return;
      asking.current = place;
      const { isError } = await more.fetchNextPage();
      if (asking.current === place) asking.current = null;
      if (isError) return;
    }
    setPlace((now) => (now === place ? { key, size, first: end } : now));
  }

  return {
    start,
    rows: rows.slice(start, end),
    pager: (start > 0 || hasNext) && (
      <Pagination
        title={title}
        page={start / size + 1}
        hasNext={hasNext && !loading}
        onPrevious={() => setPlace({ key, size, first: start - size })}
        onNext={next}
      />
    ),
  };
}
