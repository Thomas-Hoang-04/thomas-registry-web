import type { ReactNode } from "react";

type Row = { term: string; aside?: ReactNode; value: ReactNode };

export function KeyValue({ rows }: { rows: Row[] }) {
  return (
    <dl className="m-0 grid grid-cols-[minmax(110px,auto)_minmax(0,1fr)] gap-x-4 gap-y-2.5 text-[13px]">
      {rows.map((row) => (
        <div key={row.term} className="contents">
          <dt className="inline-flex items-center gap-1 self-start text-muted-foreground">
            {row.term}
            {row.aside}
          </dt>
          <dd className="m-0 min-w-0 wrap-anywhere">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
