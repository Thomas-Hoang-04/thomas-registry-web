import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";

export function PushCard({ host }: { host: string }) {
  const t = useTranslations("repos.push");

  return (
    <Card className="flex flex-col gap-3">
      <h2 className="font-semibold text-sm">{t("title")}</h2>
      <p className="text-[13px] text-muted-foreground">{t("hint")}</p>
      <pre className="overflow-x-auto rounded-lg bg-code-bg px-4 py-3.5 font-code text-[12.5px] leading-[1.7]">
        {`docker login ${host}
docker tag app:1.0 ${host}/team/app:1.0
docker push ${host}/team/app:1.0`}
      </pre>
    </Card>
  );
}
