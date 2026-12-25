import { useTranslations } from "next-intl";
import { KeyValue } from "@/components/ui/key-value";
import { useFormat } from "@/hooks/use-format";
import type { Finding } from "@/types/api";

const NONE = "—";
const MONO = "font-code text-xs";
const FIX_STATUS: Record<string, "affected" | "willNotFix"> = {
  affected: "affected",
  will_not_fix: "willNotFix",
};

export function FindingDetail({ finding }: { finding: Finding }) {
  const t = useTranslations("image");
  const format = useFormat();
  const { cvssScore, cvssVector, publishedAt, fixed, fixStatus } = finding;

  function status() {
    if (fixed) return t("fixStatus.fixed", { version: fixed });
    if (!fixStatus) return NONE;
    const key = FIX_STATUS[fixStatus];
    return key ? t(`fixStatus.${key}`) : fixStatus;
  }

  return (
    <KeyValue
      rows={[
        { term: t("col.description"), value: finding.description ?? NONE },
        {
          term: t("detail.score"),
          value: cvssScore ? (
            <span className={MONO}>
              {cvssScore} · {cvssVector}
            </span>
          ) : (
            NONE
          ),
        },
        {
          term: t("detail.published"),
          value: publishedAt ? format.date(new Date(publishedAt)) : NONE,
        },
        { term: t("detail.fixStatus"), value: status() },
        {
          term: t("detail.foundIn"),
          value:
            finding.paths.length > 0 ? (
              <span className={`flex flex-col gap-0.5 ${MONO}`}>
                {finding.paths.map((path) => (
                  <span key={path}>{path}</span>
                ))}
              </span>
            ) : (
              t("osPackage")
            ),
        },
      ]}
    />
  );
}
