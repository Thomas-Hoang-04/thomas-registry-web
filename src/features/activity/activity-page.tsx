"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Panel } from "@/components/ui/panel";
import { SearchField } from "@/components/ui/search-field";
import { useDebounced } from "@/hooks/use-debounced";
import { ActionFilterOptions } from "./action-filter";
import { ActivityList } from "./activity-list";
import { type ActionFilter, ALL } from "./queries";

const SEARCH_DEBOUNCE_MS = 250;

export function ActivityPage() {
  const t = useTranslations("activity");
  const [action, setAction] = useState<ActionFilter>(ALL);
  const [search, setSearch] = useState("");
  const q = useDebounced(search.trim(), SEARCH_DEBOUNCE_MS);

  return (
    <div
      data-fill
      className="flex flex-col gap-5 max-md:min-h-120 max-md:flex-1 max-md:gap-4"
    >
      <h1 className="font-bold text-2xl tracking-[-0.01em]">{t("title")}</h1>
      <Panel className="flex flex-wrap items-center justify-between gap-3 p-3">
        <ActionFilterOptions value={action} onValueChange={setAction} />
        <SearchField
          label={t("searchRepo")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-[0_1_280px]"
        />
      </Panel>
      <ActivityList filters={{ q, repo: "", tag: "", action }} />
    </div>
  );
}
