import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

export default function HubLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-wrap items-stretch">
      <Sidebar />
      <div className="flex min-w-0 flex-[999_1_560px] flex-col">
        <Topbar />
        <main className="flex w-full max-w-310 flex-1 flex-col gap-6 p-6 max-md:gap-4 max-md:p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
