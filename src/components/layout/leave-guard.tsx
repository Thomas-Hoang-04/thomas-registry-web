import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertDialog } from "@/components/ui/dialog";
import { onTraverse } from "@/lib/history";
import { useSheet } from "@/store/sheet";

const LEAVES = 'a[href]:not([href^="#"]), [data-leaves]';

type LeaveGuardProps = { losing: "readme" | "rule"; onLeave: () => void };

export function LeaveGuard({ losing, onLeave }: LeaveGuardProps) {
  const t = useTranslations("leave");
  const leaving = useRef(false);
  const [go, setGo] = useState<(() => void) | null>(null);

  useEffect(() => {
    function ask(event: Event, next: () => void) {
      if (leaving.current) return;
      event.preventDefault();
      event.stopPropagation();
      useSheet.getState().setOpen(false);
      setGo(() => next);
    }
    function click(event: MouseEvent) {
      const clicked = (event.target as Element).closest<HTMLElement>(LEAVES);
      const newTab = event.ctrlKey || event.metaKey || event.shiftKey;
      if (clicked && !newTab) ask(event, () => clicked.click());
    }
    function warn(event: BeforeUnloadEvent) {
      if (!leaving.current) event.preventDefault();
    }
    const stopAsking = onTraverse(ask);
    document.addEventListener("click", click, true);
    window.addEventListener("beforeunload", warn);
    return () => {
      stopAsking();
      document.removeEventListener("click", click, true);
      window.removeEventListener("beforeunload", warn);
    };
  }, []);

  function leave() {
    leaving.current = true;
    go?.();
    onLeave();
  }

  return (
    <AlertDialog
      open={go !== null}
      onOpenChange={(open) => !open && setGo(null)}
      width={420}
      title={t("title")}
      footer={
        <>
          <Button onClick={() => setGo(null)}>{t("stay")}</Button>
          <Button variant="danger" onClick={leave}>
            {t("confirm")}
          </Button>
        </>
      }
    >
      <p className="m-0 text-muted-foreground text-sm">{t(losing)}</p>
    </AlertDialog>
  );
}
