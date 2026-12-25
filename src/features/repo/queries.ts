import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { useRouter } from "@/i18n/navigation";
import { api } from "@/lib/api";
import type { RepoDetail } from "@/types/api";
import { isRepoGone } from "./api";

const LISTS = [["repos"], ["overview"], ["activity"]];
const AFTER_DELETE = [["repo"], ...LISTS];

export function useRepo(name: string) {
  return useQuery({
    queryKey: ["repo", name],
    queryFn: () => api<RepoDetail>(`/api/repos/${name}`),
  });
}

export function useRefreshAfterDelete() {
  const queryClient = useQueryClient();
  return (keys = AFTER_DELETE) =>
    Promise.all(
      keys.map((queryKey) => queryClient.invalidateQueries({ queryKey })),
    );
}

export function useAfterDelete(name: string) {
  const t = useTranslations("repo");
  const router = useRouter();
  const refresh = useRefreshAfterDelete();
  return async (notice: string) => {
    const gone = await isRepoGone(name);
    toast.success(gone ? t("gone", { name }) : notice);
    void refresh(gone ? LISTS : AFTER_DELETE);
    if (gone) router.replace("/repos");
  };
}
