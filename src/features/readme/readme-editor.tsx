import { ImagePlus, TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { LeaveGuard } from "@/components/layout/leave-guard";
import { Button } from "@/components/ui/button";
import { FileButton } from "@/components/ui/file-button";
import { Markdown } from "@/components/ui/markdown";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { externalImages } from "./external-images";
import { ReadmeTextarea } from "./readme-textarea";
import { UploadButton } from "./upload-button";
import { useAddImages } from "./use-add-images";
import { useSaveReadme } from "./use-save-readme";

const IMAGE_FILES = "image/png,image/jpeg,image/gif,image/webp";

type ReadmeEditorProps = {
  name: string;
  markdown: string;
  draft: string;
  onClose: () => void;
};

export function ReadmeEditor({
  name,
  markdown,
  draft,
  onClose,
}: ReadmeEditorProps) {
  const t = useTranslations();
  const area = useRef<HTMLTextAreaElement>(null);
  const [opened] = useState(markdown);
  const [text, setText] = useState(draft);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const { addImages, uploading } = useAddImages(name);
  const save = useSaveReadme(name, onClose);
  const unsaved = text !== opened;
  const external = externalImages(text);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <SegmentedControl
          label={t("readme.editor")}
          variant="sm"
          items={[
            { value: "write", label: t("readme.tab.write") },
            { value: "preview", label: t("readme.tab.preview") },
          ]}
          value={tab}
          onValueChange={setTab}
        />
        <div className="flex gap-1">
          <FileButton
            variant="ghost"
            size="sm"
            icon={ImagePlus}
            label={t("readme.addImage")}
            accept={IMAGE_FILES}
            multiple
            onFiles={(files) => area.current && addImages(area.current, files)}
          />
          <UploadButton variant="ghost" size="sm" onText={setText} />
        </div>
      </div>
      <ReadmeTextarea
        ref={area}
        value={text}
        hidden={tab === "preview"}
        readOnly={save.isPending}
        onChange={setText}
        onImages={addImages}
      />
      {tab === "preview" && <Markdown>{text}</Markdown>}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {external > 0 && (
          <p className="m-0 inline-flex items-center gap-1.5 text-warning-strong text-xs">
            <TriangleAlert aria-hidden className="size-3.5 shrink-0" />
            {t("readme.externalImages", { count: external })}
          </p>
        )}
        <div className="ml-auto flex items-center gap-2">
          {unsaved && (
            <span className="text-[13px] text-muted-foreground">
              {t("readme.unsaved")}
            </span>
          )}
          <Button data-leaves onClick={unsaved ? undefined : onClose}>
            {t("common.cancel")}
          </Button>
          <Button
            variant="primary"
            disabled={!unsaved || uploading || save.isPending}
            onClick={() => save.mutate(text.trim() === "" ? null : text)}
          >
            {t("common.save")}
          </Button>
        </div>
      </div>
      {unsaved && <LeaveGuard losing="readme" onLeave={onClose} />}
    </div>
  );
}
