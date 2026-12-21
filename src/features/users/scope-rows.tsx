import { Plus, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { ToggleGroup } from "@/components/ui/toggle-group";
import { EMPTY_SCOPE, newRow, type ScopeRow, validPattern } from "./scopes";

type ScopeRowsProps = {
  rows: ScopeRow[];
  onChange: (rows: ScopeRow[]) => void;
  error?: string;
};

export function ScopeRows({ rows, onChange, error }: ScopeRowsProps) {
  const t = useTranslations();
  const access = [
    { value: "pull", label: t("system.scopes.pull") },
    { value: "push", label: t("system.scopes.push") },
  ] as const;

  function change(key: string, next: Partial<ScopeRow>) {
    onChange(rows.map((row) => (row.key === key ? { ...row, ...next } : row)));
  }

  return (
    <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
      <legend className="mb-1.5 font-medium text-[13px]">
        {t("system.col.scopes")}
      </legend>
      {rows.map((row) => (
        <div key={row.key} className="flex flex-wrap items-center gap-2">
          <input
            aria-label={t("system.scopes.pattern")}
            placeholder={t("system.scopes.pattern")}
            value={row.pattern}
            onChange={(event) =>
              change(row.key, { pattern: event.target.value })
            }
            autoComplete="off"
            spellCheck={false}
            aria-invalid={row.pattern !== "" && !validPattern(row.pattern)}
            className="h-9 min-w-0 flex-[1_1_200px] rounded-lg border border-input bg-surface px-3 font-code text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1 aria-invalid:border-destructive-text"
          />
          <ToggleGroup
            label={t("tokens.col.access")}
            value={row.access}
            onValueChange={(value) => change(row.key, { access: value })}
            options={access}
          />
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("system.scopes.remove")}
            onClick={() => onChange(rows.filter(({ key }) => key !== row.key))}
          >
            <X />
          </Button>
        </div>
      ))}
      <p className="m-0 text-muted-foreground text-xs">
        {t("system.scopes.hint")}
      </p>
      {error && (
        <p
          role="alert"
          className="m-0 font-medium text-destructive-text text-xs"
        >
          {error}
        </p>
      )}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onChange([...rows, newRow(EMPTY_SCOPE)])}
        className="self-start"
      >
        <Plus aria-hidden />
        {t("system.scopes.add")}
      </Button>
    </fieldset>
  );
}
