import { useTranslations } from "next-intl";
import type { ClipboardEvent, RefObject } from "react";
import { cn } from "@/lib/utils";
import { DropBox } from "./drop-box";
import { isMarkdown } from "./markdown-file";
import { useFileDrop } from "./use-file-drop";
import { useReadMarkdown } from "./use-read-markdown";

type ReadmeTextareaProps = {
  ref: RefObject<HTMLTextAreaElement | null>;
  value: string;
  hidden: boolean;
  readOnly: boolean;
  onChange: (text: string) => void;
  onImages: (area: HTMLTextAreaElement, files: File[]) => void;
};

export function ReadmeTextarea({
  ref,
  value,
  hidden,
  readOnly,
  onChange,
  onImages,
}: ReadmeTextareaProps) {
  const t = useTranslations("readme");
  const read = useReadMarkdown(onChange);
  const { dropping, dropArea } = useFileDrop(take);

  function take(files: File[]) {
    const markdown = files.find(isMarkdown);
    if (markdown) void read(markdown);
    else if (ref.current) onImages(ref.current, files);
  }

  function paste(event: ClipboardEvent) {
    const { files } = event.clipboardData;
    if (files.length === 0) return;
    event.preventDefault();
    take([...files]);
  }

  return (
    <div className={cn("relative", hidden && "hidden")}>
      <textarea
        ref={ref}
        aria-label={t("text")}
        value={value}
        readOnly={readOnly}
        onChange={(event) => onChange(event.target.value)}
        onPaste={paste}
        {...dropArea}
        className="field-sizing-content block min-h-90 w-full resize-y rounded-lg border bg-surface px-3.5 py-3 font-code text-[13px] leading-[1.6] focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1"
      />
      {dropping && <DropBox label={t("drop")} />}
    </div>
  );
}
