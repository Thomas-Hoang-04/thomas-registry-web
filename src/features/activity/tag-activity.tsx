import { useTranslations } from "next-intl";
import { useState } from "react";
import { ActionFilterOptions } from "./action-filter";
import { ActivityList } from "./activity-list";
import { type ActionFilter, ALL } from "./queries";

export function TagActivity({ name, tag }: { name: string; tag: string }) {
  const t = useTranslations("activity");
  const [action, setAction] = useState<ActionFilter>(ALL);

  return (
    <ActivityList
      filters={{ q: "", repo: name, tag, action }}
      header={
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-4 pb-3">
          <h2 className="font-semibold text-sm">{t("title")}</h2>
          <ActionFilterOptions value={action} onValueChange={setAction} />
        </div>
      }
    />
  );
}
