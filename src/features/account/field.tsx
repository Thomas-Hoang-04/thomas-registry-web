import { type ComponentProps, useId } from "react";
import { cn } from "@/lib/utils";

type FieldProps = ComponentProps<"input"> & {
  label: string;
  hint?: string;
  error?: string;
  invalid?: boolean;
};

export function Field({ label, hint, error, invalid, ...input }: FieldProps) {
  const id = useId();

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="font-medium text-sm">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={invalid || error !== undefined}
        aria-describedby={hint && `${id}-hint`}
        className="h-9 w-full min-w-0 rounded-lg border border-input bg-surface px-3 text-foreground text-sm outline-none focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1 aria-invalid:border-destructive-text"
        {...input}
      />
      {hint && (
        <p
          id={`${id}-hint`}
          className={cn(
            "m-0 text-xs",
            invalid ? "text-destructive-text" : "text-muted-foreground",
          )}
        >
          {hint}
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="m-0 font-medium text-destructive-text text-xs"
        >
          {error}
        </p>
      )}
    </div>
  );
}
