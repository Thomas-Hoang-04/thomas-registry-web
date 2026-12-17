import { Select } from "@base-ui/react/select";
import { ChevronDown } from "lucide-react";
import { SelectList } from "@/components/ui/select-list";

type Option = { value: string; label: string };

type FilterSelectProps = {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: Option[];
};

export function FilterSelect({
  label,
  value,
  onValueChange,
  options,
}: FilterSelectProps) {
  return (
    <div className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
      <Select.Root
        items={options}
        value={value}
        onValueChange={(next) => onValueChange(next as string)}
      >
        <Select.Label>{label}</Select.Label>
        <Select.Trigger className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-border bg-surface pr-1.5 pl-2.5 text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1">
          <Select.Value />
          <ChevronDown aria-hidden className="size-4 text-muted-foreground" />
        </Select.Trigger>
        <SelectList options={options} />
      </Select.Root>
    </div>
  );
}
