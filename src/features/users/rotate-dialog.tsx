import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AlertDialog, DialogCancel } from "@/components/ui/dialog";
import { errorKey } from "@/lib/errors";
import type { Account, SystemSecret } from "@/types/api";
import { rotateSecret } from "./api";

type RotateDialogProps = {
  account: Account;
  onClose: () => void;
  onRotated: (result: SystemSecret) => void;
};

export function RotateDialog({
  account: { username },
  onClose,
  onRotated,
}: RotateDialogProps) {
  const t = useTranslations();
  const rotate = useMutation({
    mutationFn: () => rotateSecret(username),
    gcTime: 0,
    onSuccess: (result) => {
      toast.success(t("system.rotated"));
      onRotated(result);
    },
    onError: (error) => {
      toast.error(t(`error.${errorKey(error)}`));
      onClose();
    },
  });

  return (
    <AlertDialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={440}
      title={t("system.rotate.title", { name: username })}
      className="gap-3"
      footer={
        <>
          <DialogCancel />
          <Button
            variant="primary"
            disabled={rotate.isPending}
            onClick={() => rotate.mutate()}
          >
            {t("system.rotate.confirm")}
          </Button>
        </>
      }
    >
      <p className="m-0 text-sm">{t("system.rotate.body")}</p>
    </AlertDialog>
  );
}
