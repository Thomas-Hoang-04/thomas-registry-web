import { ChevronDown } from "lucide-react";
import {
  SegmentedControl,
  type SegmentedItem,
} from "@/components/ui/segmented-control";

type ResponsiveOptionsProps<T extends string> = {
  label: string;
  groupLabel?: string;
  value: T;
  onValueChange: (value: T) => void;
  options: readonly SegmentedItem<T>[];
};

export function ResponsiveOptions<T extends string>({
  label,
  groupLabel,
  value,
  onValueChange,
  options,
}: ResponsiveOptionsProps<T>) {
  return (
    <>
      <SegmentedControl
        variant="sm"
        label={groupLabel ?? label}
        value={value}
        onValueChange={onValueChange}
        items={options}
        className="hidden md:inline-flex"
      />
      <label className="relative flex h-9 w-full items-center gap-2 rounded-lg border border-input bg-surface pl-3 text-foreground text-sm focus-within:outline-3 focus-within:outline-ring focus-within:outline-offset-1 md:hidden">
        <span className="whitespace-nowrap text-[13px] text-muted-foreground">
          {label}
        </span>
        <select
          value={value}
          onChange={(e) => onValueChange(e.target.value as T)}
          className="h-8.5 min-w-0 flex-1 appearance-none border-0 bg-transparent pr-8 font-semibold text-foreground text-sm outline-none"
        >
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-surface text-foreground"
            >
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-2 size-4 text-muted-foreground"
        />
      </label>
    </>
  );
}
