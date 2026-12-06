import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CodePill } from "@/components/ui/code-pill";
import { KeyValue } from "@/components/ui/key-value";
import { useFormat } from "@/hooks/use-format";
import type { ImagePlatform } from "@/types/api";
import { platformLabel } from "./config";

const NONE = "—";

export function PlatformCard({ platform }: { platform: ImagePlatform }) {
  const t = useTranslations();
  const format = useFormat();
  const { created } = platform.config;

  return (
    <Card className="min-w-0 flex-[2_1_300px]">
      <h2 className="mb-3.5 font-semibold text-sm">{t("image.platform")}</h2>
      <KeyValue
        rows={[
          {
            term: t("repo.col.platforms"),
            value: <Badge variant="primary">{platformLabel(platform)}</Badge>,
          },
          {
            term: t("image.size"),
            value: (
              <span className="font-numbers font-semibold tabular-nums">
                {format.size(platform.sizeBytes)}
              </span>
            ),
          },
          {
            term: t("repo.col.id"),
            value: <CodePill>{platform.digest}</CodePill>,
          },
          {
            term: t("image.created"),
            value: created ? format.dateTime(new Date(created)) : NONE,
          },
        ]}
      />
    </Card>
  );
}
