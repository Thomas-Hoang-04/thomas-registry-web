import { Select } from "@base-ui/react/select";
import { ChevronDown } from "lucide-react";
import {
  SegmentedControl,
  type SegmentedItem,
} from "@/components/ui/segmented-control";
import { SelectList } from "@/components/ui/select-list";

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
      <Select.Root
        items={options}
        value={value}
        onValueChange={(next) => onValueChange(next as T)}
      >
        <Select.Trigger
          aria-label={label}
          className="flex h-9 w-full cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-input bg-surface pr-2 pl-3 text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1 md:hidden"
        >
          <span className="text-[13px] text-muted-foreground">{label}</span>
          <Select.Value className="truncate font-semibold" />
          <ChevronDown
            aria-hidden
            className="ml-auto size-4 shrink-0 text-muted-foreground"
          />
        </Select.Trigger>
        <SelectList options={options} />
      </Select.Root>
    </>
  );
}
