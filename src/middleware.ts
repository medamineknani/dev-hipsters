import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, localePath } from "@/i18n/config";

/**
 * Redirige / et les anciennes URL françaises vers l'arborescence /fr + /en.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);

  // Already localised, or a non-page asset
  if (isLocale(segments[0] ?? "")) {
    const headers = new Headers(request.headers);
    headers.set("x-pathname", pathname);
    return NextResponse.next({ request: { headers } });
  }

  // "/fr" for the home page, without a stray trailing slash
  const localized = `${localePath(defaultLocale, "home")}${pathname === "/" ? "" : pathname}`;
  const target = new URL(`${localized}${search}`, request.url);
  return NextResponse.redirect(target, 308);
}

export const config = {
  matcher: [
    // Everything except Next internals, the API and static files
    "/((?!_next|api|.*\\..*).*)",
  ],
};
