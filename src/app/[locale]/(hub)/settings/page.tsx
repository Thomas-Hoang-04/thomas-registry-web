import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";

export default async function Settings() {
  redirect({ href: "/settings/account", locale: await getLocale() });
}
