import {
  Activity,
  LayoutDashboard,
  Package,
  Settings,
  Users,
} from "lucide-react";

export const NAV = [
  { href: "/", label: "overview", icon: LayoutDashboard, admin: false },
  { href: "/repos", label: "repositories", icon: Package, admin: false },
  { href: "/activity", label: "activity", icon: Activity, admin: false },
  { href: "/accounts", label: "users", icon: Users, admin: true },
  { href: "/settings", label: "settings", icon: Settings, admin: false },
] as const;

export function isCurrent(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  const sections = href === "/repos" ? [href, "/r"] : [href];
  return sections.some(
    (section) => pathname === section || pathname.startsWith(`${section}/`),
  );
}
