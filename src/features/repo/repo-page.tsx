"use client";

import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { StaleAlert } from "@/components/layout/stale-alert";
import { SearchField } from "@/components/ui/search-field";
import { ToggleGroup } from "@/components/ui/toggle-group";
import { useMe } from "@/features/auth/queries";
import { isNotFound } from "@/lib/not-found";
import { useRepo } from "./queries";
import { RepoHeader } from "./repo-header";
import { type TagSort, visibleTags } from "./tags";
import { TagsTable } from "./tags-table";

export function RepoPage({ name }: { name: string }) {
  const t = useTranslations("repo");
  const { data, error } = useRepo(name);
  const { data: me } = useMe();
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<TagSort>("newest");

  if (isNotFound(error)) notFound();

  const sorts = [
    { value: "newest", label: t("sort.newest") },
    { value: "name", label: t("sort.name") },
  ] as const;

  return (
    <div className="flex flex-col gap-5 max-md:gap-4">
      <StaleAlert stale={data?.stale} />
      <RepoHeader name={name} summary={data} />
      {data && me && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SearchField
              label={t("filter")}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="flex-[0_1_280px]"
            />
            <ToggleGroup
              label={t("sortTags")}
              value={sort}
              onValueChange={setSort}
              options={sorts}
            />
          </div>
          <TagsTable
            name={name}
            host={me.registryHost}
            tags={data.tags}
            shown={visibleTags(data.tags, q, sort)}
          />
        </>
      )}
    </div>
  );
}
