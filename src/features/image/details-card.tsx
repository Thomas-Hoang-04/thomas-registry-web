import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { CodePill } from "@/components/ui/code-pill";
import { KeyValue } from "@/components/ui/key-value";
import type { ImageConfig } from "@/types/api";
import { labelLines, startCommand } from "./config";

const NONE = "—";
const PILL_WRAP =
  "max-md:inline-block max-md:max-w-full max-md:whitespace-normal max-md:wrap-anywhere";

function Pills({ values }: { values: (string | null)[] }) {
  const shown = values.filter((value) => value !== null);
  if (shown.length === 0)
    return <span className="text-muted-foreground">{NONE}</span>;
  return (
    <div className="flex flex-col items-start gap-1">
      {shown.map((value) => (
        <CodePill key={value} className={PILL_WRAP}>
          {value}
        </CodePill>
      ))}
    </div>
  );
}

export function DetailsCard({ config }: { config: ImageConfig }) {
  const t = useTranslations("image");

  return (
    <Card className="min-w-0 flex-[3_1_460px]">
      <h2 className="mb-3.5 font-semibold text-sm">{t("details")}</h2>
      <KeyValue
        rows={[
          {
            term: t("startCommand"),
            value: <Pills values={[startCommand(config)]} />,
          },
          { term: t("runsAs"), value: <Pills values={[config.user]} /> },
          { term: t("folder"), value: <Pills values={[config.workingDir]} /> },
          { term: t("ports"), value: <Pills values={config.ports} /> },
          { term: t("env"), value: <Pills values={config.env} /> },
          { term: t("labels"), value: <Pills values={labelLines(config)} /> },
        ]}
      />
    </Card>
  );
}
