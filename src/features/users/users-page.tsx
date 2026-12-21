"use client";

import { CircleAlert, Plus, RefreshCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Notice } from "@/components/layout/notice";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useMe } from "@/features/auth/queries";
import type { Account, AccountPassword, Me, SystemSecret } from "@/types/api";
import { AddUserDialog } from "./add-user-dialog";
import { PasswordDialog } from "./password-dialog";
import { useAccounts } from "./queries";
import { RemoveDialog } from "./remove-dialog";
import { RemoveSystemDialog } from "./remove-system-dialog";
import { ResetDialog } from "./reset-dialog";
import { ResetTwoStepDialog } from "./reset-two-step-dialog";
import { RotateDialog } from "./rotate-dialog";
import { SecretDialog } from "./secret-dialog";
import { SystemCard } from "./system-card";
import { SystemDialog } from "./system-dialog";
import { UsersTable } from "./users-table";

type Open =
  | { kind: "add" | "addSystem" }
  | {
      kind:
        | "reset"
        | "remove"
        | "resetTwoStep"
        | "editSystem"
        | "rotate"
        | "removeSystem";
      account: Account;
    }
  | { kind: "password"; result: AccountPassword }
  | { kind: "secret"; result: SystemSecret };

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
  const showSecret = (result: SystemSecret) =>
    setOpen({ kind: "secret", result });
  const people = data?.filter(({ role }) => role !== "system");
  const machines = data?.filter(({ role }) => role === "system");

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
        <>
          <UsersTable
            accounts={people}
            me={me.username}
            onResetTwoStep={(account) =>
              setOpen({ kind: "resetTwoStep", account })
            }
            onReset={(account) => setOpen({ kind: "reset", account })}
            onRemove={(account) => setOpen({ kind: "remove", account })}
          />
          <SystemCard
            accounts={machines}
            onAdd={() => setOpen({ kind: "addSystem" })}
            onEdit={(account) => setOpen({ kind: "editSystem", account })}
            onRotate={(account) => setOpen({ kind: "rotate", account })}
            onRemove={(account) => setOpen({ kind: "removeSystem", account })}
          />
        </>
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
      {open?.kind === "resetTwoStep" && (
        <ResetTwoStepDialog account={open.account} onClose={close} />
      )}
      {open?.kind === "addSystem" && (
        <SystemDialog onClose={close} onAdded={showSecret} />
      )}
      {open?.kind === "editSystem" && (
        <SystemDialog
          account={open.account}
          onClose={close}
          onAdded={showSecret}
        />
      )}
      {open?.kind === "rotate" && (
        <RotateDialog
          account={open.account}
          onClose={close}
          onRotated={showSecret}
        />
      )}
      {open?.kind === "removeSystem" && (
        <RemoveSystemDialog account={open.account} onClose={close} />
      )}
      {open?.kind === "secret" && (
        <SecretDialog
          result={open.result}
          host={me.registryHost}
          onDone={close}
        />
      )}
    </>
  );
}
