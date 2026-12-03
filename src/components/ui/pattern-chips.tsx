import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function addPattern(patterns: string[], draft: string) {
  const pattern = draft.trim();
  return pattern && !patterns.includes(pattern)
    ? [...patterns, pattern]
    : patterns;
}

type PatternChipsProps = {
  patterns: string[];
  onChange: (patterns: string[]) => void;
};

export function PatternChips({ patterns, onChange }: PatternChipsProps) {
  const t = useTranslations();
  const id = useId();
  const [draft, setDraft] = useState("");

  function add() {
    onChange(addPattern(patterns, draft));
    setDraft("");
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-medium text-sm">
        {t("cleanup.protect.label")}
      </label>
      <div className="flex flex-wrap gap-1.5">
        {patterns.map((pattern) => (
          <Badge key={pattern} variant="primary" className="pr-1 font-code">
            {pattern}
            <button
              type="button"
              aria-label={t("cleanup.protect.remove", { pattern })}
              onClick={() => onChange(patterns.filter((p) => p !== pattern))}
              className="inline-flex size-4.5 cursor-pointer items-center justify-center rounded-full focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1"
            >
              <X aria-hidden className="size-3" />
            </button>
          </Badge>
        ))}
      </div>
      <div className="mt-1 flex gap-2">
        <input
          id={id}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={t("cleanup.protect.add")}
          className="h-9 min-w-0 flex-1 rounded-lg border border-input bg-surface px-3 font-code text-[13px] text-foreground outline-none placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1"
        />
        <Button onClick={add}>{t("users.add.submit")}</Button>
      </div>
      <p className="m-0 text-muted-foreground text-xs">
        {t("cleanup.protect.hint")}
      </p>
    </div>
  );
}
