import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ReactNode } from "react";

type TooltipProps = {
  content: ReactNode;
  children: ReactNode;
};

export function Tooltip({ content, children }: TooltipProps) {
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={<span className="inline-flex max-w-full" />}>
        {children}
      </BaseTooltip.Trigger>
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner
          side="top"
          align="end"
          sideOffset={6}
          className="z-50"
        >
          <BaseTooltip.Popup className="max-w-65 rounded-md bg-tooltip px-2.25 py-1.5 text-left font-medium text-tooltip-foreground text-xs leading-[1.4] shadow-[0_10px_24px_-12px_rgba(2,8,23,0.5)]">
            {content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
