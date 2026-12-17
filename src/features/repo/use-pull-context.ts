import { useTranslations } from "next-intl";
import { platformLabel } from "@/features/image/config";
import type { Platform } from "@/types/api";

export function usePullContext() {
  const t = useTranslations("repo.copyTip");

  return (platforms: Platform[]) => {
    if (platforms.length === 0) return null;
    if (platforms.length > 1) return t("multi");
    const [platform] = platforms;
    return t("single", {
      arch: platform.arch,
      platform: platformLabel(platform),
    });
  };
}
