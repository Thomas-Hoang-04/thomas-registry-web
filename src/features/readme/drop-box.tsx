import { Upload } from "lucide-react";

export function DropBox({ label }: { label: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 rounded-lg border-2 border-primary-line border-dashed bg-linear-to-b bg-surface from-primary-soft to-primary-soft font-semibold text-primary-text">
      <Upload aria-hidden className="size-4" />
      {label}
    </div>
  );
}
