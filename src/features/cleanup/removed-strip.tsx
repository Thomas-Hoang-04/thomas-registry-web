import { useTranslations } from "next-intl";
import { CountBadge } from "./count-badge";
import { usePreview } from "./queries";
import type { RuleDraft } from "./rule";

type RemovedStripProps = { scope: string; draft: RuleDraft };

export function RemovedStrip({ scope, draft }: RemovedStripProps) {
  const t = useTranslations("cleanup.preview");
  const { data } = usePreview(scope, draft);

  return (
    <div
      aria-live="polite"
      className="flex min-h-11.5 items-center justify-between gap-3 rounded-[12px] bg-muted px-3.5 py-3 text-[13px]"
    >
      <span>{t("label")}</span>
      {data && <CountBadge count={data.length} />}
    </div>
  );
}
