import { Switch as BaseSwitch } from "@base-ui/react/switch";

type SwitchProps = {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
};

export function Switch({
  label,
  checked,
  onCheckedChange,
  disabled,
}: SwitchProps) {
  return (
    <BaseSwitch.Root
      aria-label={label}
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      className="inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-muted-foreground bg-surface p-0.75 transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1 data-disabled:cursor-not-allowed data-checked:border-primary data-checked:bg-primary data-disabled:opacity-40 motion-reduce:transition-none"
    >
      <BaseSwitch.Thumb className="size-4 rounded-full bg-muted-foreground transition-[translate,background-color] duration-150 data-checked:translate-x-5 data-checked:bg-primary-foreground motion-reduce:transition-none" />
    </BaseSwitch.Root>
  );
}
