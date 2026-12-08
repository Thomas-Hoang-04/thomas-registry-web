import type { ReactNode } from "react";
import { SettingsHeader } from "@/components/layout/settings-header";

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 max-md:gap-4">
      <SettingsHeader />
      {children}
    </div>
  );
}
