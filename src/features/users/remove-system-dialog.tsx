import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AlertDialog, DialogCancel } from "@/components/ui/dialog";
import { errorKey } from "@/lib/errors";
import type { Account } from "@/types/api";
import { removeSystemAccount } from "./api";
import { useRefreshAccounts } from "./queries";

type RemoveSystemDialogProps = {
  account: Account;
  onClose: () => void;
};

export function RemoveSystemDialog({
  account: { username },
  onClose,
}: RemoveSystemDialogProps) {
  const t = useTranslations();
  const refresh = useRefreshAccounts();
  const remove = useMutation({
    mutationFn: () => removeSystemAccount(username),
    onSuccess: () => toast.success(t("system.removed", { name: username })),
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
      title={t("system.remove.title", { name: username })}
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
      <p className="m-0 text-sm">{t("system.remove.body")}</p>
    </AlertDialog>
  );
}
