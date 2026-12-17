import { FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DropBox } from "./drop-box";
import { isMarkdown } from "./markdown-file";
import { UploadButton } from "./upload-button";
import { useFileDrop } from "./use-file-drop";
import { useReadMarkdown } from "./use-read-markdown";

type ReadmeEmptyProps = {
  canEdit: boolean;
  onStart: (text: string) => void;
};

export function ReadmeEmpty({ canEdit, onStart }: ReadmeEmptyProps) {
  const t = useTranslations("readme");
  const read = useReadMarkdown(onStart);
  const { dropping, dropArea } = useFileDrop(take);

  function take(files: File[]) {
    const markdown = files.find(isMarkdown);
    if (markdown) void read(markdown);
    else toast.error(t("notMarkdown"));
  }

  return (
    <div
      {...(canEdit && dropArea)}
      className="relative flex flex-col items-center gap-3 px-4 py-10 text-center"
    >
      <span className="inline-flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
        <FileText className="size-5.5" />
      </span>
      <h2 className="font-semibold text-lg">{t("empty.title")}</h2>
      <p className="max-w-105 text-muted-foreground">{t("empty.body")}</p>
      {canEdit && (
        <div className="mt-1 flex flex-wrap justify-center gap-2">
          <UploadButton onText={onStart} />
          <Button variant="primary" onClick={() => onStart("")}>
            {t("write")}
          </Button>
        </div>
      )}
      {dropping && <DropBox label={t("dropReadme")} />}
    </div>
  );
}
