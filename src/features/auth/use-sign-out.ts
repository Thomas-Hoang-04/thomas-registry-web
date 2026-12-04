import { useMutation } from "@tanstack/react-query";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import { errorKey } from "@/lib/errors";
import { logout } from "./api";

export function useSignOut() {
  const locale = useLocale();
  const t = useTranslations("error");
  return useMutation({
    mutationFn: logout,
    onSuccess: () => window.location.assign(`/${locale}/login`),
    onError: (error) => toast.error(t(errorKey(error))),
  });
}
