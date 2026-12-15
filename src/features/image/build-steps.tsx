import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CodeWords } from "@/components/ui/code-pill";
import { type Column, DataTable } from "@/components/ui/data-table";
import { useFormat } from "@/hooks/use-format";
import type { Layer } from "@/types/api";

const STEP_NUMBER = "#";
const ZSTD = "zstd";

type Step = Layer & { n: number };

export function BuildSteps({ layers }: { layers: Layer[] }) {
  const t = useTranslations("image");
  const format = useFormat();
  const steps = layers.map((layer, i) => ({ ...layer, n: i + 1 }));

  const columns: Column<Step>[] = [
    {
      key: "n",
      header: STEP_NUMBER,
      hideSm: true,
      cell: ({ n }) => (
        <span className="font-numbers text-muted-foreground tabular-nums">
          {n}
        </span>
      ),
    },
    {
      key: "step",
      header: t("step"),
      kind: "main",
      cell: ({ command }) => (
        <code className="font-code text-[12.5px] wrap-anywhere">
          <CodeWords>{command}</CodeWords>
        </code>
      ),
    },
    {
      key: "size",
      header: t("size"),
      numeric: true,
      cell: ({ sizeBytes }) => (
        <span className="whitespace-nowrap">{format.size(sizeBytes)}</span>
      ),
    },
    {
      key: "compression",
      header: t("compression"),
      cell: ({ compression }) => (
        <Badge variant={compression === ZSTD ? "primary" : "muted"}>
          {compression}
        </Badge>
      ),
    },
  ];

  return (
    <Card className="p-0">
      <h2 className="px-5 pt-4 pb-1 font-semibold text-sm">{t("steps")}</h2>
      <DataTable
        columns={columns}
        rows={steps}
        rowKey={({ n }) => String(n)}
        minWidth={720}
        empty={null}
      />
    </Card>
  );
}
