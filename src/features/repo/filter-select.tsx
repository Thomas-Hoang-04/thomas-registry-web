import { ChevronDown } from "lucide-react";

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
    <label className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
      {label}
      <span className="relative inline-flex items-center">
        <select
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          className="h-9 appearance-none rounded-lg border border-border bg-surface pr-7 pl-2.5 text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-1.5 size-4"
        />
      </span>
    </label>
  );
}
