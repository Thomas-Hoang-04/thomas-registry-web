import { Bot } from "lucide-react";
import type { ReactNode } from "react";
import { useMe } from "./queries";

type AccountNameProps = {
  name: string;
  children?: ReactNode;
};

export function AccountName({ name, children }: AccountNameProps) {
  const { data: me } = useMe();

  return (
    <span className="inline-flex items-center gap-1">
      {me?.systemAccounts.includes(name) && (
        <Bot aria-hidden className="size-3.5 shrink-0" />
      )}
      {children ?? name}
    </span>
  );
}
