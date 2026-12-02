"use client";

import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const COPIED_MS = 2000;

type CommandBoxProps = {
  value: string;
  copyLabel?: string;
  className?: string;
};

export function CommandBox({ value, copyLabel, className }: CommandBoxProps) {
  const t = useTranslations("common");
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_MS);
  }

  return (
    <div
      className={cn(
        "flex max-w-full items-center gap-1 rounded-lg border border-border bg-code-bg py-1 pr-1 pl-3",
        className,
      )}
    >
      <code className="min-w-0 flex-1 truncate font-code text-[12.5px]">
        {value}
      </code>
      <Button
        variant="ghost"
        size="icon"
        aria-label={copyLabel ?? t("copy")}
        onClick={copy}
      >
        {copied ? <Check className="text-success" /> : <Copy />}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? t("copied") : ""}
      </span>
    </div>
  );
}
