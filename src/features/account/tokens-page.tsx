"use client";

import { CircleAlert, Info, KeyRound, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useMe } from "@/features/auth/queries";
import type { AccessToken, CreatedToken } from "@/types/api";
import { NewTokenDialog } from "./new-token-dialog";
import { useRefreshTokens, useTokens } from "./queries";
import { RevokeTokenDialog } from "./revoke-token-dialog";
import { TokenDialog } from "./token-dialog";
import { TokensTable } from "./tokens-table";

type Open =
  | { kind: "new" }
  | { kind: "created"; created: CreatedToken }
  | { kind: "revoke"; token: AccessToken };

export function TokensPage() {
  const t = useTranslations();
  const { data: me } = useMe();
  const { data, isError, refetch } = useTokens();
  const refresh = useRefreshTokens();
  const [open, setOpen] = useState<Open | null>(null);
  const close = () => setOpen(null);
  if (!me) return null;

  const newToken = (
    <Button variant="primary" onClick={() => setOpen({ kind: "new" })}>
      <Plus aria-hidden />
      {t("tokens.new")}
    </Button>
  );

  function created(token: CreatedToken) {
    setOpen({ kind: "created", created: token });
    void refresh();
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 min-w-0 flex-1 basis-80 text-pretty text-muted-foreground">
          {t("tokens.intro")}
        </p>
        {newToken}
      </div>
      {me.twoStep && (
        <Alert tone="info" icon={Info}>
          {t("tokens.mfaAlert")}
        </Alert>
      )}
      {isError && (
        <Alert tone="danger" icon={CircleAlert}>
          <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5">
            {t("error.generic")}
            <Button size="sm" onClick={() => refetch()}>
              {t("common.retry")}
            </Button>
          </span>
        </Alert>
      )}
      {!isError && data?.length === 0 && (
        <Card className="flex flex-col items-center gap-2.5 px-4 py-10 text-center">
          <span
            aria-hidden
            className="inline-flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground"
          >
            <KeyRound className="size-6" />
          </span>
          <h2 className="font-semibold text-base">{t("tokens.empty")}</h2>
          <p className="m-0 max-w-105 text-muted-foreground">
            {t("tokens.intro")}
          </p>
          {newToken}
        </Card>
      )}
      {!isError && data?.length !== 0 && (
        <TokensTable
          tokens={data}
          onRevoke={(token) => setOpen({ kind: "revoke", token })}
        />
      )}
      {open?.kind === "new" && (
        <NewTokenDialog onClose={close} onCreated={created} />
      )}
      {open?.kind === "created" && (
        <TokenDialog created={open.created} me={me} onDone={close} />
      )}
      {open?.kind === "revoke" && (
        <RevokeTokenDialog token={open.token} onClose={close} />
      )}
    </>
  );
}
