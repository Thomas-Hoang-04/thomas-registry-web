"use client";

import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

const COPIED_MS = 2000;

type CopyButtonProps = {
  value: string;
  label?: string;
  tip?: { idle: ReactNode; copied: ReactNode };
};

export function CopyButton({ value, label, tip }: CopyButtonProps) {
  const t = useTranslations("common");
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_MS);
  }

  const button = (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label ?? t("copy")}
      onClick={copy}
    >
      {copied ? <Check className="text-success" /> : <Copy />}
    </Button>
  );

  return (
    <>
      {tip ? (
        <Tooltip content={copied ? tip.copied : tip.idle} wide keepOpen>
          {button}
        </Tooltip>
      ) : (
        button
      )}
      <span aria-live="polite" className="sr-only">
        {copied ? t("copied") : ""}
      </span>
    </>
  );
}
