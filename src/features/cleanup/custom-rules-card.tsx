import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { type Column, DataTable } from "@/components/ui/data-table";
import { usePages } from "@/hooks/use-pages";
import type { RepoRule } from "@/types/api";
import { ModeBadge } from "./mode";
import { ProtectPills } from "./protect-pills";

const NONE = "—";

type CustomRulesCardProps = {
  rules: RepoRule[];
  canAdd: boolean;
  onAdd: () => void;
  onEdit: (rule: RepoRule) => void;
  onReset: (name: string) => void;
};

export function CustomRulesCard({
  rules,
  canAdd,
  onAdd,
  onEdit,
  onReset,
}: CustomRulesCardProps) {
  const t = useTranslations();
  const title = t("cleanup.custom.label");
  const { rows, pager } = usePages(rules, { title });

  const columns: Column<RepoRule>[] = [
    {
      key: "repo",
      header: t("cleanup.col.repo"),
      kind: "main",
      cell: ({ name }) => <span className="font-semibold">{name}</span>,
    },
    {
      key: "keep",
      header: t("cleanup.col.keep"),
      numeric: true,
      cell: ({ keepNewest }) => keepNewest,
    },
    {
      key: "after",
      header: t("cleanup.col.after"),
      numeric: true,
      cell: ({ olderThanDays }) =>
        olderThanDays === null
          ? NONE
          : t("tokens.expires.days", { count: olderThanDays }),
    },
    {
      key: "protect",
      header: t("cleanup.protect.label"),
      kind: "wide",
      cell: ({ protect }) =>
        protect.length ? <ProtectPills patterns={protect} /> : NONE,
    },
    {
      key: "mode",
      header: t("cleanup.col.mode"),
      kind: "pin",
      cell: ({ mode }) => <ModeBadge mode={mode} />,
    },
    {
      key: "actions",
      header: t("a11y.actions"),
      kind: "foot",
      cell: (rule) => (
        <>
          <Button variant="ghost" size="sm" onClick={() => onEdit(rule)}>
            {t("common.edit")}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onReset(rule.name)}
            className="text-destructive-text hover:text-destructive-text"
          >
            {t("cleanup.custom.reset.label")}
          </Button>
        </>
      ),
    },
  ];

  return (
    <Card className="p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-4 pb-1">
        <h2 className="font-semibold text-base">{title}</h2>
        <Button disabled={!canAdd} onClick={onAdd}>
          <Plus aria-hidden />
          {t("cleanup.custom.add")}
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        rowKey={({ name }) => name}
        minWidth={720}
        compact
        empty={t("cleanup.custom.empty")}
      />
      {pager}
    </Card>
  );
}
