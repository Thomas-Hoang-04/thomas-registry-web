"use client";

import { useMe } from "@/features/auth/queries";
import { AccountCard } from "./account-card";
import { PasskeysCard } from "./passkeys-card";
import { PasswordCard } from "./password-card";

export function AccountPage() {
  const { data: me } = useMe();
  if (!me) return null;

  return (
    <div className="flex w-full max-w-180 flex-col gap-5">
      <AccountCard me={me} />
      <PasswordCard />
      <PasskeysCard />
    </div>
  );
}
