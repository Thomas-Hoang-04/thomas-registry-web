import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { type Column, DataTable } from "@/components/ui/data-table";
import { usePages } from "@/hooks/use-pages";
import type { CheckRow } from "@/types/api";

type CheckTableProps<T> = {
  title: string;
  columns: Column<T>[];
  rows: T[];
  minWidth: number;
  empty: ReactNode;
};

export function CheckTable<T extends CheckRow>({
  title,
  rows: checks,
  ...table
}: CheckTableProps<T>) {
  const { rows, pager } = usePages(checks, { title });

  return (
    <Card className="p-0">
      <h2 className="px-5 pt-4 pb-1 font-semibold text-base">{title}</h2>
      <DataTable rowKey={({ digest }) => digest} rows={rows} {...table} />
      {pager}
    </Card>
  );
}
