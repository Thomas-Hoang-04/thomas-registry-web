"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { PILL } from "@/components/ui/code-pill";
import { Tooltip } from "@/components/ui/tooltip";
import { shortDigest } from "@/lib/format";
import { cn } from "@/lib/utils";

const COPIED_MS = 2000;

export function DigestPill({ digest }: { digest: string }) {
  const t = useTranslations();
  const [copied, setCopied] = useState(false);
  const short = shortDigest(digest);

  async function copy() {
    await navigator.clipboard.writeText(digest);
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_MS);
  }

  return (
    <>
      <Tooltip
        content={copied ? t("common.copied") : t("digest.copyHash")}
        keepOpen
      >
        <button
          type="button"
          aria-label={t("digest.copy", { short })}
          onClick={copy}
          className={cn(PILL, "cursor-pointer hover:text-foreground")}
        >
          {short}
        </button>
      </Tooltip>
      <span aria-live="polite" className="sr-only">
        {copied ? t("common.copied") : ""}
      </span>
    </>
  );
}
