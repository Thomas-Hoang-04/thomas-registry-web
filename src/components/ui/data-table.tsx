import { type CSSProperties, Fragment, type ReactNode } from "react";
import { EmptyRow } from "@/components/ui/empty-row";
import { PhoneCardList } from "@/components/ui/phone-card-list";
import { cn } from "@/lib/utils";

export type Column<T> = {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  kind?: "main" | "act" | "pin" | "wide" | "foot" | "lead";
  numeric?: boolean;
  inset?: boolean;
  nowrap?: boolean;
  hideSm?: boolean;
  hideMd?: boolean;
  width?: string;
};

type DataTableProps<T> = {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  minWidth: number;
  tabletMinWidth?: number;
  empty: ReactNode;
  compact?: boolean;
  rowClassName?: (row: T) => string | undefined;
  detail?: (row: T) => ReactNode;
};

const HIDDEN_HEADERS = ["act", "foot", "lead"];

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  minWidth,
  tabletMinWidth,
  empty,
  compact,
  rowClassName,
  detail,
}: DataTableProps<T>) {
  return (
    <>
      <div className="overflow-x-auto max-md:hidden">
        <table
          className="w-full min-w-(--table-min) border-collapse text-sm md:max-xl:min-w-(--table-min-md)"
          style={
            {
              "--table-min": `${minWidth}px`,
              "--table-min-md": `${tabletMinWidth ?? minWidth}px`,
            } as CSSProperties
          }
        >
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  style={{ width: column.width }}
                  className={cn(
                    "whitespace-nowrap border-b px-4 py-3 text-left font-medium text-muted-foreground",
                    column.numeric && "text-right",
                    column.inset && "pr-10",
                    column.hideMd && "md:max-xl:hidden",
                  )}
                >
                  {column.kind && HIDDEN_HEADERS.includes(column.kind) ? (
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
              <Fragment key={rowKey(row)}>
                <tr
                  className={cn(
                    "border-b last:border-b-0",
                    rowClassName?.(row),
                  )}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        "px-4 py-3 align-middle",
                        column.numeric &&
                          "text-right font-numbers tabular-nums",
                        column.inset && "pr-10",
                        column.nowrap && "whitespace-nowrap",
                        column.hideMd && "md:max-xl:hidden",
                        column.kind === "act" &&
                          "relative whitespace-nowrap text-right",
                        column.kind === "foot" &&
                          "whitespace-nowrap text-right",
                        column.kind === "lead" && "pr-0",
                      )}
                    >
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
                {detail?.(row) && (
                  <tr className="border-b bg-row last:border-b-0">
                    <td />
                    <td colSpan={columns.length - 1} className="px-4 py-3.5">
                      {detail(row)}
                    </td>
                  </tr>
                )}
              </Fragment>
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
        rowClassName={rowClassName}
        detail={detail}
        className="md:hidden"
      />
    </>
  );
}
