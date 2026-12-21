import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AlertDialog, DialogCancel } from "@/components/ui/dialog";
import { errorKey } from "@/lib/errors";
import type { Account, AccountPassword } from "@/types/api";
import { resetPassword } from "./api";
import { useRefreshAccounts } from "./queries";

type ResetDialogProps = {
  account: Account;
  onClose: () => void;
  onReset: (result: AccountPassword) => void;
};

export function ResetDialog({
  account: { username, passkeyCount },
  onClose,
  onReset,
}: ResetDialogProps) {
  const t = useTranslations();
  const refresh = useRefreshAccounts();
  const [removePasskeys, setRemovePasskeys] = useState(true);
  const [removeTokens, setRemoveTokens] = useState(true);
  const reset = useMutation({
    mutationFn: () => resetPassword(username, removePasskeys, removeTokens),
    gcTime: 0,
    onSuccess: (result) => {
      toast.success(t("users.passwordReset"));
      onReset(result);
    },
    onError: (error) => {
      toast.error(t(`error.${errorKey(error)}`));
      onClose();
    },
    onSettled: refresh,
  });

  return (
    <AlertDialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={440}
      title={t("users.reset.title", { username })}
      className="gap-3"
      footer={
        <>
          <DialogCancel />
          <Button
            variant="primary"
            disabled={reset.isPending}
            onClick={() => reset.mutate()}
          >
            {t("users.reset.submit")}
          </Button>
        </>
      }
    >
      <p className="m-0 text-sm">{t("users.reset.body", { username })}</p>
      {passkeyCount > 0 && (
        <label className="flex cursor-pointer items-center gap-2.5 font-medium text-sm">
          <input
            type="checkbox"
            checked={removePasskeys}
            onChange={(event) => setRemovePasskeys(event.target.checked)}
            className="m-0 size-4 accent-primary"
          />
          {t("users.reset.passkeys", { username })}
        </label>
      )}
      <label className="flex cursor-pointer items-center gap-2.5 font-medium text-sm">
        <input
          type="checkbox"
          checked={removeTokens}
          onChange={(event) => setRemoveTokens(event.target.checked)}
          className="m-0 size-4 accent-primary"
        />
        {t("users.reset.tokens", { username })}
      </label>
    </AlertDialog>
  );
}
