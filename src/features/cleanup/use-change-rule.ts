import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { errorKey } from "@/lib/errors";
import { useRefreshRules } from "./queries";

type Done = "saved" | "isOn" | "isPreview";

export function useChangeRule(done: Done, onDone?: () => void) {
  const t = useTranslations();
  const refresh = useRefreshRules();
  return useMutation({
    mutationFn: (change: () => Promise<void>) => change(),
    onSuccess: async () => {
      toast.success(t(`cleanup.${done}`));
      await refresh();
      onDone?.();
    },
    onError: (error) => toast.error(t(`error.${errorKey(error)}`)),
  });
}
