import type { ReactNode } from "react";

export function code(chunks: ReactNode) {
  return <code className="font-code">{chunks}</code>;
}
