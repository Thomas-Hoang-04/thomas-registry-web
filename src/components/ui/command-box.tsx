import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

type CommandBoxProps = {
  value: string;
  shown?: string;
  copyLabel?: string;
  className?: string;
};

export function CommandBox({
  value,
  shown,
  copyLabel,
  className,
}: CommandBoxProps) {
  return (
    <div
      className={cn(
        "flex max-w-full items-center gap-1 rounded-lg border border-border bg-code-bg py-1 pr-1 pl-3",
        className,
      )}
    >
      <code className="min-w-0 flex-1 truncate font-code text-[12.5px]">
        {shown ?? value}
      </code>
      <CopyButton value={value} label={copyLabel} />
    </div>
  );
}
