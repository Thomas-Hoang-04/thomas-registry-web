"use client";

import type { LucideIcon } from "lucide-react";
import { itemVariants, trackVariants } from "@/components/ui/segmented-control";
import { Link, usePathname } from "@/i18n/navigation";

export type NavTab = {
  href: string;
  label: string;
  shortLabel?: string;
  icon: LucideIcon;
};

type SegmentedNavProps = {
  label: string;
  tabs: readonly NavTab[];
};

export function SegmentedNav({ label, tabs }: SegmentedNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className={trackVariants({ variant: "full" })}>
      {tabs.map(({ href, label: text, shortLabel, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === pathname ? "page" : undefined}
          className={itemVariants({
            variant: "full",
            active: href === pathname,
          })}
        >
          <Icon aria-hidden />
          {shortLabel ? (
            <>
              <span className="max-md:hidden">{text}</span>
              <span className="hidden max-md:inline">{shortLabel}</span>
            </>
          ) : (
            text
          )}
        </Link>
      ))}
    </nav>
  );
}
