import { Search } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SearchFieldProps = Omit<ComponentProps<"input">, "type"> & {
  label: string;
};

export function SearchField({
  label,
  placeholder,
  className,
  ...props
}: SearchFieldProps) {
  return (
    <label
      className={cn(
        "flex h-9 min-w-50 items-center gap-2 rounded-lg border border-input bg-surface px-3 text-foreground text-sm focus-within:outline-3 focus-within:outline-ring focus-within:outline-offset-1",
        className,
      )}
    >
      <Search aria-hidden className="size-4 shrink-0 text-muted-foreground" />
      <span className="sr-only">{label}</span>
      <input
        type="search"
        placeholder={placeholder ?? label}
        className="h-8.5 min-w-0 flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        {...props}
      />
    </label>
  );
}
