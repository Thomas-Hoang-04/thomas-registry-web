import { Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";
import { FileButton } from "@/components/ui/file-button";
import { useReadMarkdown } from "./use-read-markdown";

const MARKDOWN_FILES = ".md,.markdown,text/markdown";

type UploadButtonProps = Pick<
  ComponentProps<typeof FileButton>,
  "variant" | "size"
> & { onText: (text: string) => void };

export function UploadButton({ onText, ...button }: UploadButtonProps) {
  const t = useTranslations("readme");
  const read = useReadMarkdown(onText);

  return (
    <FileButton
      {...button}
      icon={Upload}
      label={t("upload")}
      accept={MARKDOWN_FILES}
      onFiles={([file]) => read(file)}
    />
  );
}
