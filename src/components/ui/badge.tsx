import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex h-5.5 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.25 font-medium text-xs",
  {
    variants: {
      variant: {
        outline: "border-border bg-surface text-foreground",
        primary: "border-primary-line bg-primary-soft text-primary-text",
        success: "border-success-line bg-success-soft text-success",
        warning: "border-warning-line bg-warning-soft text-warning",
        danger:
          "border-destructive-line bg-destructive-soft text-destructive-text",
        info: "border-info-line bg-info-soft text-info",
        muted: "border-border bg-muted text-muted-foreground",
        action: "border-action-line bg-action-soft text-action",
        arm: "border-platform-arm-line bg-platform-arm text-platform-arm-text",
      },
    },
    defaultVariants: { variant: "outline" },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
