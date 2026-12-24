import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { TwoStepGate } from "@/components/layout/two-step-gate";

export default function HubLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh items-stretch">
      <Sidebar />
      <div className="flex min-w-0 flex-[999_1_560px] flex-col max-md:has-data-fill:h-dvh">
        <Topbar />
        <main className="flex w-full flex-1 flex-col gap-6 p-6 max-md:has-data-fill:min-h-0 max-md:gap-4 max-md:p-4">
          <TwoStepGate>{children}</TwoStepGate>
        </main>
      </div>
    </div>
  );
}
