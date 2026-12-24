import { useTranslations } from "next-intl";
import { KeyValue } from "@/components/ui/key-value";
import type { Rule } from "@/types/api";
import { ModeBadge } from "./mode";
import { ProtectPills } from "./protect-pills";

const NONE = "—";

function Amount({ value, unit }: { value: number; unit: string }) {
  return (
    <>
      <span className="font-numbers font-semibold tabular-nums">{value}</span>{" "}
      {unit}
    </>
  );
}

export function GeneralSummary({ rule }: { rule: Rule }) {
  const t = useTranslations("cleanup");

  return (
    <div className="flex flex-col gap-3.5">
      <p className="m-0 text-[13px] text-muted-foreground">
        {t("repo.usesGeneral")}
      </p>
      <KeyValue
        rows={[
          {
            term: t("keep.label"),
            value: <Amount value={rule.keepNewest} unit={t("keep.unit")} />,
          },
          {
            term: t("older.label"),
            value:
              rule.olderThanDays === null ? (
                NONE
              ) : (
                <Amount value={rule.olderThanDays} unit={t("older.unit")} />
              ),
          },
          {
            term: t("protect.label"),
            value: rule.protect.length ? (
              <ProtectPills patterns={rule.protect} />
            ) : (
              NONE
            ),
          },
          { term: t("col.mode"), value: <ModeBadge mode={rule.mode} /> },
        ]}
      />
    </div>
  );
}
