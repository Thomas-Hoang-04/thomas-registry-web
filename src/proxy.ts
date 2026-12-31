// noinspection JSUnusedGlobalSymbols

import { NextRequest, NextResponse } from "next/server";
import { hasLocale } from "next-intl";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { IMAGE_SITES } from "./lib/image-sites";

const SESSION_COOKIE = "__Host-session";
const DEV_SCRIPTS =
  process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";

const handleLocale = createMiddleware(routing);

function contentSecurityPolicy(nonce: string) {
  return `default-src 'self'; script-src 'self' 'nonce-${nonce}'${DEV_SCRIPTS}; style-src 'self' 'unsafe-inline'; img-src 'self' data: ${IMAGE_SITES.join(" ")}; frame-ancestors 'none'`;
}

function sessionRedirect({ nextUrl, cookies }: NextRequest) {
  const [, locale, page] = nextUrl.pathname.split("/");
  if (!hasLocale(routing.locales, locale)) return undefined;
  const signedIn = cookies.has(SESSION_COOKIE);
  if (page === "login")
    return signedIn && !nextUrl.searchParams.has("signedOut")
      ? `/${locale}`
      : undefined;
  return signedIn ? undefined : `/${locale}/login`;
}

export default function proxy(request: NextRequest) {
  const target = sessionRedirect(request);
  if (target) return NextResponse.redirect(new URL(target, request.url));
  const nonce = btoa(crypto.randomUUID());
  const policy = contentSecurityPolicy(nonce);
  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", policy);
  const response = handleLocale(new NextRequest(request, { headers }));
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next|.*\\..*).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
