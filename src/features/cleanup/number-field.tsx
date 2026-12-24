import { useId } from "react";

type NumberFieldProps = {
  label: string;
  unit: string;
  value: number | null;
  onChange: (value: number | null) => void;
  min: number;
  max: number;
  valid: boolean;
};

export function NumberField({
  label,
  unit,
  value,
  onChange,
  min,
  max,
  valid,
}: NumberFieldProps) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-medium text-sm">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="number"
          min={min}
          max={max}
          value={value ?? ""}
          onChange={({ target }) =>
            onChange(target.value === "" ? null : Number(target.value))
          }
          aria-invalid={!valid}
          className="h-9 w-24 rounded-lg border border-input bg-surface px-3 font-numbers text-foreground text-sm tabular-nums outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1 aria-invalid:border-destructive-text"
        />
        <span className="text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}
