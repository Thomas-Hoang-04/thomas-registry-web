import { useTranslations } from "next-intl";
import { ResponsiveOptions } from "@/components/ui/responsive-options";
import { type ActionFilter, ALL } from "./queries";

type ActionFilterOptionsProps = {
  value: ActionFilter;
  onValueChange: (value: ActionFilter) => void;
};

export function ActionFilterOptions(props: ActionFilterOptionsProps) {
  const t = useTranslations("activity");

  return (
    <ResponsiveOptions
      {...props}
      label={t("show")}
      groupLabel={t("showActions")}
      options={[
        { value: ALL, label: t("filter.all") },
        { value: "push", label: t("filter.push") },
        { value: "pull", label: t("filter.pull") },
        { value: "delete", label: t("filter.delete") },
        { value: "cleanup", label: t("filter.cleanup") },
      ]}
    />
  );
}
