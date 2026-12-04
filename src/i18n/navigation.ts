import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// noinspection JSUnusedGlobalSymbols
export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
