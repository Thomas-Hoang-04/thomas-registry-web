import { Package } from "lucide-react";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { type Column, DataTable } from "@/components/ui/data-table";
import { Tooltip } from "@/components/ui/tooltip";
import { useFormat } from "@/hooks/use-format";
import { Link } from "@/i18n/navigation";
import type { RepoSummary } from "@/types/api";

type ReposTableProps = { repos: RepoSummary[]; empty: string };

export function ReposTable({ repos, empty }: ReposTableProps) {
  const t = useTranslations("repos");
  const format = useFormat();

  const columns: Column<RepoSummary>[] = [
    {
      key: "name",
      header: t("col.name"),
      kind: "main",
      cell: ({ name }) => (
        <Link
          href={`/r/${name}`}
          className="link inline-flex items-center gap-2.5 font-semibold"
        >
          <Package
            aria-hidden
            className="size-4 shrink-0 text-muted-foreground"
          />
          {name}
        </Link>
      ),
    },
    {
      key: "tags",
      header: t("col.tags"),
      numeric: true,
      cell: ({ tagCount }) => tagCount,
    },
    {
      key: "size",
      header: t("col.size"),
      numeric: true,
      cell: ({ sizeBytes }) => format.size(sizeBytes),
    },
    {
      key: "pulls",
      header: t("col.pulls"),
      numeric: true,
      cell: ({ pullCount }) => pullCount,
    },
    {
      key: "lastPush",
      header: t("col.lastPush"),
      cell: ({ lastPushedAt, lastPushedBy }) =>
        lastPushedAt &&
        lastPushedBy && (
          <>
            <Tooltip content={format.dateTime(new Date(lastPushedAt))}>
              {format.relative(new Date(lastPushedAt))}
            </Tooltip>{" "}
            <span className="text-muted-foreground">
              {t("by", { user: lastPushedBy })}
            </span>
          </>
        ),
    },
  ];

  return (
    <Card className="p-0">
      <DataTable
        columns={columns}
        rows={repos}
        rowKey={({ name }) => name}
        minWidth={720}
        empty={empty}
      />
    </Card>
  );
}
