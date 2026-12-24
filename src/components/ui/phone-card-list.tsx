import type { ReactNode } from "react";
import type { Column } from "@/components/ui/data-table";
import { emptyText } from "@/components/ui/empty-row";
import { cn } from "@/lib/utils";

function isPinned({ kind }: { kind?: string }) {
  return kind === "act" || kind === "pin";
}

function isUnlabelled({ kind }: { kind?: string }) {
  return kind === "main" || kind === "foot" || isPinned({ kind });
}

type PhoneCardListProps<T> = {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  empty: ReactNode;
  compact?: boolean;
  className?: string;
  rowClassName?: (row: T) => string | undefined;
};

export function PhoneCardList<T>({
  columns,
  rows,
  rowKey,
  empty,
  compact,
  className,
  rowClassName,
}: PhoneCardListProps<T>) {
  const shown = columns.filter((column) => !column.hideSm);
  const hasAction = shown.some(isPinned);

  return (
    <ul className={cn("m-0 list-none p-0 text-sm", className)}>
      {rows.map((row) => (
        <li
          key={rowKey(row)}
          className={cn(
            "relative grid grid-cols-2 gap-x-4 gap-y-2.5 border-b px-4 py-3.5 last:border-b-0",
            rowClassName?.(row),
          )}
        >
          {shown.map((column) => (
            <div
              key={column.key}
              className={cn(
                "min-w-0",
                column.numeric && "font-numbers tabular-nums",
                column.kind === "main" && "order-first col-span-full",
                column.kind === "main" && hasAction && "pr-24",
                (column.kind === "wide" || column.kind === "foot") &&
                  "col-span-full",
                isPinned(column) && "absolute top-3 right-3",
              )}
            >
              {!isUnlabelled(column) && (
                <span className="mb-0.5 block font-normal font-sans text-muted-foreground text-xs">
                  {column.header}
                </span>
              )}
              {column.cell(row)}
            </div>
          ))}
        </li>
      ))}
      {rows.length === 0 && (
        <li className="px-4 py-3.5">
          <p className={cn("m-0", emptyText({ compact }))}>{empty}</p>
        </li>
      )}
    </ul>
  );
}
