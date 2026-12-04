import { Clock } from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useFormat } from "@/hooks/use-format";
import type { Overview } from "@/types/api";

type Gc = NonNullable<Overview["gc"]>;

export function CleanupCard({ gc }: { gc: Gc }) {
  const t = useTranslations("overview.cleanup");
  const format = useFormat();
  const ok = gc.result === "ok";
  const files =
    ok && gc.removedFiles !== null
      ? ` · ${t(gc.dryRun ? "dryRun" : "result", { count: gc.removedFiles })}`
      : "";

  return (
    <Card>
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-semibold text-sm">
          <Clock aria-hidden className="size-4 text-primary-text" />
          {t("label")}
        </h2>
        <Badge variant={ok ? "success" : "danger"}>
          {t(ok ? "done" : "failed")}
        </Badge>
      </div>
      <dl className="mt-3.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-[13px]">
        <dt className="text-muted-foreground">{t("last")}</dt>
        <dd>
          {format.schedule(new Date(gc.finishedAt))}
          {files}
        </dd>
        <dt className="text-muted-foreground">{t("next")}</dt>
        <dd className="font-semibold">
          {gc.nextRun && format.schedule(new Date(gc.nextRun))}
        </dd>
      </dl>
    </Card>
  );
}
