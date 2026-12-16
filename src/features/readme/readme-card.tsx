import { useTranslations } from "next-intl";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import type { Readme } from "@/types/api";
import { ReadmeEditor } from "./readme-editor";
import { ReadmeEmpty } from "./readme-empty";
import { ReadmeView } from "./readme-view";

type ReadmeCardProps = { name: string; readme: Readme };

export function ReadmeCard({ name, readme }: ReadmeCardProps) {
  const t = useTranslations("readme");
  const [draft, setDraft] = useState<string | null>(null);
  const { markdown, canEdit } = readme;

  return (
    <Card
      role="region"
      aria-label={t("label")}
      className="min-w-0 flex-[3_1_560px]"
    >
      {draft !== null ? (
        <ReadmeEditor
          name={name}
          markdown={markdown ?? ""}
          draft={draft}
          onClose={() => setDraft(null)}
        />
      ) : markdown === null ? (
        <ReadmeEmpty canEdit={canEdit} onStart={setDraft} />
      ) : (
        <ReadmeView
          readme={readme}
          markdown={markdown}
          onEdit={() => setDraft(markdown)}
        />
      )}
    </Card>
  );
}
