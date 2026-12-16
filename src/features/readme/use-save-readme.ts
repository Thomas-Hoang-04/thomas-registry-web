import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { useMe } from "@/features/auth/queries";
import { editErrorKey } from "@/lib/errors";
import type { Readme } from "@/types/api";
import { saveReadme } from "./api";

const NO_README: Readme = {
  markdown: null,
  updatedBy: null,
  updatedAt: null,
  canEdit: true,
};

export function useSaveReadme(name: string, onSaved: () => void) {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const { data: me } = useMe();

  return useMutation({
    mutationFn: (markdown: string | null) => saveReadme(name, markdown),
    onSuccess: (_, markdown) => {
      queryClient.setQueryData<Readme>(
        ["readme", name],
        markdown === null
          ? NO_README
          : {
              markdown,
              updatedBy: me?.username ?? null,
              updatedAt: new Date().toISOString(),
              canEdit: true,
            },
      );
      toast.success(t("readme.saved"));
      onSaved();
    },
    onError: (error) => toast.error(t(`error.${editErrorKey(error)}`)),
  });
}
