"use client";

import { type ReactNode, useEffect } from "react";
import { useMe } from "@/features/auth/queries";
import { usePathname, useRouter } from "@/i18n/navigation";

const SETUP_PATH = "/settings/sign-in";

export function TwoStepGate({ children }: { children: ReactNode }) {
  const { data: me } = useMe();
  const pathname = usePathname();
  const router = useRouter();
  const away = me?.mfaSetupRequired === true && pathname !== SETUP_PATH;

  useEffect(() => {
    if (away) router.replace(SETUP_PATH);
  }, [away, router]);

  return away ? null : children;
}
