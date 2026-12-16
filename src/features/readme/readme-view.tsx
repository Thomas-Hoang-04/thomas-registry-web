import { Pencil } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Markdown } from "@/components/ui/markdown";
import { useFormat } from "@/hooks/use-format";
import type { Readme } from "@/types/api";

type ReadmeViewProps = {
  readme: Readme;
  markdown: string;
  onEdit: () => void;
};

export function ReadmeView({ readme, markdown, onEdit }: ReadmeViewProps) {
  const t = useTranslations();
  const format = useFormat();
  const { updatedAt, updatedBy, canEdit } = readme;

  return (
    <>
      {canEdit && (
        <Button
          size="sm"
          onClick={onEdit}
          className="float-right -mt-1 -mr-1 ml-3"
        >
          <Pencil aria-hidden />
          {t("common.edit")}
        </Button>
      )}
      <Markdown>{markdown}</Markdown>
      {updatedAt && updatedBy && (
        <p className="mt-4 text-muted-foreground text-xs">
          {t("readme.updated", {
            time: format.relative(new Date(updatedAt)),
            user: updatedBy,
          })}
        </p>
      )}
    </>
  );
}
