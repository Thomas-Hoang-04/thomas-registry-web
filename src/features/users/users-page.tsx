"use client";

import { CircleAlert, Plus, RefreshCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Notice } from "@/components/layout/notice";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useMe } from "@/features/auth/queries";
import type { Account, AccountPassword, Me } from "@/types/api";
import { AddUserDialog } from "./add-user-dialog";
import { PasswordDialog } from "./password-dialog";
import { useAccounts } from "./queries";
import { RemoveDialog } from "./remove-dialog";
import { ResetDialog } from "./reset-dialog";
import { UsersTable } from "./users-table";

type Open =
  | { kind: "add" }
  | { kind: "reset" | "remove"; account: Account }
  | { kind: "password"; result: AccountPassword };

export function UsersPage() {
  const { data: me } = useMe();
  if (!me) return null;
  if (!me.admin) return <Notice kind="adminsOnly" />;
  return <Users me={me} />;
}

function Users({ me }: { me: Me }) {
  const t = useTranslations();
  const { data, isError, refetch } = useAccounts();
  const [open, setOpen] = useState<Open | null>(null);
  const close = () => setOpen(null);
  const showPassword = (result: AccountPassword) =>
    setOpen({ kind: "password", result });

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-bold text-2xl tracking-[-0.01em]">
          {t("users.title")}
        </h1>
        <div className="flex gap-2">
          <Button
            size="icon"
            aria-label={t("common.refresh")}
            onClick={() => refetch()}
            className="size-9"
          >
            <RefreshCcw />
          </Button>
          <Button variant="primary" onClick={() => setOpen({ kind: "add" })}>
            <Plus aria-hidden />
            {t("users.add.label")}
          </Button>
        </div>
      </div>
      {isError ? (
        <Alert tone="danger" icon={CircleAlert}>
          <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5">
            {t("error.generic")}
            <Button size="sm" onClick={() => refetch()}>
              {t("common.retry")}
            </Button>
          </span>
        </Alert>
      ) : (
        <UsersTable
          accounts={data}
          me={me.username}
          onReset={(account) => setOpen({ kind: "reset", account })}
          onRemove={(account) => setOpen({ kind: "remove", account })}
        />
      )}
      {open?.kind === "add" && (
        <AddUserDialog onClose={close} onAdded={showPassword} />
      )}
      {open?.kind === "reset" && (
        <ResetDialog
          account={open.account}
          onClose={close}
          onReset={showPassword}
        />
      )}
      {open?.kind === "remove" && (
        <RemoveDialog account={open.account} onClose={close} />
      )}
      {open?.kind === "password" && (
        <PasswordDialog
          result={open.result}
          host={me.registryHost}
          onDone={close}
        />
      )}
    </>
  );
}
