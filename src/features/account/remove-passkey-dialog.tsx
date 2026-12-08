import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AlertDialog, DialogCancel } from "@/components/ui/dialog";
import { errorKey } from "@/lib/errors";
import { removePasskey } from "./api";
import { useRefreshPasskeys } from "./queries";

type RemovePasskeyDialogProps = {
  id: string;
  onClose: () => void;
};

export function RemovePasskeyDialog({ id, onClose }: RemovePasskeyDialogProps) {
  const t = useTranslations();
  const refresh = useRefreshPasskeys();
  const remove = useMutation({
    mutationFn: () => removePasskey(id),
    onSuccess: () => toast.success(t("passkeys.removed")),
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
      width={420}
      title={t("passkeys.remove.title")}
      footer={
        <>
          <DialogCancel />
          <Button
            variant="danger"
            disabled={remove.isPending}
            onClick={() => remove.mutate()}
          >
            {t("passkeys.remove.submit")}
          </Button>
        </>
      }
    >
      <p className="m-0 text-muted-foreground text-sm">
        {t("passkeys.remove.body")}
      </p>
    </AlertDialog>
  );
}
