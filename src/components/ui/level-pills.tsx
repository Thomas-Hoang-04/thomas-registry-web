import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { cva } from "class-variance-authority";
import { useTranslations } from "next-intl";

export const SEVERITIES = ["critical", "high", "medium", "low"] as const;
export type Severity = (typeof SEVERITIES)[number];

export const pillVariants = cva(
  "inline-flex h-7.5 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border px-2.5 font-semibold text-[13px] focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1",
  {
    variants: {
      tone: {
        off: "border-border bg-surface text-foreground hover:bg-muted",
        critical:
          "border-destructive-line bg-destructive-soft text-destructive-text",
        high: "border-warning-line bg-warning-soft text-warning",
        medium: "border-info-line bg-info-soft text-info",
        low: "border-border bg-muted text-muted-foreground",
        fix: "border-success-line bg-success-soft text-success",
      },
    },
    defaultVariants: { tone: "off" },
  },
);

type LevelPillsProps = {
  counts: Record<Severity, number>;
  selected: Severity[];
  onChange: (selected: Severity[]) => void;
};

export function LevelPills({ counts, selected, onChange }: LevelPillsProps) {
  const t = useTranslations();

  return (
    <ToggleGroup
      multiple
      aria-label={t("image.col.level")}
      value={selected}
      onValueChange={(next) => onChange(next as Severity[])}
      className="flex flex-wrap gap-2"
    >
      {SEVERITIES.map((level) => (
        <Toggle
          key={level}
          value={level}
          className={pillVariants({
            tone: selected.includes(level) ? level : "off",
          })}
        >
          {t(`severity.${level}`)}
          <span className="font-bold font-numbers tabular-nums">
            {counts[level]}
          </span>
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
