"use client";

import { Container, LogOut, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useMe } from "@/features/auth/queries";
import { useSignOut } from "@/features/auth/use-sign-out";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useSheet } from "@/store/sheet";
import { isCurrent, NAV } from "./nav";

const link =
  "flex w-full cursor-pointer items-center gap-3 rounded-xl border border-transparent px-4 py-2.5 text-left font-medium text-sm opacity-85 hover:bg-sidebar-hover hover:opacity-100 focus-visible:outline-3 focus-visible:outline-ring focus-visible:outline-offset-1 aria-[current=page]:border-sidebar-accent-line aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-semibold aria-[current=page]:text-foreground aria-[current=page]:opacity-100 aria-[current=page]:[&_svg]:text-primary-text [&_svg]:size-5 [&_svg]:shrink-0";

export function Sidebar() {
  const t = useTranslations();
  const pathname = usePathname();
  const { data: me } = useMe();
  const signOut = useSignOut();
  const { open, setOpen } = useSheet();

  return (
    <>
      <aside
        className={cn(
          "frost flex max-w-full flex-[1_1_224px] flex-col gap-6 bg-sidebar px-3 py-5 text-sidebar-foreground shadow-[inset_-1px_0_0_var(--sidebar-border)]",
          "md:sticky md:top-0 md:h-dvh",
          "max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-70 max-md:w-64 max-md:max-w-[85vw] max-md:overflow-y-auto max-md:bg-sheet",
          !open && "max-md:hidden",
        )}
      >
        <div className="flex items-center gap-2.5 px-3 py-1">
          <Container
            aria-hidden
            className="size-8 shrink-0 rounded-[9px] bg-primary p-1.5 text-primary-foreground"
          />
          <span className="font-bold text-[18px] tracking-[-0.01em]">
            {t("app.name")}
          </span>
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("common.close")}
            onClick={() => setOpen(false)}
            className="ml-auto text-inherit md:hidden"
          >
            <X />
          </Button>
        </div>
        <nav aria-label={t("a11y.mainNav")} className="flex flex-col gap-1">
          {NAV.filter((item) => !item.admin || me?.admin).map(
            ({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent(href, pathname) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={link}
              >
                <Icon aria-hidden />
                {t(`nav.${label}`)}
              </Link>
            ),
          )}
        </nav>
        <div className="mt-auto border-sidebar-border border-t pt-3">
          <button
            type="button"
            data-leaves
            onClick={() => signOut.mutate()}
            className={cn(link, "text-destructive-text")}
          >
            <LogOut aria-hidden />
            {t("nav.signOut")}
          </button>
        </div>
      </aside>
      {open && (
        <button
          type="button"
          aria-label={t("common.close")}
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-65 cursor-default bg-sheet-scrim md:hidden"
        />
      )}
    </>
  );
}
