import { useTranslations } from "next-intl";
import { useFormat } from "@/hooks/use-format";
import { cn } from "@/lib/utils";
import type { Scan } from "@/types/api";
import { isOpen, REASON_KEYS } from "./check";

export function ScanLine({ scan }: { scan: Scan }) {
  const t = useTranslations();
  const format = useFormat();
  const failed = !isOpen(scan) && scan.error;

  function text() {
    if (isOpen(scan)) return t("image.checkingSoon");
    if (scan.error)
      return t("image.failedReason", {
        reason: t(`security.${REASON_KEYS[scan.error]}`),
      });
    if (!scan.scannedAt) return t("security.notChecked");
    const time = format.relative(new Date(scan.scannedAt));
    return scan.dbUpdatedAt
      ? t("image.checkedWithData", {
          time,
          date: format.date(new Date(scan.dbUpdatedAt)),
        })
      : t("image.checked", { time });
  }

  return (
    <p
      aria-live="polite"
      className={cn(
        "mt-0.5 text-xs",
        failed ? "text-destructive-text" : "text-muted-foreground",
      )}
    >
      {text()}
    </p>
  );
}
