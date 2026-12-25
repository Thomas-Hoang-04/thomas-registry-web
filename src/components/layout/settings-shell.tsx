"use client";

import type { ReactNode } from "react";
import { Notice } from "@/components/layout/notice";
import { SettingsHeader } from "@/components/layout/settings-header";
import { useMe } from "@/features/auth/queries";
import { usePathname } from "@/i18n/navigation";

const ADMIN_PATHS = ["/settings/retention", "/settings/scanner"];

export function SettingsShell({ children }: { children: ReactNode }) {
  const { data: me } = useMe();
  const adminOnly = ADMIN_PATHS.includes(usePathname());

  if (adminOnly && !me) return null;
  if (adminOnly && !me?.admin) return <Notice kind="adminsOnly" />;
  return (
    <div className="flex flex-col gap-5 max-md:gap-4">
      <SettingsHeader />
      {children}
    </div>
  );
}
