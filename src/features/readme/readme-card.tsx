import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { Markdown } from "@/components/ui/markdown";
import { useFormat } from "@/hooks/use-format";
import type { Readme } from "@/types/api";
import { ReadmeEmpty } from "./readme-empty";

export function ReadmeCard({ readme }: { readme: Readme }) {
  const t = useTranslations("readme");
  const format = useFormat();
  const { markdown, updatedAt, updatedBy } = readme;

  return (
    <Card
      role="region"
      aria-label={t("label")}
      className="min-w-0 flex-[3_1_560px]"
    >
      {markdown === null ? (
        <ReadmeEmpty />
      ) : (
        <>
          <Markdown>{markdown}</Markdown>
          {updatedAt && updatedBy && (
            <p className="mt-4 text-muted-foreground text-xs">
              {t("updated", {
                time: format.relative(new Date(updatedAt)),
                user: updatedBy,
              })}
            </p>
          )}
        </>
      )}
    </Card>
  );
}
