import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AlertDialog, DialogCancel } from "@/components/ui/dialog";
import { errorKey } from "@/lib/errors";
import type { Account } from "@/types/api";
import { removeAccount } from "./api";
import { useRefreshAccounts } from "./queries";

type RemoveDialogProps = {
  account: Account;
  onClose: () => void;
};

export function RemoveDialog({
  account: { username },
  onClose,
}: RemoveDialogProps) {
  const t = useTranslations();
  const refresh = useRefreshAccounts();
  const remove = useMutation({
    mutationFn: () => removeAccount(username),
    onSuccess: () => toast.success(t("users.removed", { username })),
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
      title={t("users.remove.title", { username })}
      className="gap-3"
      footer={
        <>
          <DialogCancel />
          <Button
            variant="danger"
            disabled={remove.isPending}
            onClick={() => remove.mutate()}
          >
            {t("users.remove.submit")}
          </Button>
        </>
      }
    >
      <p className="m-0 text-sm">{t("users.remove.body", { username })}</p>
    </AlertDialog>
  );
}
