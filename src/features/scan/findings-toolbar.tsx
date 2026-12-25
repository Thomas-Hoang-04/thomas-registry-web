import { Toggle } from "@base-ui/react/toggle";
import { useTranslations } from "next-intl";
import { LevelPills, pillVariants } from "@/components/ui/level-pills";
import { SearchField } from "@/components/ui/search-field";
import type { Counts } from "@/types/api";
import type { FindingFilters } from "./check";

type FindingsToolbarProps = {
  counts: Counts;
  filters: FindingFilters;
  onChange: (filters: FindingFilters) => void;
};

export function FindingsToolbar({
  counts,
  filters,
  onChange,
}: FindingsToolbarProps) {
  const t = useTranslations("image");

  return (
    <div className="flex flex-wrap items-center gap-2 px-5 pb-3">
      <LevelPills
        counts={counts}
        selected={filters.levels}
        onChange={(levels) => onChange({ ...filters, levels })}
      />
      <Toggle
        pressed={filters.fixable}
        onPressedChange={(fixable) => onChange({ ...filters, fixable })}
        className={pillVariants({ tone: filters.fixable ? "fix" : "off" })}
      >
        {t("hasFix")}
      </Toggle>
      <SearchField
        label={t("filterPackage")}
        value={filters.pkg}
        onChange={(e) => onChange({ ...filters, pkg: e.target.value })}
        className="ml-auto h-7.5 flex-[0_1_220px] text-[13px]"
      />
    </div>
  );
}
