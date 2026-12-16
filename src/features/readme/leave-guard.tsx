import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertDialog } from "@/components/ui/dialog";
import { useSheet } from "@/store/sheet";

const LEAVES = 'a[href]:not([href^="#"]), [data-leaves]';

export function LeaveGuard({ onLeave }: { onLeave: () => void }) {
  const t = useTranslations("readme.leave");
  const leaving = useRef(false);
  const [target, setTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    function ask(event: MouseEvent) {
      const clicked = (event.target as Element).closest<HTMLElement>(LEAVES);
      const newTab = event.ctrlKey || event.metaKey || event.shiftKey;
      if (!clicked || newTab || leaving.current) return;
      event.preventDefault();
      event.stopPropagation();
      useSheet.getState().setOpen(false);
      setTarget(clicked);
    }
    function warn(event: BeforeUnloadEvent) {
      if (!leaving.current) event.preventDefault();
    }
    document.addEventListener("click", ask, true);
    window.addEventListener("beforeunload", warn);
    return () => {
      document.removeEventListener("click", ask, true);
      window.removeEventListener("beforeunload", warn);
    };
  }, []);

  function leave() {
    leaving.current = true;
    target?.click();
    onLeave();
  }

  return (
    <AlertDialog
      open={target !== null}
      onOpenChange={(open) => !open && setTarget(null)}
      width={420}
      title={t("title")}
      footer={
        <>
          <Button onClick={() => setTarget(null)}>{t("stay")}</Button>
          <Button variant="danger" onClick={leave}>
            {t("confirm")}
          </Button>
        </>
      }
    >
      <p className="m-0 text-muted-foreground text-sm">{t("body")}</p>
    </AlertDialog>
  );
}
