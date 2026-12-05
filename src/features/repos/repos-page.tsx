"use client";

import { Terminal } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { StaleAlert } from "@/components/layout/stale-alert";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { ResponsiveOptions } from "@/components/ui/responsive-options";
import { SearchField } from "@/components/ui/search-field";
import { useMe } from "@/features/auth/queries";
import { useDebounced } from "@/hooks/use-debounced";
import { useRepoFilters } from "@/store/repo-filters";
import { PushCard } from "./push-card";
import { useRepos } from "./queries";
import { ReposTable } from "./repos-table";

const SEARCH_DEBOUNCE_MS = 250;

export function ReposPage() {
  const t = useTranslations();
  const { q, sort, setQ, setSort } = useRepoFilters();
  const query = useDebounced(q.trim(), SEARCH_DEBOUNCE_MS);
  const { data, hasNextPage, fetchNextPage } = useRepos(query, sort);
  const { data: me } = useMe();
  const [pushOpen, setPushOpen] = useState<boolean>();
  const empty = query === "" && data?.pages[0].total === 0;
  const showPush = pushOpen ?? empty;

  const sorts = [
    { value: "name", label: t("repos.sort.name") },
    { value: "pushed", label: t("repos.sort.recent") },
    { value: "size", label: t("repos.sort.size") },
    { value: "pulls", label: t("repos.sort.pulls") },
  ] as const;

  return (
    <>
      <StaleAlert stale={data?.pages[0].stale} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-bold text-2xl tracking-[-0.01em]">
          {t("repos.title")}
        </h1>
        <Button aria-expanded={showPush} onClick={() => setPushOpen(!showPush)}>
          <Terminal aria-hidden />
          {t("repos.howToPush")}
        </Button>
      </div>
      {showPush && me && <PushCard host={me.registryHost} />}
      {data && (
        <>
          {!empty && (
            <Panel className="flex flex-wrap items-center justify-between gap-3 p-3">
              <SearchField
                label={t("repos.search")}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="flex-[0_1_320px]"
              />
              <ResponsiveOptions
                label={t("repos.sort.label")}
                value={sort}
                onValueChange={setSort}
                options={sorts}
              />
            </Panel>
          )}
          <ReposTable
            repos={data.pages.flatMap((page) => page.items)}
            empty={t(empty ? "repos.empty" : "repos.noMatch", { query })}
          />
          {hasNextPage && (
            <div className="flex justify-center">
              <Button onClick={() => fetchNextPage()}>
                {t("common.showMore")}
              </Button>
            </div>
          )}
        </>
      )}
    </>
  );
}
