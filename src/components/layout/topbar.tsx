"use client";

import { LogOut, Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMe } from "@/features/auth/queries";
import { useSignOut } from "@/features/auth/use-sign-out";
import { useSheet } from "@/store/sheet";
import { LanguageButton } from "./language-button";
import { StatusLine } from "./status-line";
import { ThemeMenu } from "./theme-menu";

export function Topbar() {
  const t = useTranslations();
  const { data: me } = useMe();
  const signOut = useSignOut();
  const { open, setOpen } = useSheet();

  return (
    <header className="frost relative z-30 flex min-h-16 flex-wrap items-center justify-between gap-3 border-topbar-line border-b bg-topbar px-6 py-2.5">
      <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
        <Button
          variant="ghost"
          size="icon"
          aria-label={t("nav.menu")}
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="md:hidden [&_svg]:size-5"
        >
          <Menu />
        </Button>
        <StatusLine />
      </div>
      <div className="flex items-center gap-2.5">
        {me && (
          <>
            <span className="font-medium text-sm">{me.username}</span>
            <Badge variant={me.admin ? "primary" : "muted"}>
              {t(me.admin ? "role.admin" : "role.member")}
            </Badge>
          </>
        )}
        <LanguageButton />
        <ThemeMenu />
        <Button
          variant="ghost"
          size="icon"
          aria-label={t("nav.signOut")}
          data-leaves
          onClick={() => signOut.mutate()}
          className="text-destructive-text hover:text-destructive-text"
        >
          <LogOut />
        </Button>
      </div>
    </header>
  );
}
