import { KeyRound, ShieldOff, Trash } from "lucide-react";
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
import { mfaResetTip, removeTip, resetTip } from "./row-tips";

const SKELETON = [1, 2, 3];
const ROLE_BADGES = {
  admin: "primary",
  member: "outline",
  system: "muted",
} as const;
const TWO_STEP_BADGES = {
  on: "success",
  off: "outline",
  required: "warning",
} as const;

type Row = Account | number;

type UsersTableProps = {
  accounts: Account[] | undefined;
  me: string;
  onResetTwoStep: (account: Account) => void;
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
  onResetTwoStep,
  onReset,
  onRemove,
}: UsersTableProps) {
  const t = useTranslations();
  const format = useFormat();
  const title = t("users.people");
  const { rows, pager } = usePages<Row>(accounts ?? SKELETON, { title });

  function actions(account: Account) {
    const reset = resetTip(account);
    const remove = removeTip(account);
    const mfaReset = mfaResetTip(account);
    return (
      <>
        <Tooltip content={t(`users.tip.${mfaReset}`)}>
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("users.resetMfa.label", {
              username: account.username,
            })}
            disabled={mfaReset !== "resetMfa"}
            onClick={() => onResetTwoStep(account)}
          >
            <ShieldOff />
          </Button>
        </Tooltip>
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
      width: "27%",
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
      width: "18%",
      cell: bone(64, ({ role }) => (
        <Badge variant={ROLE_BADGES[role]}>{t(`role.${role}`)}</Badge>
      )),
    },
    {
      key: "passkeys",
      header: t("users.col.passkeys"),
      numeric: true,
      inset: true,
      width: "12%",
      cell: bone(24, ({ passkeyCount }) => passkeyCount),
    },
    {
      key: "twoStep",
      header: t("users.col.twoStep"),
      width: "11%",
      cell: bone(40, ({ twoStep }) =>
        twoStep ? (
          <Badge variant={TWO_STEP_BADGES[twoStep]}>
            {t(`users.twoStep.${twoStep}`)}
          </Badge>
        ) : null,
      ),
    },
    {
      key: "images",
      header: t("users.col.images"),
      numeric: true,
      inset: true,
      hideMd: true,
      width: "10%",
      cell: bone(24, ({ imageCount }) => imageCount),
    },
    {
      key: "lastSignIn",
      header: t("users.col.lastSignIn"),
      hideMd: true,
      width: "21%",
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
      <h2 className="px-4 pt-4 pb-1 font-semibold text-[15px]">{title}</h2>
      <DataTable
        columns={columns}
        rows={rows}
        rowKey={(row) =>
          typeof row === "number" ? `skeleton-${row}` : row.username
        }
        minWidth={760}
        tabletMinWidth={560}
        empty=""
      />
      {pager}
    </Card>
  );
}
