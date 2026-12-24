import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { type Column, DataTable } from "@/components/ui/data-table";
import { Tooltip } from "@/components/ui/tooltip";
import { useFormat } from "@/hooks/use-format";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { ActivityClient, ActivityRow } from "@/types/api";
import { activityRef } from "./activity-ref";
import { ActorCell } from "./actor-cell";

const NONE = "—";
const ACTIONS = {
  push: { variant: "primary", label: "pushed" },
  pull: { variant: "muted", label: "pulled" },
  delete: { variant: "danger", label: "deleted" },
  cleanup: { variant: "warning", label: "cleaned" },
} as const;

type ActivityTableProps = {
  header?: ReactNode;
  rows: ActivityRow[];
  inRepo: boolean;
  empty: string;
};

export function ActivityTable({
  header,
  rows,
  inRepo,
  empty,
}: ActivityTableProps) {
  const t = useTranslations();
  const format = useFormat();

  function tool(client: ActivityClient | null) {
    if (!client) return NONE;
    if (client.type === "tool") return client.label;
    return t(
      client.type === "hub"
        ? "activity.tool.hub"
        : `activity.tool.${client.rule}`,
    );
  }

  const columns: Column<ActivityRow>[] = [
    {
      key: "time",
      header: t("activity.col.time"),
      nowrap: true,
      cell: ({ at }) => (
        <Tooltip content={format.dateTime(new Date(at))}>
          <span className="text-muted-foreground">
            {format.relative(new Date(at))}
          </span>
        </Tooltip>
      ),
    },
    {
      key: "action",
      header: t("activity.col.action"),
      kind: "pin",
      cell: ({ action }) => (
        <Badge variant={ACTIONS[action].variant}>
          {t(`activity.${ACTIONS[action].label}`)}
        </Badge>
      ),
    },
    {
      key: "image",
      header: inRepo ? t("repo.col.tag") : t("activity.col.image"),
      kind: "main",
      cell: (row) => {
        const { text, href } = activityRef(row, inRepo);
        const look = "wrap-anywhere font-code text-[13px]";
        return href ? (
          <Link href={href} className={cn(look, "link font-semibold")}>
            {text}
          </Link>
        ) : (
          <span
            className={cn(
              look,
              "text-muted-foreground",
              row.tag && "font-semibold",
            )}
          >
            {text}
          </span>
        );
      },
    },
    {
      key: "by",
      header: t("activity.col.by"),
      nowrap: true,
      cell: (row) => <ActorCell {...row} />,
    },
    {
      key: "tool",
      header: t("activity.col.tool"),
      kind: "wide",
      cell: ({ client }) => (
        <span className="text-[13px] text-muted-foreground">
          {tool(client)}
        </span>
      ),
    },
  ];

  return (
    <Card className="p-0 max-md:overflow-y-auto">
      {header}
      <DataTable
        columns={columns}
        rows={rows}
        rowKey={({ id }) => String(id)}
        minWidth={inRepo ? 760 : 820}
        empty={empty}
      />
    </Card>
  );
}
