import { useTranslations } from "next-intl";
import { PatternChips } from "@/components/ui/pattern-chips";
import { NumberField } from "./number-field";
import {
  DAYS_MAX,
  KEEP_MAX,
  type RuleDraft,
  validDays,
  validKeep,
} from "./rule";

type RuleInputsProps = {
  value: RuleDraft;
  onChange: (value: RuleDraft) => void;
};

export function RuleInputs({ value, onChange }: RuleInputsProps) {
  const t = useTranslations("cleanup");

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-4">
        <NumberField
          label={t("keep.label")}
          unit={t("keep.unit")}
          min={0}
          max={KEEP_MAX}
          value={value.keepNewest}
          valid={validKeep(value.keepNewest)}
          onChange={(keepNewest) => onChange({ ...value, keepNewest })}
        />
        <NumberField
          label={t("older.label")}
          unit={t("older.unit")}
          min={1}
          max={DAYS_MAX}
          value={value.olderThanDays}
          valid={validDays(value.olderThanDays)}
          onChange={(olderThanDays) => onChange({ ...value, olderThanDays })}
        />
      </div>
      <PatternChips
        patterns={value.protect}
        onChange={(protect) => onChange({ ...value, protect })}
      />
    </>
  );
}
