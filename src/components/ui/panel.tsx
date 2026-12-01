import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Panel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "frost rounded-xl border border-panel-line bg-panel",
        className,
      )}
      {...props}
    />
  );
}
