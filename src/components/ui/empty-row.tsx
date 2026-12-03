import { cva } from "class-variance-authority";
import type { ReactNode } from "react";

export const emptyText = cva("px-4 text-center text-muted-foreground", {
  variants: {
    compact: {
      true: "py-10",
      false: "py-12",
    },
  },
  defaultVariants: { compact: false },
});

type EmptyRowProps = {
  colSpan: number;
  compact?: boolean;
  children: ReactNode;
};

export function EmptyRow({ colSpan, compact, children }: EmptyRowProps) {
  return (
    <tr>
      <td colSpan={colSpan} className={emptyText({ compact })}>
        {children}
      </td>
    </tr>
  );
}
