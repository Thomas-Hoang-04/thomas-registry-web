import { useTranslations } from "next-intl";
import { SearchField } from "@/components/ui/search-field";
import { ToggleGroup } from "@/components/ui/toggle-group";
import type { RepoTag } from "@/types/api";
import { FilterSelect } from "./filter-select";
import {
  ALL,
  NO_PUSHER,
  platformOptions,
  pusherOptions,
  type TagFilters,
  type TagSort,
} from "./tags";

type TagsToolbarProps = {
  tags: RepoTag[];
  filters: TagFilters;
  onFiltersChange: (filters: TagFilters) => void;
  sort: TagSort;
  onSortChange: (sort: TagSort) => void;
};

export function TagsToolbar({
  tags,
  filters,
  onFiltersChange,
  sort,
  onSortChange,
}: TagsToolbarProps) {
  const t = useTranslations("repo");

  const sorts = [
    { value: "newest", label: t("sort.newest") },
    { value: "tag", label: t("sort.tag") },
    { value: "pulls", label: t("sort.pulls") },
    { value: "size", label: t("sort.size") },
  ] as const;
  const platforms = [
    { value: ALL, label: t("platformFilter.all") },
    ...platformOptions(tags).map((value) => ({ value, label: value })),
  ];
  const pushers = [
    { value: ALL, label: t("pusherFilter.all") },
    ...pusherOptions(tags).map((value) => ({ value, label: value })),
    { value: NO_PUSHER, label: t("pusherFilter.unknown") },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 flex-[1_1_520px] flex-wrap items-center gap-2.5">
        <SearchField
          label={t("filter")}
          value={filters.q}
          onChange={(e) => onFiltersChange({ ...filters, q: e.target.value })}
          className="min-w-45 flex-[0_1_260px]"
        />
        <FilterSelect
          label={t("platformFilter.label")}
          value={filters.platform}
          onValueChange={(platform) =>
            onFiltersChange({ ...filters, platform })
          }
          options={platforms}
        />
        <FilterSelect
          label={t("pusherFilter.label")}
          value={filters.pusher}
          onValueChange={(pusher) => onFiltersChange({ ...filters, pusher })}
          options={pushers}
        />
      </div>
      <ToggleGroup
        label={t("sortTags")}
        value={sort}
        onValueChange={onSortChange}
        options={sorts}
      />
    </div>
  );
}
