import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { type SubmitEvent, useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogCancel } from "@/components/ui/dialog";
import { ApiError } from "@/lib/api";
import { errorKey } from "@/lib/errors";
import { confirmPassword } from "./api";
import { Field } from "./field";

type ConfirmDialogProps = {
  onClose: () => void;
  onConfirmed: () => void;
};

function wrongPassword(error: Error | null) {
  return error instanceof ApiError && error.code === "wrong_password";
}

export function ConfirmDialog({ onClose, onConfirmed }: ConfirmDialogProps) {
  const t = useTranslations();
  const id = useId();
  const [password, setPassword] = useState("");
  const confirm = useMutation({
    mutationFn: confirmPassword,
    onSuccess: onConfirmed,
    onError: (error) => {
      if (!wrongPassword(error)) toast.error(t(`error.${errorKey(error)}`));
    },
  });

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    confirm.mutate(password);
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={420}
      title={t("passkeys.confirm.title")}
      className="gap-3"
      footer={
        <>
          <DialogCancel />
          <Button
            type="submit"
            form={`${id}-form`}
            variant="primary"
            disabled={password === "" || confirm.isPending}
            className="disabled:opacity-45"
          >
            {t("common.continue")}
          </Button>
        </>
      }
    >
      <p className="m-0 text-muted-foreground text-sm">
        {t("passkeys.confirm.body")}
      </p>
      <form id={`${id}-form`} onSubmit={submit}>
        <Field
          label={t("auth.password")}
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            confirm.reset();
          }}
          error={wrongPassword(confirm.error) ? t("password.wrong") : undefined}
        />
      </form>
    </Dialog>
  );
}
