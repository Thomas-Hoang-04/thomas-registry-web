import type { ReactNode } from "react";
import { EmptyRow } from "@/components/ui/empty-row";
import { PhoneCardList } from "@/components/ui/phone-card-list";
import { cn } from "@/lib/utils";

export type Column<T> = {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  kind?: "main" | "act" | "wide";
  numeric?: boolean;
  hideSm?: boolean;
};

type DataTableProps<T> = {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  minWidth: number;
  empty: ReactNode;
  compact?: boolean;
};

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  minWidth,
  empty,
  compact,
}: DataTableProps<T>) {
  return (
    <>
      <div className="overflow-x-auto max-md:hidden">
        <table className="w-full border-collapse text-sm" style={{ minWidth }}>
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    "whitespace-nowrap border-b px-4 py-3 text-left font-medium text-muted-foreground",
                    column.numeric && "text-right",
                  )}
                >
                  {column.kind === "act" ? (
                    <span className="sr-only">{column.header}</span>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={rowKey(row)} className="border-b last:border-b-0">
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      "px-4 py-3 align-middle",
                      column.numeric && "text-right font-numbers tabular-nums",
                      column.kind === "act" &&
                        "relative whitespace-nowrap text-right",
                    )}
                  >
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
            {rows.length === 0 && (
              <EmptyRow colSpan={columns.length} compact={compact}>
                {empty}
              </EmptyRow>
            )}
          </tbody>
        </table>
      </div>
      <PhoneCardList
        columns={columns}
        rows={rows}
        rowKey={rowKey}
        empty={empty}
        compact={compact}
        className="md:hidden"
      />
    </>
  );
}
