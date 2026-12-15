import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { CodePill, CodeWords, PILL_WRAP } from "@/components/ui/code-pill";
import { KeyValue } from "@/components/ui/key-value";
import type { ImageConfig } from "@/types/api";
import { labelLines, startCommand } from "./config";
import { EnvHelp } from "./env-help";
import { EnvList } from "./env-list";

const NONE = "—";

function Pills({ values }: { values: (string | null)[] }) {
  const shown = values.filter((value) => value !== null);
  if (shown.length === 0)
    return <span className="text-muted-foreground">{NONE}</span>;
  return (
    <div className="flex flex-col items-start gap-1">
      {shown.map((value) => (
        <CodePill key={value} className={PILL_WRAP}>
          <CodeWords>{value}</CodeWords>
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
          {
            term: t("env"),
            aside: <EnvHelp />,
            value:
              config.env.length > 0 ? (
                <EnvList env={config.env} />
              ) : (
                <Pills values={[]} />
              ),
          },
          { term: t("labels"), value: <Pills values={labelLines(config)} /> },
        ]}
      />
    </Card>
  );
}
