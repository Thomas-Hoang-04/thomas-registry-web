import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

type ToggleOption<T extends string> = {
  value: T;
  label: ReactNode;
};

type ToggleGroupProps<T extends string> = {
  label: string;
  value: T;
  onValueChange: (value: T) => void;
  options: readonly ToggleOption<T>[];
};

export function ToggleGroup<T extends string>({
  label,
  value,
  onValueChange,
  options,
}: ToggleGroupProps<T>) {
  return (
    <BaseToggleGroup
      aria-label={label}
      value={[value]}
      onValueChange={(next) => {
        if (next[0]) onValueChange(next[0] as T);
      }}
      render={
        <Panel className="inline-flex w-fit flex-wrap gap-1 rounded-[12px] p-1" />
      }
    >
      {options.map((option) => (
        <Toggle
          key={option.value}
          value={option.value}
          className={buttonVariants({
            variant: value === option.value ? "primary" : "ghost",
            size: "sm",
          })}
        >
          {option.label}
        </Toggle>
      ))}
    </BaseToggleGroup>
  );
}
