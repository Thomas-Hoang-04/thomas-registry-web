import { useTranslations } from "next-intl";
import { toast } from "sonner";

const README_MAX_BYTES = 1_000_000;

export function useReadMarkdown(onText: (text: string) => void) {
  const t = useTranslations("readme");

  return async (file: File) => {
    if (file.size > README_MAX_BYTES) {
      toast.error(t("fileTooBig"));
      return;
    }
    onText((await file.text()).replaceAll("\r\n", "\n"));
  };
}
