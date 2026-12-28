import { Trash } from "lucide-react";
import { useNow, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { type Column, DataTable } from "@/components/ui/data-table";
import { Tooltip } from "@/components/ui/tooltip";
import { useFormat } from "@/hooks/use-format";
import { usePages } from "@/hooks/use-pages";
import type { AccessToken } from "@/types/api";
import { expiry } from "./token-expiry";

const SKELETON = [1, 2, 3];

type Row = AccessToken | number;

type TokensTableProps = {
  tokens: AccessToken[] | undefined;
  onRevoke: (token: AccessToken) => void;
};

function bone(width: number, render: (token: AccessToken) => ReactNode) {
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

export function TokensTable({ tokens, onRevoke }: TokensTableProps) {
  const t = useTranslations();
  const format = useFormat();
  const now = useNow();
  const { rows, pager } = usePages<Row>(tokens ?? SKELETON);

  function expires({ expiresAt }: AccessToken) {
    if (!expiresAt) return t("tokens.noExpiry");
    const state = expiry(expiresAt, now);
    if (state === "soon")
      return <Badge variant="warning">{t("tokens.soon")}</Badge>;
    if (state === "expired")
      return <Badge variant="danger">{t("tokens.expired")}</Badge>;
    return format.until(new Date(expiresAt));
  }

  const columns: Column<Row>[] = [
    {
      key: "name",
      header: t("tokens.col.name"),
      kind: "main",
      width: "28%",
      cell: bone(96, ({ name }) => (
        <span className="font-semibold">{name}</span>
      )),
    },
    {
      key: "access",
      header: t("tokens.col.access"),
      width: "16%",
      cell: bone(64, ({ scope }) => (
        <Badge variant="primary">{t(`tokens.${scope}`)}</Badge>
      )),
    },
    {
      key: "created",
      header: t("tokens.col.created"),
      width: "16%",
      cell: bone(72, ({ createdAt }) => format.relative(new Date(createdAt))),
    },
    {
      key: "expires",
      header: t("tokens.col.expires"),
      width: "18%",
      cell: bone(72, expires),
    },
    {
      key: "lastUsed",
      header: t("tokens.col.lastUsed"),
      width: "21%",
      cell: bone(88, ({ lastUsedAt, lastUsedAddr }) =>
        lastUsedAt ? (
          <Tooltip content={lastUsedAddr}>
            {format.relative(new Date(lastUsedAt))}
          </Tooltip>
        ) : (
          t("tokens.neverUsed")
        ),
      ),
    },
    {
      key: "actions",
      header: t("a11y.actions"),
      kind: "act",
      width: "1%",
      cell: (row) =>
        typeof row === "number" ? null : (
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("tokens.revoke.label", { name: row.name })}
            onClick={() => onRevoke(row)}
            className="text-destructive-text hover:text-destructive-text"
          >
            <Trash />
          </Button>
        ),
    },
  ];

  return (
    <>
      <Card className="p-0">
        <DataTable
          columns={columns}
          rows={rows}
          rowKey={(row) =>
            typeof row === "number" ? `skeleton-${row}` : row.id
          }
          minWidth={720}
          empty=""
          rowClassName={(row) =>
            typeof row !== "number" && expiry(row.expiresAt, now) === "expired"
              ? "opacity-60"
              : undefined
          }
        />
      </Card>
      {pager}
    </>
  );
}
