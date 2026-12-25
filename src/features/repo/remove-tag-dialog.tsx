import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AlertDialog, DialogCancel } from "@/components/ui/dialog";
import { errorKey } from "@/lib/errors";
import { removeTag } from "./api";
import { useAfterDelete, useRefreshAfterDelete } from "./queries";

type RemoveTagDialogProps = {
  name: string;
  tag: string;
  onClose: () => void;
};

export function RemoveTagDialog({ name, tag, onClose }: RemoveTagDialogProps) {
  const t = useTranslations();
  const refresh = useRefreshAfterDelete();
  const finish = useAfterDelete(name);
  const remove = useMutation({
    mutationFn: () => removeTag(name, tag),
    onSuccess: () => finish(t("repo.removed", { tag })),
    onError: (error) => {
      toast.error(t(`error.${errorKey(error)}`));
      void refresh();
    },
    onSettled: onClose,
  });

  return (
    <AlertDialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={420}
      title={t("repo.removeTag.title", { tag })}
      footer={
        <>
          <DialogCancel />
          <Button
            variant="danger"
            disabled={remove.isPending}
            onClick={() => remove.mutate()}
          >
            {t("repo.removeTag.label")}
          </Button>
        </>
      }
    >
      <p className="m-0 text-muted-foreground text-sm">
        {t("repo.removeTag.body")}
      </p>
    </AlertDialog>
  );
}
