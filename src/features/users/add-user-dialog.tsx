import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { type SubmitEvent, useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogCancel } from "@/components/ui/dialog";
import { ApiError } from "@/lib/api";
import { errorKey } from "@/lib/errors";
import type { AccountPassword } from "@/types/api";
import { addAccount } from "./api";
import { useRefreshAccounts } from "./queries";

const USERNAME = /^[a-z0-9_-]{3,32}$/;
const FIELD_ERRORS: Record<string, "users.nameTaken" | "users.nameInvalid"> = {
  username_taken: "users.nameTaken",
  invalid_username: "users.nameInvalid",
};

type AddUserDialogProps = {
  onClose: () => void;
  onAdded: (result: AccountPassword) => void;
};

function fieldError(error: Error | null) {
  return error instanceof ApiError ? FIELD_ERRORS[error.code] : undefined;
}

export function AddUserDialog({ onClose, onAdded }: AddUserDialogProps) {
  const t = useTranslations();
  const id = useId();
  const refresh = useRefreshAccounts();
  const [username, setUsername] = useState("");
  const add = useMutation({
    mutationFn: addAccount,
    gcTime: 0,
    onSuccess: (result) => {
      toast.success(t("users.added", { username: result.username }));
      void refresh();
      onAdded(result);
    },
    onError: (error) => {
      if (!fieldError(error)) toast.error(t(`error.${errorKey(error)}`));
    },
  });
  const valid = USERNAME.test(username);
  const error =
    username !== "" && !valid ? "users.nameInvalid" : fieldError(add.error);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    add.mutate(username);
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={440}
      title={t("users.add.label")}
      className="gap-4"
      footer={
        <>
          <DialogCancel />
          <Button
            type="submit"
            form={`${id}-form`}
            variant="primary"
            disabled={!valid || add.isPending}
          >
            {t("users.add.submit")}
          </Button>
        </>
      }
    >
      <form
        id={`${id}-form`}
        onSubmit={submit}
        className="flex flex-col gap-1.5"
      >
        <label htmlFor={`${id}-username`} className="font-medium text-sm">
          {t("users.col.name")}
        </label>
        <input
          id={`${id}-username`}
          value={username}
          onChange={(event) => {
            setUsername(event.target.value);
            add.reset();
          }}
          autoComplete="off"
          spellCheck={false}
          aria-invalid={error !== undefined}
          aria-describedby={`${id}-hint`}
          className="h-9 w-full min-w-0 rounded-lg border border-input bg-surface px-3 font-code text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1 aria-invalid:border-destructive-text"
        />
        <p id={`${id}-hint`} className="m-0 text-muted-foreground text-xs">
          {t("users.add.nameHint")}
        </p>
        {error && (
          <p
            role="alert"
            className="m-0 font-medium text-destructive-text text-xs"
          >
            {t(error)}
          </p>
        )}
      </form>
      <p className="m-0 rounded-lg border border-border bg-muted p-3 text-[13px] text-muted-foreground">
        {t("users.add.note")}
      </p>
    </Dialog>
  );
}
