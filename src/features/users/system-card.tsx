import { Bot, Pencil, RotateCcwKey, Trash } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { type Column, DataTable } from "@/components/ui/data-table";
import { Tooltip } from "@/components/ui/tooltip";
import { useFormat } from "@/hooks/use-format";
import { usePages } from "@/hooks/use-pages";
import type { Account } from "@/types/api";

const SKELETON = [1, 2, 3];
const NONE = "—";

type Row = Account | number;

type SystemCardProps = {
  accounts: Account[] | undefined;
  onAdd: () => void;
  onEdit: (account: Account) => void;
  onRotate: (account: Account) => void;
  onRemove: (account: Account) => void;
};

function bone(width: number, render: (account: Account) => ReactNode) {
  return (row: Row) =>
    typeof row === "number" ? (
      <span
        aria-hidden
        className="inline-block h-3 rounded-md bg-muted align-middle"
        style={{ width }}
      />
    ) : (
      render(row)
    );
}

function WithTip({ tip, children }: { tip?: string; children: ReactNode }) {
  return tip ? <Tooltip content={tip}>{children}</Tooltip> : children;
}

function builtIn({ canRemove }: Account) {
  return !canRemove;
}

export function SystemCard({
  accounts,
  onAdd,
  onEdit,
  onRotate,
  onRemove,
}: SystemCardProps) {
  const t = useTranslations();
  const format = useFormat();
  const title = t("system.title");
  const { rows, pager } = usePages<Row>(accounts ?? SKELETON, { title });

  function lastUsed(account: Account) {
    if (builtIn(account)) return NONE;
    if (!account.lastUsedAt) return t("system.never");
    return (
      <Tooltip content={format.dateTime(new Date(account.lastUsedAt))}>
        {format.relative(new Date(account.lastUsedAt))}
      </Tooltip>
    );
  }

  function actions(account: Account) {
    const name = account.username;
    const tip = builtIn(account) ? t("users.tip.system") : undefined;
    return (
      <>
        <WithTip tip={tip}>
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("system.edit.label", { name })}
            disabled={!account.canReset}
            onClick={() => onEdit(account)}
          >
            <Pencil />
          </Button>
        </WithTip>
        <WithTip tip={tip}>
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("system.rotate.label", { name })}
            disabled={!account.canReset}
            onClick={() => onRotate(account)}
          >
            <RotateCcwKey />
          </Button>
        </WithTip>
        <WithTip tip={tip}>
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("system.remove.label", { name })}
            disabled={!account.canRemove}
            onClick={() => onRemove(account)}
            className="text-destructive-text hover:text-destructive-text"
          >
            <Trash />
          </Button>
        </WithTip>
      </>
    );
  }

  const columns: Column<Row>[] = [
    {
      key: "name",
      header: t("system.col.name"),
      kind: "main",
      width: "26%",
      cell: bone(96, (account) => (
        <span className="inline-flex flex-wrap items-center gap-2">
          <Bot aria-hidden className="size-4 shrink-0" />
          <span className="font-code font-semibold">{account.username}</span>
          <Badge variant="muted">{t("role.system")}</Badge>
          {builtIn(account) && <Badge>{t("system.builtIn")}</Badge>}
        </span>
      )),
    },
    {
      key: "scopes",
      header: t("system.col.scopes"),
      kind: "wide",
      width: "34%",
      cell: bone(160, (account) =>
        builtIn(account) ? (
          <span className="text-muted-foreground">{t("users.tip.system")}</span>
        ) : (
          <span className="inline-flex flex-wrap gap-1.5">
            {account.scopes?.map(({ pattern, access }) => (
              <Badge key={`${pattern}:${access}`} className="font-code">
                {t("system.scopeChip", { pattern, access })}
              </Badge>
            ))}
          </span>
        ),
      ),
    },
    {
      key: "lastUsed",
      header: t("system.col.lastUsed"),
      width: "18%",
      cell: bone(88, (account) => (
        <span className="text-muted-foreground">{lastUsed(account)}</span>
      )),
    },
    {
      key: "createdBy",
      header: t("system.col.createdBy"),
      width: "21%",
      cell: bone(64, ({ createdBy }) => createdBy ?? NONE),
    },
    {
      key: "actions",
      header: t("a11y.actions"),
      kind: "act",
      width: "1%",
      cell: (row) => (typeof row === "number" ? null : actions(row)),
    },
  ];

  return (
    <Card className="p-0">
      <div className="flex flex-wrap items-start justify-between gap-3 px-4 pt-4 pb-2">
        <div className="min-w-0 flex-[1_1_320px]">
          <h2 className="font-semibold text-[15px]">{title}</h2>
          <p className="mt-0.5 mb-0 text-[13px] text-muted-foreground">
            {t("system.intro")}
          </p>
        </div>
        <Button variant="primary" onClick={onAdd}>
          <Bot aria-hidden />
          {t("system.add.label")}
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        rowKey={(row) =>
          typeof row === "number" ? `skeleton-${row}` : row.username
        }
        minWidth={760}
        empty=""
      />
      {pager}
    </Card>
  );
}
