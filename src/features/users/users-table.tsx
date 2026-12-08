import { KeyRound, Trash } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { type Column, DataTable } from "@/components/ui/data-table";
import { Tooltip } from "@/components/ui/tooltip";
import { useFormat } from "@/hooks/use-format";
import type { Account } from "@/types/api";
import { removeTip, resetTip } from "./row-tips";

const SKELETON = [1, 2, 3];
const ROLE_BADGES = {
  admin: "primary",
  member: "outline",
  system: "muted",
} as const;

type Row = Account | number;

type UsersTableProps = {
  accounts: Account[] | undefined;
  me: string;
  onReset: (account: Account) => void;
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

export function UsersTable({
  accounts,
  me,
  onReset,
  onRemove,
}: UsersTableProps) {
  const t = useTranslations();
  const format = useFormat();

  function actions(account: Account) {
    const reset = resetTip(account);
    const remove = removeTip(account);
    return (
      <>
        <Tooltip
          content={t(`users.tip.${reset}`, { username: account.username })}
        >
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("users.resetPassword", {
              username: account.username,
            })}
            disabled={!account.canReset}
            onClick={() => onReset(account)}
          >
            <KeyRound />
          </Button>
        </Tooltip>
        <WithTip tip={remove && t(`users.tip.${remove}`)}>
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("users.remove.label", { username: account.username })}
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
      header: t("users.col.name"),
      kind: "main",
      width: "30%",
      cell: bone(96, ({ username }) => (
        <span className="inline-flex items-center gap-2">
          <span className="font-semibold">{username}</span>
          {username === me && <Badge>{t("users.you")}</Badge>}
        </span>
      )),
    },
    {
      key: "role",
      header: t("users.col.role"),
      width: "20%",
      cell: bone(64, ({ role }) => (
        <Badge variant={ROLE_BADGES[role]}>{t(`role.${role}`)}</Badge>
      )),
    },
    {
      key: "passkeys",
      header: t("users.col.passkeys"),
      numeric: true,
      inset: true,
      width: "14%",
      cell: bone(24, ({ passkeyCount }) => passkeyCount),
    },
    {
      key: "images",
      header: t("users.col.images"),
      numeric: true,
      inset: true,
      hideMd: true,
      width: "11%",
      cell: bone(24, ({ imageCount }) => imageCount),
    },
    {
      key: "lastSignIn",
      header: t("users.col.lastSignIn"),
      hideMd: true,
      width: "24%",
      cell: bone(88, ({ lastSignInAt }) => (
        <span className="text-muted-foreground">
          {lastSignInAt ? (
            <Tooltip content={format.dateTime(new Date(lastSignInAt))}>
              {format.relative(new Date(lastSignInAt))}
            </Tooltip>
          ) : (
            t("users.never")
          )}
        </span>
      )),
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
      <DataTable
        columns={columns}
        rows={accounts ?? SKELETON}
        rowKey={(row) =>
          typeof row === "number" ? `skeleton-${row}` : row.username
        }
        minWidth={760}
        tabletMinWidth={560}
        empty=""
      />
    </Card>
  );
}
