import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { cva } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export const trackVariants = cva(
  "frost inline-flex max-w-full items-center gap-1 rounded-xl border border-card-line bg-card p-1 shadow-card",
  {
    variants: {
      variant: {
        full: "max-md:flex max-md:w-full",
        sm: "",
      },
    },
    defaultVariants: { variant: "full" },
  },
);

export const itemVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        full: "h-8.5 px-4 text-sm max-md:h-12 max-md:flex-auto max-md:flex-col max-md:gap-0.5 max-md:px-0 max-md:text-[11px]",
        sm: "h-7 px-3 text-[13px]",
      },
      active: {
        true: "bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(8,51,68,0.12),0_6px_14px_-8px_rgba(0,146,184,0.6)]",
        false:
          "text-muted-foreground hover:bg-sidebar-hover hover:text-foreground",
      },
    },
    defaultVariants: { variant: "full", active: false },
  },
);

export type SegmentedItem<T extends string = string> = {
  value: T;
  label: string;
  shortLabel?: string;
  icon?: LucideIcon;
};

type SegmentedControlProps<T extends string = string> = {
  label: string;
  items: readonly SegmentedItem<T>[];
  variant?: "full" | "sm";
  value: T;
  onValueChange: (value: T) => void;
  className?: string;
};

export function SegmentedControl<T extends string = string>({
  label,
  items,
  variant = "full",
  value,
  onValueChange,
  className,
}: SegmentedControlProps<T>) {
  return (
    <ToggleGroup
      aria-label={label}
      value={[value]}
      onValueChange={(next) => {
        if (next[0]) onValueChange(next[0] as T);
      }}
      className={cn(trackVariants({ variant }), className)}
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Toggle
            key={item.value}
            value={item.value}
            className={itemVariants({ variant, active: value === item.value })}
          >
            {Icon && <Icon aria-hidden />}
            {item.shortLabel ? (
              <>
                <span className="max-md:hidden">{item.label}</span>
                <span className="hidden max-md:inline">{item.shortLabel}</span>
              </>
            ) : (
              item.label
            )}
          </Toggle>
        );
      })}
    </ToggleGroup>
  );
}
