import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "frost relative rounded-xl border border-card-line bg-card p-5 shadow-card",
        className,
      )}
      {...props}
    />
  );
}
