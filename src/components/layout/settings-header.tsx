"use client";

import {
  KeyRound,
  RotateCcwClock,
  ScanSearch,
  ShieldCheck,
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { type NavTab, SegmentedNav } from "@/components/ui/segmented-nav";
import { useMe } from "@/features/auth/queries";

export function SettingsHeader() {
  const t = useTranslations("settings");
  const { data: me } = useMe();
  const tabs: NavTab[] = [
    { href: "/settings/account", label: t("account"), icon: User },
    {
      href: "/settings/sign-in",
      label: t("signIn.label"),
      shortLabel: t("signIn.short"),
      icon: ShieldCheck,
    },
    {
      href: "/settings/tokens",
      label: t("tokens.label"),
      shortLabel: t("tokens.short"),
      icon: KeyRound,
    },
  ];
  if (me?.admin)
    tabs.push(
      {
        href: "/settings/retention",
        label: t("cleanup.label"),
        shortLabel: t("cleanup.short"),
        icon: RotateCcwClock,
      },
      {
        href: "/settings/scanner",
        label: t("security.label"),
        shortLabel: t("security.short"),
        icon: ScanSearch,
      },
    );

  return (
    <>
      <h1 className="font-bold text-2xl tracking-[-0.01em]">{t("title")}</h1>
      <SegmentedNav label={t("sections")} tabs={tabs} />
    </>
  );
}
