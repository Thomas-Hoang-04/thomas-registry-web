import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function CodePill({ className, ...props }: ComponentProps<"code">) {
  return (
    <code
      className={cn(
        "whitespace-nowrap rounded-sm bg-code-bg px-2 py-0.5 font-code text-muted-foreground text-xs",
        className,
      )}
      {...props}
    />
  );
}
