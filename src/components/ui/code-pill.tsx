import type { ComponentProps } from "react";
import { Tooltip } from "@/components/ui/tooltip";
import { shortDigest } from "@/lib/format";
import { cn } from "@/lib/utils";

const LONG_DIGEST = /^sha256:[0-9a-f]{9,}$/i;

export function pillDigest(value: string) {
  return LONG_DIGEST.test(value) ? shortDigest(value) : null;
}

export function CodePill({
  className,
  children,
  ...props
}: ComponentProps<"code">) {
  const short = typeof children === "string" ? pillDigest(children) : null;
  const code = (
    <code
      className={cn(
        "whitespace-nowrap rounded-sm bg-code-bg px-2 py-0.5 font-code text-muted-foreground text-xs",
        className,
      )}
      {...props}
    >
      {short ?? children}
    </code>
  );

  return short ? <Tooltip content={children}>{code}</Tooltip> : code;
}
