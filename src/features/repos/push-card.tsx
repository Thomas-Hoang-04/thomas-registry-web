import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";

const IMAGE_TEMPLATE = `<image>:<tag>`;
const REPO_TEMPLATE = "<repo>";

export function PushCard({ host }: { host: string }) {
  const t = useTranslations("repos.push");

  return (
    <Card className="flex flex-col gap-3">
      <h2 className="font-semibold text-sm">{t("title")}</h2>
      <p className="text-[13px] text-muted-foreground">{t("hint")}</p>
      <pre
        tabIndex={0}
        className="overflow-x-auto rounded-lg bg-code-bg px-4 py-3.5 font-code text-[12.5px] leading-[1.7]"
      >
        {`docker login ${host}
docker tag ${IMAGE_TEMPLATE} ${host}/${REPO_TEMPLATE}/${IMAGE_TEMPLATE}
docker push ${host}/${REPO_TEMPLATE}/${IMAGE_TEMPLATE}`}
      </pre>
    </Card>
  );
}
