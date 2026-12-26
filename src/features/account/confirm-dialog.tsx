import { useMutation } from "@tanstack/react-query";
import { FingerprintPattern, RectangleEllipsis } from "lucide-react";
import { useTranslations } from "next-intl";
import { type SubmitEvent, useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogCancel } from "@/components/ui/dialog";
import { useMe } from "@/features/auth/queries";
import { ApiError } from "@/lib/api";
import { errorKey } from "@/lib/errors";
import { passkeyFailed } from "@/lib/passkey";
import { confirmPasskey, confirmPassword } from "./api";
import { Field } from "./field";

type ConfirmDialogProps = {
  body: string;
  onClose: () => void;
  onConfirmed: () => void;
};

function wrongPassword(error: Error | null) {
  return error instanceof ApiError && error.code === "wrong_password";
}

export function ConfirmDialog({
  body,
  onClose,
  onConfirmed,
}: ConfirmDialogProps) {
  const t = useTranslations();
  const id = useId();
  const { data: me } = useMe();
  const hasPasskey = (me?.passkeyCount ?? 0) > 0;
  const [usePasskey, setUsePasskey] = useState(hasPasskey);
  const [password, setPassword] = useState("");
  const confirm = useMutation({
    mutationFn: () =>
      usePasskey ? confirmPasskey() : confirmPassword(password),
  });

  function shownHere(error: Error) {
    return usePasskey ? passkeyFailed(error) : wrongPassword(error);
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    confirm.mutate(undefined, {
      onSuccess: onConfirmed,
      onError: (error) => {
        if (!shownHere(error)) toast.error(t(`error.${errorKey(error)}`));
      },
    });
  }

  function switchWay() {
    setUsePasskey(!usePasskey);
    confirm.reset();
  }

  const failed = usePasskey && confirm.error && passkeyFailed(confirm.error);

  return (
    <Dialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={420}
      title={t(usePasskey ? "auth.mfa.passkeyTitle" : "passkeys.confirm.title")}
      className="gap-3"
      footer={
        <>
          <DialogCancel />
          <Button
            type="submit"
            form={`${id}-form`}
            variant="primary"
            disabled={(!usePasskey && password === "") || confirm.isPending}
            className="disabled:opacity-45"
          >
            {usePasskey && <FingerprintPattern aria-hidden />}
            {t(usePasskey ? "auth.mfa.passkeyButton" : "common.continue")}
          </Button>
        </>
      }
    >
      <p className="m-0 text-muted-foreground text-sm">{body}</p>
      <form id={`${id}-form`} onSubmit={submit} className="empty:hidden">
        {!usePasskey && (
          <Field
            label={t("auth.password")}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              confirm.reset();
            }}
            error={
              wrongPassword(confirm.error) ? t("password.wrong") : undefined
            }
          />
        )}
      </form>
      {failed && (
        <p
          role="alert"
          className="m-0 font-medium text-destructive-text text-xs"
        >
          {t("passkeys.confirm.failed")}
        </p>
      )}
      {hasPasskey && (
        <Button
          variant="ghost"
          size="sm"
          onClick={switchWay}
          className="-ml-2.5 h-8 self-start"
        >
          {usePasskey ? (
            <RectangleEllipsis aria-hidden />
          ) : (
            <FingerprintPattern aria-hidden />
          )}
          {t(
            usePasskey ? "passkeys.confirm.usePassword" : "auth.mfa.usePasskey",
          )}
        </Button>
      )}
    </Dialog>
  );
}
