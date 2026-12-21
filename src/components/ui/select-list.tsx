import { Select } from "@base-ui/react/select";
import { Check } from "lucide-react";

const LIST_GAP = 6;

type SelectListProps = {
  options: readonly { value: string; label: string }[];
};

export function SelectList({ options }: SelectListProps) {
  return (
    <Select.Portal>
      <Select.Positioner
        side="bottom"
        align="start"
        sideOffset={LIST_GAP}
        alignItemWithTrigger={false}
        className="z-50"
      >
        <Select.Popup className="flex max-h-(--available-height) min-w-(--anchor-width) flex-col gap-0.5 overflow-y-auto rounded-[12px] border border-border bg-surface p-1 text-foreground shadow-[0_16px_32px_-16px_rgba(2,8,23,0.35)] outline-none">
          {options.map(({ value, label }) => (
            <Select.Item
              key={value}
              value={value}
              className="flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-md px-2.5 py-2 font-medium text-sm outline-none data-[selected]:bg-primary-soft data-highlighted:not-data-[selected]:bg-muted"
            >
              <Select.ItemText>{label}</Select.ItemText>
              <Select.ItemIndicator className="ml-auto inline-flex text-primary-text">
                <Check aria-hidden className="size-4" />
              </Select.ItemIndicator>
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  );
}
