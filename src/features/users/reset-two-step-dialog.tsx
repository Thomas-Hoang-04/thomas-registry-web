import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AlertDialog, DialogCancel } from "@/components/ui/dialog";
import { errorKey } from "@/lib/errors";
import type { Account } from "@/types/api";
import { resetTwoStep } from "./api";
import { useRefreshAccounts } from "./queries";

type ResetTwoStepDialogProps = {
  account: Account;
  onClose: () => void;
};

export function ResetTwoStepDialog({
  account: { username, passkeyCount },
  onClose,
}: ResetTwoStepDialogProps) {
  const t = useTranslations();
  const refresh = useRefreshAccounts();
  const [removePasskeys, setRemovePasskeys] = useState(true);
  const reset = useMutation({
    mutationFn: () => resetTwoStep(username, removePasskeys),
    onSuccess: () => toast.success(t("users.resetMfa.done")),
    onError: (error) => toast.error(t(`error.${errorKey(error)}`)),
    onSettled: () => {
      void refresh();
      onClose();
    },
  });

  return (
    <AlertDialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={440}
      title={t("users.resetMfa.title", { username })}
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
      <p className="m-0 text-muted-foreground text-sm">
        {t("users.resetMfa.body", { username })}
      </p>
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
    </AlertDialog>
  );
}
