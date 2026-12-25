import { Fragment, type ReactNode } from "react";
import type { Column } from "@/components/ui/data-table";
import { emptyText } from "@/components/ui/empty-row";
import { cn } from "@/lib/utils";

function isPinned({ kind }: { kind?: string }) {
  return kind === "act" || kind === "pin";
}

function isUnlabelled({ kind }: { kind?: string }) {
  return (
    kind === "main" || kind === "foot" || kind === "lead" || isPinned({ kind })
  );
}

type PhoneCardListProps<T> = {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  empty: ReactNode;
  compact?: boolean;
  className?: string;
  rowClassName?: (row: T) => string | undefined;
  detail?: (row: T) => ReactNode;
};

export function PhoneCardList<T>({
  columns,
  rows,
  rowKey,
  empty,
  compact,
  className,
  rowClassName,
  detail,
}: PhoneCardListProps<T>) {
  const shown = columns.filter((column) => !column.hideSm);
  const hasAction = shown.some(isPinned);
  const hasLead = shown.some(({ kind }) => kind === "lead");

  return (
    <ul className={cn("m-0 list-none p-0 text-sm", className)}>
      {rows.map((row) => (
        <Fragment key={rowKey(row)}>
          <li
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
                  column.kind === "main" && hasLead && "pl-6",
                  column.kind === "lead" && "absolute top-2.5 left-2",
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
          {detail?.(row) && (
            <li className="border-b bg-row px-4 py-3.5 last:border-b-0">
              {detail(row)}
            </li>
          )}
        </Fragment>
      ))}
      {rows.length === 0 && (
        <li className="px-4 py-3.5">
          <p className={cn("m-0", emptyText({ compact }))}>{empty}</p>
        </li>
      )}
    </ul>
  );
}
