import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-[13px]",
  {
    variants: {
      tone: {
        danger:
          "border-destructive-line bg-destructive-soft text-destructive-text",
        warning: "border-warning-line bg-warning-soft text-warning",
        strong: "border-warning-line bg-warning-soft text-warning-strong",
        info: "border-info-line bg-info-soft text-info",
      },
    },
  },
);

type AlertProps = VariantProps<typeof alertVariants> & {
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
};

export function Alert({ tone, icon: Icon, children, className }: AlertProps) {
  return (
    <div role="alert" className={cn(alertVariants({ tone }), className)}>
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <span className="min-w-0 flex-1">{children}</span>
    </div>
  );
}
