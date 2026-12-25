import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Meter } from "@/components/ui/meter";
import { useFormat } from "@/hooks/use-format";
import type { Scans } from "@/types/api";

const NONE = "—";

function Tile({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Card className="flex flex-col gap-1.5 px-5 py-4">
      <div className="font-medium text-[11px] text-muted-foreground uppercase tracking-[0.05em]">
        {label}
      </div>
      {children}
    </Card>
  );
}

export function StatusTiles({ scans }: { scans: Scans }) {
  const t = useTranslations("security");
  const format = useFormat();
  const { scanner, dbUpdatedAt, images } = scans;
  const up = scanner === "up";

  return (
    <section
      aria-label={t("col.status")}
      className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4"
    >
      <Tile label={t("scanner")}>
        <div>
          <Badge variant={up ? "success" : "danger"}>
            {up ? t("running") : t("down")}
          </Badge>
        </div>
      </Tile>
      <Tile label={t("data")}>
        <div className="font-semibold">
          {dbUpdatedAt
            ? t("updated", { time: format.relative(new Date(dbUpdatedAt)) })
            : NONE}
        </div>
      </Tile>
      <Tile label={t("coverage.label")}>
        <div className="font-bold font-numbers text-xl tabular-nums">
          {t("coverage.value", images)}
        </div>
        <Meter
          percent={(images.checked / Math.max(images.total, 1)) * 100}
          label={t("coverageLabel", images)}
        />
      </Tile>
    </section>
  );
}
