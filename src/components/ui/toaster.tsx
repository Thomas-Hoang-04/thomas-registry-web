import { CircleAlert, CircleCheck } from "lucide-react";
import { Toaster as Sonner } from "sonner";

const OFFSET = 16;

export function Toaster({ id }: { id?: string }) {
  return (
    <Sonner
      id={id}
      position="top-right"
      offset={OFFSET}
      mobileOffset={OFFSET}
      icons={{
        success: <CircleCheck className="size-4 text-success" />,
        error: <CircleAlert className="size-4 text-destructive-text" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex max-w-full items-center gap-2.5 rounded-lg border border-border bg-surface px-3.5 py-3 font-sans text-foreground text-sm shadow-[0_16px_32px_-16px_rgba(2,8,23,0.35)]",
        },
      }}
    />
  );
}
