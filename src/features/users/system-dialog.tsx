import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { type SubmitEvent, useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogCancel } from "@/components/ui/dialog";
import { ApiError } from "@/lib/api";
import { errorKey } from "@/lib/errors";
import type { Account, SystemAccountBody, SystemSecret } from "@/types/api";
import { addSystemAccount, editSystemAccount } from "./api";
import { useRefreshAccounts } from "./queries";
import { ScopeRows } from "./scope-rows";
import { EMPTY_SCOPE, newRow, readyScopes } from "./scopes";

const USERNAME = /^[a-z0-9_-]{3,32}$/;
const DESCRIPTION_MAX = 120;
const FIELD_ERRORS = {
  username_taken: "system.nameTaken",
  invalid_username: "users.nameInvalid",
  scope_invalid: "system.scopes.invalid",
} as const;

function fieldError(error: Error | null) {
  return error instanceof ApiError && error.code in FIELD_ERRORS
    ? FIELD_ERRORS[error.code as keyof typeof FIELD_ERRORS]
    : undefined;
}

type SystemDialogProps = {
  account?: Account;
  onClose: () => void;
  onAdded: (result: SystemSecret) => void;
};

export function SystemDialog({ account, onClose, onAdded }: SystemDialogProps) {
  const t = useTranslations();
  const id = useId();
  const refresh = useRefreshAccounts();
  const [username, setUsername] = useState("");
  const [description, setDescription] = useState(account?.description ?? "");
  const [rows, setRows] = useState(() =>
    (account?.scopes ?? [EMPTY_SCOPE]).map(newRow),
  );
  const save = useMutation({
    mutationFn: async (
      body: SystemAccountBody,
    ): Promise<SystemSecret | null> => {
      if (!account) return addSystemAccount(username, body);
      await editSystemAccount(account.username, body);
      return null;
    },
    gcTime: 0,
    onSuccess: (result) => {
      void refresh();
      if (!result) {
        toast.success(t("system.saved"));
        onClose();
        return;
      }
      toast.success(t("system.added", { name: result.username }));
      onAdded(result);
    },
    onError: (error) => {
      if (!fieldError(error)) toast.error(t(`error.${errorKey(error)}`));
    },
  });
  const scopes = readyScopes(rows);
  const validName = USERNAME.test(username);
  const failed = fieldError(save.error);
  const scopeError = failed === "system.scopes.invalid" ? failed : undefined;
  const typed = username !== "" && !validName ? "users.nameInvalid" : undefined;
  const nameError = typed ?? (scopeError ? undefined : failed);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    save.mutate({ description: description.trim() || null, scopes });
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={520}
      title={
        account
          ? t("system.edit.title", { name: account.username })
          : t("system.add.label")
      }
      className="gap-3.5"
      footer={
        <>
          <DialogCancel />
          <Button
            type="submit"
            form={`${id}-form`}
            variant="primary"
            disabled={
              (!account && !validName) || scopes.length === 0 || save.isPending
            }
          >
            {account ? t("common.save") : t("users.add.submit")}
          </Button>
        </>
      }
    >
      <form
        id={`${id}-form`}
        onSubmit={submit}
        className="flex flex-col gap-3.5"
      >
        {!account && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-name`} className="font-medium text-[13px]">
              {t("system.col.name")}
            </label>
            <input
              id={`${id}-name`}
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                save.reset();
              }}
              autoComplete="off"
              spellCheck={false}
              aria-invalid={nameError !== undefined}
              aria-describedby={`${id}-hint`}
              className="h-9 w-full min-w-0 rounded-lg border border-input bg-surface px-3 font-code text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1 aria-invalid:border-destructive-text"
            />
            <p id={`${id}-hint`} className="m-0 text-muted-foreground text-xs">
              {t("users.add.nameHint")}
            </p>
            {nameError && (
              <p
                role="alert"
                className="m-0 font-medium text-destructive-text text-xs"
              >
                {t(nameError)}
              </p>
            )}
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${id}-description`}
            className="font-medium text-[13px]"
          >
            {t("system.add.description")}{" "}
            <span className="font-normal text-muted-foreground">
              {t("system.add.optional")}
            </span>
          </label>
          <input
            id={`${id}-description`}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={DESCRIPTION_MAX}
            autoComplete="off"
            className="h-9 w-full min-w-0 rounded-lg border border-input bg-surface px-3 text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1"
          />
        </div>
        <ScopeRows
          rows={rows}
          onChange={(next) => {
            setRows(next);
            save.reset();
          }}
          error={scopeError && t(scopeError)}
        />
      </form>
    </Dialog>
  );
}
