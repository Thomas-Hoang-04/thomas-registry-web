import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Meter } from "@/components/ui/meter";
import { useFormat } from "@/hooks/use-format";
import type { Overview } from "@/types/api";

type TileProps = { value: ReactNode; label: string; children?: ReactNode };

function Tile({ value, label, children }: TileProps) {
  return (
    <Card className="px-5 py-4">
      <div className="font-bold font-numbers text-[28px] tabular-nums tracking-[-0.02em]">
        {value}
      </div>
      <div className="mt-0.5 font-medium text-[11px] text-muted-foreground uppercase tracking-[0.05em]">
        {label}
      </div>
      {children}
    </Card>
  );
}

export function Totals({ overview }: { overview: Overview }) {
  const t = useTranslations("overview");
  const format = useFormat();
  const { diskTotalBytes, diskFreeBytes } = overview;
  const percent = Math.round(
    ((diskTotalBytes - diskFreeBytes) / diskTotalBytes) * 100,
  );

  return (
    <section
      aria-label={t("totals")}
      className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-4"
    >
      <Tile value={overview.repositories} label={t("repositories")} />
      <Tile value={overview.tags} label={t("tags")} />
      <Tile value={overview.images} label={t("images")} />
      <Tile value={format.size(overview.storedBytes)} label={t("used")} />
      <Tile
        value={format.size(diskFreeBytes)}
        label={t("free", { total: format.size(diskTotalBytes) })}
      >
        <div className="mt-2.5">
          <Meter percent={percent} label={t("diskUsed", { percent })} />
        </div>
      </Tile>
    </section>
  );
}
