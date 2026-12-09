import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { redirectDecision } from "@/lib/seo/redirects";

const APEX_HOSTS = new Set(["nataliepilkinton.com", "nataliepilkinton.com:80", "nataliepilkinton.com:443"]);

/**
 * Sends apex-host and trailing-slash requests to the www URL in one hop,
 * including legacy podcast transcript paths and the Woodlands Hills move
 * from /new-homes/willis/the-woodlands-hills, so those requests do not chain.
 */
export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase();
  const decision = redirectDecision(request.nextUrl.pathname);
  const nextPath = decision?.path ?? request.nextUrl.pathname;
  const apex = APEX_HOSTS.has(host);
  const pathChanged = nextPath !== request.nextUrl.pathname;

  if (!apex && !pathChanged) return NextResponse.next();

  const onCanonicalHost = apex || host === "www.nataliepilkinton.com" || host.startsWith("www.nataliepilkinton.com:");
  const protocol = onCanonicalHost ? "https:" : request.nextUrl.protocol;
  const hostname = apex ? "www.nataliepilkinton.com" : host;
  const location = `${protocol}//${hostname}${nextPath}${request.nextUrl.search}`;
  return new NextResponse(null, {
    status: decision?.status ?? 308,
    headers: {
      Location: location,
      Refresh: `0;url=${location}`,
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
