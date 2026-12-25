import { useMutation } from "@tanstack/react-query";
import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertDialog, DialogCancel } from "@/components/ui/dialog";
import { ApiError } from "@/lib/api";
import { errorKey } from "@/lib/errors";
import type { TagsChanged } from "@/types/api";
import { deleteImage } from "./api";
import { useAfterDelete, useRefreshAfterDelete } from "./queries";

const LATEST = "latest";

type DeleteImageDialogProps = {
  name: string;
  digest: string;
  tags: string[];
  onClose: () => void;
};

function changedTags(error: Error) {
  return error instanceof ApiError && error.code === "tags_changed"
    ? (error.data as TagsChanged).tags
    : undefined;
}

export function DeleteImageDialog({
  name,
  digest,
  tags: shown,
  onClose,
}: DeleteImageDialogProps) {
  const t = useTranslations();
  const refresh = useRefreshAfterDelete();
  const finish = useAfterDelete(name);
  const [tags, setTags] = useState(shown);
  const [changed, setChanged] = useState(false);
  const remove = useMutation({
    mutationFn: () => deleteImage(name, digest, tags),
    onSuccess: async () => {
      await finish(t("repo.deleted"));
      onClose();
    },
    onError: (error) => {
      void refresh();
      const current = changedTags(error);
      if (current) {
        setTags(current);
        setChanged(true);
      } else {
        toast.error(t(`error.${errorKey(error)}`));
        onClose();
      }
    },
  });

  return (
    <AlertDialog
      open
      onOpenChange={(open) => !open && onClose()}
      width={460}
      title={t("repo.deleteImage.title")}
      className="gap-3"
      footer={
        <>
          <DialogCancel />
          <Button
            variant="danger"
            disabled={remove.isPending}
            onClick={() => remove.mutate()}
          >
            {t("repo.deleteImage.confirm", { count: tags.length })}
          </Button>
        </>
      }
    >
      {changed && (
        <Alert tone="warning" icon={TriangleAlert}>
          {t("error.changed")}
        </Alert>
      )}
      <p className="m-0 text-sm">{t("repo.deleteImage.body")}</p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <Badge key={tag} variant={tag === LATEST ? "action" : "muted"}>
            {tag}
          </Badge>
        ))}
      </div>
    </AlertDialog>
  );
}
