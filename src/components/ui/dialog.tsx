import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { useTranslations } from "next-intl";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const WIDTHS = {
  420: "max-w-105",
  440: "max-w-110",
  460: "max-w-115",
  480: "max-w-120",
  520: "max-w-130",
} as const;

type DialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  width: keyof typeof WIDTHS;
  title: ReactNode;
  children?: ReactNode;
  footer: ReactNode;
  className?: string;
};

type LayoutProps = Omit<DialogProps, "open" | "onOpenChange">;

function Layout({ width, title, children, footer, className }: LayoutProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop
        forceRender
        className="fixed inset-0 z-50 bg-scrim"
      />
      <BaseDialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <BaseDialog.Popup
          className={cn(
            "frost max-h-full w-full overflow-y-auto rounded-xl border border-card-line bg-dialog shadow-[0_24px_60px_-24px_rgba(2,8,23,0.5)]",
            WIDTHS[width],
          )}
        >
          <div className={cn("flex flex-col gap-2.5 p-5", className)}>
            <BaseDialog.Title className="m-0 font-semibold text-base">
              {title}
            </BaseDialog.Title>
            {children}
          </div>
          <div className="flex flex-wrap justify-end gap-2 border-t bg-dialog-footer px-5 py-3.5">
            {footer}
          </div>
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

export function Dialog({ open, onOpenChange, ...layout }: DialogProps) {
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <Layout {...layout} />
    </BaseDialog.Root>
  );
}

export function AlertDialog({ open, onOpenChange, ...layout }: DialogProps) {
  return (
    <BaseAlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <Layout {...layout} />
    </BaseAlertDialog.Root>
  );
}

export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof BaseDialog.Description>) {
  return (
    <BaseDialog.Description
      className={cn("m-0 text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export function DialogCancel() {
  const t = useTranslations("common");
  return (
    <BaseDialog.Close render={<Button variant="outline" />}>
      {t("cancel")}
    </BaseDialog.Close>
  );
}
