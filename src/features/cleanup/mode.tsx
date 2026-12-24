import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup } from "@/components/ui/toggle-group";
import type { RuleMode } from "@/types/api";

const MODES = {
  preview: { label: "cleanup.mode.preview", variant: "muted" },
  live: { label: "cleanup.mode.on", variant: "success" },
} as const;

type ModeToggleProps = {
  value: RuleMode;
  onChange: (mode: RuleMode) => void;
  disabled?: boolean;
};

export function ModeToggle({ value, onChange, disabled }: ModeToggleProps) {
  const t = useTranslations();
  return (
    <ToggleGroup
      label={t("cleanup.col.mode")}
      value={value}
      onValueChange={onChange}
      disabled={disabled}
      options={[
        { value: "preview", label: t(MODES.preview.label) },
        { value: "live", label: t(MODES.live.label) },
      ]}
    />
  );
}

export function ModeField(props: ModeToggleProps) {
  const t = useTranslations("cleanup");
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-medium text-sm">{t("col.mode")}</span>
      <ModeToggle {...props} />
    </div>
  );
}

export function ModeBadge({ mode }: { mode: RuleMode }) {
  const t = useTranslations();
  const { label, variant } = MODES[mode];
  return <Badge variant={variant}>{t(label)}</Badge>;
}
